/** One triangle that covers the viewport; needs no buffers. */
export const vertexShader = `#version 300 es
void main() {
  gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0);
}`;

/**
 * The scene, back to front: sky, stipple, characters, back hill, front hill.
 * All lengths are pixels of the 1920 × 1080 reference frame, which is fitted to
 * the canvas the way `object-fit: cover` would.
 */
export const fragmentShader = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform float uTime;
uniform float uSkyDepth;
uniform sampler2D uRidges;
uniform sampler2D uSky;
uniform sampler2D uBackHill;
uniform sampler2D uFrontHill;
uniform sampler2D uGlyphMask;
uniform sampler2D uGlyphs;
uniform sampler2D uNoise;
uniform vec3 uBlack;
uniform vec3 uForest;
uniform vec3 uSignal;
uniform vec3 uMint;

out vec4 outColor;

const vec2 FRAME = vec2(1920.0, 1080.0);
const vec2 CELL = vec2(10.0, 16.5);
const float FRONT_DEPTH = 320.0;

/** Four random values that never change for a given cell. */
vec4 random(ivec2 cell) {
  return texelFetch(uNoise, cell & 255, 0);
}

/** Smooth noise with one random value per unit. Seeds land on unrelated areas. */
float noise(vec2 p, float seed) {
  return texture(uNoise, p / 256.0 + fract(seed * vec2(0.7549, 0.5698))).r;
}

/** B-spline sampling, so a coarse light map reads as a smooth gradient. */
vec2 light(sampler2D map, vec2 uv) {
  vec2 size = vec2(textureSize(map, 0));
  vec2 p = clamp(uv, 0.0, 1.0) * (size - 1.0);
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 g = 1.0 - f;
  vec2 w0 = g * g * g / 6.0;
  vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 a = (i - 0.5 + w1 / (w0 + w1)) / size;
  vec2 b = (i + 1.5 + w3 / (w2 + w3)) / size;
  vec2 s = w0 + w1;
  return mix(
    mix(texture(map, b).rg, texture(map, vec2(a.x, b.y)).rg, s.x),
    mix(texture(map, vec2(b.x, a.y)).rg, texture(map, a).rg, s.x),
    s.y);
}

/** Fine grain with short fibres. On the hills it slowly turns into new grain. */
float grainAt(vec2 p, float seed) {
  float fine = noise(p * 0.7, seed) - 0.5;
  float fibre = smoothstep(0.09, 0.0, abs(noise(p * 0.17, seed + 101.0) - 0.5)) - 0.3;
  return fine * 1.1 - fibre * 0.28;
}

float movingGrain(vec2 p) {
  float clock = uTime * 1.6;
  float seed = mod(floor(clock), 97.0);
  return mix(grainAt(p, seed), grainAt(p, seed + 1.0), fract(clock));
}

/** Loose dots at one per 12px cell, kept off the darker corners. */
float stipple(vec2 p, float brightness) {
  float dots = 0.0;
  ivec2 corner = ivec2(floor(p / 12.0 - 0.5));
  for (int y = 0; y < 2; y++) {
    for (int x = 0; x < 2; x++) {
      ivec2 cell = corner + ivec2(x, y);
      vec4 chance = random(cell);
      vec2 centre = (vec2(cell) + 0.15 + 0.7 * chance.xy) * 12.0;
      float shown = step(chance.z, smoothstep(0.5, 0.72, brightness));
      dots = max(dots, shown * smoothstep(2.5, 1.0, distance(p, centre)));
    }
  }
  return dots;
}

float glyph(int index, vec2 local) {
  // The atlas is drawn at six times the reference size.
  float detail = max(log2(6.0 * min(FRAME.x / uResolution.x, FRAME.y / uResolution.y)), 0.0);
  return textureLod(uGlyphs, vec2((float(index) + local.x) / 5.0, local.y), detail).r;
}

/**
 * Characters run X 8 0 S # with brightness. Slow swells of light cross the grid,
 * so neighbours change one after another: each fades out, then the next fades in.
 */
float characters(vec2 p, float overHill) {
  vec2 uv = p / FRAME;
  float shown = smoothstep(0.47, 0.31, uv.y);
  shown *= 1.0 - overHill * smoothstep(0.44, 0.32, abs(uv.x - 0.5));
  if (shown <= 0.0) return 0.0;

  vec2 grid = p / CELL;
  ivec2 cell = ivec2(floor(grid));
  // The pattern repeats every 128 columns, shifted so the seam does not show.
  ivec2 size = textureSize(uGlyphMask, 0);
  int row = (cell.y + cell.x / size.x * 5 + cell.y / size.y * 3) % size.y;
  int column = (cell.x + cell.y / size.y * 47) % size.x;
  float lit = texelFetch(uGlyphMask, ivec2(column, row), 0).r;
  if (lit == 0.0) return 0.0;

  vec2 centre = (vec2(cell) + 0.5) * CELL;
  vec2 place = centre / 150.0;
  float swell = noise(place + uTime * vec2(0.16, -0.07), 3.0) * 0.6
    + noise(place * 1.9 + uTime * vec2(-0.13, -0.19), 5.0) * 0.4;
  float brightness = light(uSky, centre / FRAME / vec2(1.0, uSkyDepth)).x;
  float level = (brightness - 0.5) * 3.6 - 0.5 + swell * 3.0 + random(cell).x * 0.9;
  level = clamp(level, 0.0, 4.999);

  int index = int(level);
  float phase = fract(level);
  vec2 local = fract(grid);
  float ink = glyph(index, local) * (index == 4 ? 1.0 : smoothstep(1.0, 0.86, phase));
  ink *= index == 0 ? 1.0 : smoothstep(0.0, 0.14, phase);
  return shown * lit * ink * mix(0.3, 1.15, smoothstep(0.3, 0.7, swell));
}

/** Night grade of the sky. The top stays near Forest, under the site header. */
vec3 skyColor(vec2 lit, float y) {
  float glow = 0.05 + 0.46 * smoothstep(0.45, 0.95, lit.x) + 0.14 * smoothstep(0.26, 0.36, y);
  float horizon = 0.7 * smoothstep(0.2, 0.38, lit.y);
  float amount = (glow + horizon) * mix(0.32, 1.0, smoothstep(0.02, 0.26, y));
  return mix(uForest, uSignal, min(amount, 0.95));
}

/** Black, Forest, Signal, Mint in order of brightness; pale light goes to Mint. */
vec3 hillColor(vec2 lit) {
  vec3 color = mix(uBlack, uForest, smoothstep(0.02, 0.14, lit.x));
  color = mix(color, uSignal, smoothstep(0.08, 0.62, lit.x));
  return mix(color, uMint, smoothstep(0.5, 0.85, lit.x) * smoothstep(0.4, 0.1, lit.y));
}

void main() {
  float scale = max(uResolution.x / FRAME.x, uResolution.y / FRAME.y);
  vec2 offset = (gl_FragCoord.xy - 0.5 * uResolution) / scale;
  vec2 p = 0.5 * FRAME + vec2(offset.x, -offset.y);
  vec2 uv = p / FRAME;

  vec2 ridge = texture(uRidges, vec2(uv.x, 0.5)).rg * FRAME.y;
  float onBack = smoothstep(-3.0, 3.0, p.y - ridge.x);
  float onFront = smoothstep(-3.5, 3.5, p.y - ridge.y);

  vec3 color = vec3(0.0);
  if (onBack < 1.0) {
    vec2 lit = light(uSky, vec2(uv.x, uv.y / uSkyDepth));
    color = skyColor(lit, uv.y);
    color *= 1.0 + 0.2 * grainAt(p, 0.0);
    color *= 1.0 - 0.3 * stipple(p, lit.x);
  }
  if (onBack > 0.0 && onFront < 1.0) {
    float depth = clamp((p.y - ridge.x) / (ridge.y - ridge.x), 0.0, 1.0);
    vec3 hill = hillColor(light(uBackHill, vec2(uv.x, sqrt(depth))));
    hill *= 1.0 + 0.4 * movingGrain(p);
    color = mix(color, hill, onBack);
  }
  // Characters float in front of the back hill's pale shoulders.
  color = mix(color, uMint, 0.42 * characters(p, onBack));
  if (onFront > 0.0) {
    float depth = clamp((p.y - ridge.y) / FRONT_DEPTH, 0.0, 1.0);
    vec3 hill = hillColor(light(uFrontHill, vec2(uv.x, sqrt(depth))));
    hill *= 1.0 + 0.65 * movingGrain(p);
    color = mix(color, hill, onFront);
  }
  outColor = vec4(color, 1.0);
}`;
