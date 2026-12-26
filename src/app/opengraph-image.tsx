import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 60,
          background: "#00cd77",
          color: "#04190e",
        }}
      >
        <svg viewBox="12.6 12.6 142.8 142.8" width="120" height="120" fill="#04190e">
          <path d="M12.6 12.6H155.4V46.2H46.2V77.7H111.3V111.3H12.6V12.6Z" />
          <path d="M121.8 56.7H155.4V155.4H12.6V121.8H121.8V56.7Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 140, letterSpacing: -8, lineHeight: 1 }}>INTRFAZE LAB</div>
          <div style={{ fontSize: 36, marginTop: 20 }}>Conversion-first design & dev studio</div>
        </div>
      </div>
    ),
    size,
  );
}
