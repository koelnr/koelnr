import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { home } from "@/config/home";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse can't read CSS, so these repeat the colour tokens in globals.css.
const ground = "#f6f6f4";
const cell = "#fcfcfa";
const ink = "#17181c";
const line = "2px solid #2b2c31";

export default async function OpengraphImage() {
  const bold = await readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf"));

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 40, background: ground, color: ink }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, border: line, background: cell }}>
          <div style={{ display: "flex", flex: 1, padding: 48 }}>
            <div style={{ display: "flex", maxWidth: 1000, fontSize: 92, lineHeight: 1, letterSpacing: -4 }}>
              {home.opening.title.toLowerCase()}
            </div>
          </div>
          <div style={{ display: "flex", borderTop: line, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", padding: "26px 48px", fontSize: 40, letterSpacing: -1 }}>
              {siteConfig.name} by {siteConfig.owner}
            </div>
            <div style={{ display: "flex", borderLeft: line, padding: "26px 48px", fontSize: 40, background: ink, color: cell }}>
              →
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Geist", data: bold, weight: 700 }] },
  );
}
