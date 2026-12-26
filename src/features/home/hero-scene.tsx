"use client";

import { useEffect, useRef } from "react";
import { sceneData } from "./hero-scene-data";
import { fragmentShader, vertexShader } from "./hero-scene-shader";

const { duration, ridges, sky, hills, glyphs } = sceneData;
const RIDGE_SAMPLES = 256;
/** At most 60 frames a second, also on faster displays. */
const FRAME_MS = 1000 / 60;
/** Seconds the live scene holds its first frame before it starts to move. */
const HANDOVER = 0.3;
/** Seconds it then takes to drift up to full speed. */
const EASE_IN = 1.5;
/** Past this many pixels the grain gains nothing and slower GPUs struggle. */
const MAX_PIXELS = 2_600_000;

const bytes = (base64: string) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

const spline = (a: number, b: number, c: number, d: number, t: number) => {
  const s = 1 - t;
  return (
    (s * s * s * a +
      (4 - 6 * t * t + 3 * t * t * t) * b +
      (4 - 6 * s * s + 3 * s * s * s) * c +
      t * t * t * d) /
    6
  );
};

/** Heights of both ridges across the frame at one point of the loop (0 to 1). */
function writeRidges(data: Uint8Array, loop: number, out: Float32Array) {
  const { width, keys } = ridges;
  const time = loop * keys;
  const key = Math.floor(time);
  const at = (k: number, x: number, channel: number) =>
    data[(((k + keys) % keys) * width + Math.min(Math.max(x, 0), width - 1)) * 2 + channel];

  [ridges.back, ridges.front].forEach(([low, high], channel) => {
    const column = (x: number) =>
      spline(
        at(key - 1, x, channel),
        at(key, x, channel),
        at(key + 1, x, channel),
        at(key + 2, x, channel),
        time - key,
      );
    const columns = Array.from({ length: width + 3 }, (_, x) => column(x - 1));
    for (let i = 0; i < RIDGE_SAMPLES; i++) {
      const x = (i / (RIDGE_SAMPLES - 1)) * (width - 1);
      const cell = Math.floor(x);
      const value = spline(
        columns[cell],
        columns[cell + 1],
        columns[cell + 2],
        columns[Math.min(cell + 3, width + 2)],
        x - cell,
      );
      out[i * 2 + channel] = low + (value / 255) * (high - low);
    }
  });
}

/** Light on a hill at one point of the loop. */
function writeHill(data: Uint8Array, loop: number, out: Float32Array) {
  const { keys } = hills;
  const time = loop * keys;
  const key = Math.floor(time);
  const [a, b, c, d] = [-1, 0, 1, 2].map((step) => ((key + step + keys) % keys) * out.length);
  for (let i = 0; i < out.length; i++) {
    out[i] = spline(data[a + i], data[b + i], data[c + i], data[d + i], time - key) / 255;
  }
}

/** The five characters as thin strokes, side by side in 60 × 100 cells. */
function drawGlyphs(context: CanvasRenderingContext2D) {
  const { canvas } = context;
  canvas.width = 300;
  canvas.height = 100;
  context.fillStyle = "#000";
  context.fillRect(0, 0, 300, 100);
  context.strokeStyle = "#fff";
  context.shadowColor = "#fff";
  context.shadowBlur = 5;
  context.lineWidth = 6.5;
  context.lineCap = "round";
  [
    "M14 20 46 80M46 20 14 80",
    "M30 18a13 15 0 0 1 0 30a13 15 0 0 1 0-30M30 48a16 17 0 0 1 0 34a16 17 0 0 1 0-34",
    "M30 18c22 0 22 64 0 64s-22-64 0-64",
    "M45 30c-3-16-29-16-29 2 0 20 29 12 29 33 0 21-29 21-31 3",
    "M25 20 21 80M40 20 36 80M12 38H48M12 62H48",
  ].forEach((path, index) => {
    context.setTransform(1, 0, 0, 1, index * 60, 0);
    context.stroke(new Path2D(path));
  });
}

/** Random bytes from a fixed seed, so the grain matches the still image. */
function createNoise(length: number) {
  const noise = new Uint8Array(length);
  let state = 1;
  for (let i = 0; i < length; i++) {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    noise[i] = value ^ (value >>> 14);
  }
  return noise;
}

/**
 * Starts building the shaders and returns a check for when they are done. Where
 * the browser can, it builds them in the background, so the page never stalls.
 */
function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return {
    program,
    done: () =>
      !parallel ||
      gl.isContextLost() ||
      Boolean(gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)),
  };
}

/** Prepares the scene for drawing. Returns null if the shaders did not build. */
function createScene(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const canvas = gl.canvas as HTMLCanvasElement;
  const pen = document.createElement("canvas").getContext("2d");
  if (!pen) return null;
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (!gl.isContextLost()) console.error("Hero scene:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);

  const textures: WebGLTexture[] = [];
  const addTexture = (name: string, filter: number) => {
    const unit = textures.length;
    const texture = gl.createTexture();
    textures.push(texture);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(uniform(name), unit);
    return unit;
  };
  /** A two-channel float map that can be rewritten every frame. */
  const addMap = (name: string, width: number, height: number) => {
    const unit = addTexture(name, gl.LINEAR);
    const values = new Float32Array(width * height * 2);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG16F, width, height);
    const upload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, gl.RG, gl.FLOAT, values);
    };
    return { values, upload };
  };

  const skyMap = addMap("uSky", sky.width, sky.height);
  skyMap.values.set(Array.from(bytes(sky.bytes), (value) => value / 255));
  skyMap.upload();

  const ridgeMap = addMap("uRidges", RIDGE_SAMPLES, 1);
  const backMap = addMap("uBackHill", hills.width, hills.height);
  const frontMap = addMap("uFrontHill", hills.width, hills.height);
  const ridgeData = bytes(ridges.bytes);
  const backData = bytes(hills.back);
  const frontData = bytes(hills.front);

  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  addTexture("uGlyphMask", gl.NEAREST);
  const mask = Uint8Array.from(
    Array.from(bytes(glyphs.bytes)).flatMap((pair) => [(pair >> 4) * 17, (pair & 15) * 17]),
  );
  gl.texImage2D(
    gl.TEXTURE_2D, 0, gl.R8, glyphs.width, glyphs.height, 0, gl.RED, gl.UNSIGNED_BYTE, mask,
  );

  addTexture("uGlyphs", gl.LINEAR);
  drawGlyphs(pen);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, pen.canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  addTexture("uNoise", gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  const noise = createNoise(256 * 256 * 4);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noise);

  // Colours come from the tokens; the 2D context turns any CSS colour into #rrggbb.
  const tokens = getComputedStyle(document.documentElement);
  for (const [name, token] of [
    ["uBlack", "--color-black"],
    ["uForest", "--color-forest"],
    ["uSignal", "--color-signal"],
    ["uMint", "--color-mint"],
  ]) {
    pen.fillStyle = tokens.getPropertyValue(token);
    const hex = parseInt(String(pen.fillStyle).slice(1), 16);
    gl.uniform3f(uniform(name), (hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
  }
  gl.uniform1f(uniform("uSkyDepth"), sky.depth);
  const resolution = uniform("uResolution");
  const clock = uniform("uTime");

  return {
    resize() {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(MAX_PIXELS / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    },
    draw(seconds: number) {
      const loop = (seconds / duration) % 1;
      writeRidges(ridgeData, loop, ridgeMap.values);
      writeHill(backData, loop, backMap.values);
      writeHill(frontData, loop, frontMap.values);
      ridgeMap.upload();
      backMap.upload();
      frontMap.upload();
      gl.uniform1f(clock, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteProgram(program);
    },
  };
}

/**
 * The hero's animated landscape, drawn live in the brand colours. The page opens
 * on a still of its first frame. The shaders build while the intro plays; once
 * the frame and backdrop have landed, the scene fades in over the still and
 * drifts into motion. It rests while off screen. With reduced motion, or without WebGL 2,
 * the still remains.
 */
export function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { antialias: false, depth: false });
    if (!canvas || !gl) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scene: ReturnType<typeof createScene> = null;
    let request = 0;
    let visible = true;
    let seconds = 0;
    let shownFor = 0;
    let last = 0;
    let landed = false;

    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2) return;
      // A long gap means the scene was resting: carry on from where it stopped.
      const step = Math.min(elapsed, 100) / 1000;
      shownFor += step;
      const ease = Math.min(Math.max((shownFor - HANDOVER) / EASE_IN, 0), 1);
      seconds += step * ease * ease * (3 - 2 * ease);
      last = now;
      scene?.draw(seconds);
    };
    const update = () => {
      if (!scene) return;
      cancelAnimationFrame(request);
      if (visible && !reduced.matches) request = requestAnimationFrame(tick);
    };
    const resize = () => {
      scene?.resize();
      scene?.draw(seconds);
    };
    const start = () => {
      if (reduced.matches) return;
      const { program, done } = compile(gl);
      const check = () => {
        // Setting up the textures can hold up the GPU, so it waits for the landing.
        if (!landed || !done()) {
          request = requestAnimationFrame(check);
          return;
        }
        scene = createScene(gl, program);
        if (!scene) return;
        resize();
        canvas.style.opacity = "1";
        shownFor = 0;
        last = performance.now();
        update();
      };
      cancelAnimationFrame(request);
      check();
    };
    const lost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(request);
      scene = null;
      canvas.style.opacity = "0";
    };

    const changed = () => (scene ? update() : start());

    // Only the two large movements matter here: the small details of the intro
    // can carry on while the scene takes over.
    const hero = canvas.closest("[data-hero]");
    const moving = [hero?.querySelector("[data-hero-backdrop]"), hero?.querySelector(".hero-stage")];
    Promise.allSettled(
      moving.flatMap((element) => element?.getAnimations() ?? []).map((animation) => animation.finished),
    ).then(() => {
      landed = true;
    });
    start();

    const sizes = new ResizeObserver(resize);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    sizes.observe(canvas);
    sight.observe(canvas);
    reduced.addEventListener("change", changed);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", start);

    return () => {
      cancelAnimationFrame(request);
      sizes.disconnect();
      sight.disconnect();
      reduced.removeEventListener("change", changed);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", start);
      scene?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-600 ease-in-out"
    />
  );
}
