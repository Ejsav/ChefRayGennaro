import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og";
import { site } from "@/lib/site";
import { slotImage } from "@/lib/media";

// 1200×630 share card rendered at build time: the name in Instrument Serif under a
// warm candle pool, the same scene as the hero. When the portrait slot is
// slot has an asset (content/media.ts) it takes the right of the card.
export const alt = "Chef Ray Gennaro | A table worth gathering around.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share renderer reads JPEG and PNG only.
function portrait(): string | null {
  const a = slotImage("portrait")?.image;
  const mime = a?.src.match(/\.jpe?g$/i) ? "image/jpeg" : a?.src.match(/\.png$/i) ? "image/png" : null;
  if (!a || !mime) return null;
  try {
    const buf = readFileSync(join(process.cwd(), "public", a.src));
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OG() {
  const [first = "", ...rest] = site.name.split(" ");
  const fonts = await ogFonts(first, `Chef ${rest.join(" ")} A table worth gathering around.`);
  const face = portrait();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#110c09", color: "#ede5d6", fontFamily: "Display, serif" }}>
        {face ? (
          <img src={face} alt="" width={504} height={630} style={{ position: "absolute", right: 0, top: 0, width: 504, height: 630, objectFit: "cover" }} />
        ) : null}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: face
              ? "linear-gradient(90deg, #110c09 50%, rgba(17,12,9,0.55) 72%, rgba(17,12,9,0.05) 100%)"
              : "radial-gradient(60% 70% at 50% 110%, rgba(205,140,70,0.42), rgba(120,62,28,0.15) 50%, transparent 80%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "72px 80px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 18, letterSpacing: 6, color: "#a89b8c", fontFamily: "sans-serif" }}>
            <div style={{ width: 48, height: 1, background: "#be9c68" }} />
            {`PRIVATE CHEF · ${site.region.toUpperCase()}`}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", marginTop: 28, fontSize: 150, lineHeight: 0.95, letterSpacing: -3 }}>
            <span style={{ fontSize: 34, fontStyle: "italic", color: "#be9c68", marginRight: 18 }}>Chef</span>
            {first}&nbsp;<span style={{ fontStyle: "italic" }}>{rest.join(" ")}</span>
          </div>
          <div style={{ marginTop: 34, fontSize: 30, color: "rgba(237,229,214,0.82)", fontStyle: "italic" }}>
            A table worth gathering around.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
