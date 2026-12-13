import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { CRESCENT_PATH } from "@/components/Logo";

export const alt = "Evenfall Night Recovery: a product launch page built as a portfolio demo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Image generation supports .woff but not .woff2, so read the .woff files from @fontsource.
// "use cache" lets Next.js build the image once at build time instead of on every request.
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const read = (style: "normal" | "italic") =>
    readFile(
      join(process.cwd(), `node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-${style}.woff`),
    ).then((file) => new Uint8Array(file).buffer);
  return Promise.all([read("normal"), read("italic")]);
}

export default async function Image() {
  const [regular, italic] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "70px 80px",
          background: "#05050a",
          backgroundImage: "radial-gradient(circle at 80% 42%, rgba(139,124,255,0.45), rgba(5,5,10,0) 48%)",
          color: "#ffffff",
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 28, letterSpacing: 10 }}>
            <svg width="34" height="34" viewBox="0 0 24 24">
              <path d={CRESCENT_PATH} fill="#f3e2b3" />
            </svg>
            <span style={{ marginLeft: 16 }}>EVENFALL</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontSize: 132, lineHeight: 0.95 }}>
            <span>Your nightly</span>
            <span style={{ fontStyle: "italic", color: "#f3e2b3" }}>reset.</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontSize: 30, color: "#a1a1aa" }}>
            <span>Built with Next.js, TypeScript and Tailwind CSS</span>
            <span style={{ marginTop: 6, color: "#c4bbff" }}>Portfolio demo · fictional brand</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 340 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width: 196,
                height: 50,
                borderRadius: 14,
                backgroundImage: "linear-gradient(90deg, #0b0b11, #3b3858 45%, #2a2841 62%, #08080d)",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: 226,
                height: 290,
                marginTop: -4,
                borderRadius: 30,
                border: "1px solid rgba(255,255,255,0.1)",
                backgroundImage: "linear-gradient(90deg, #06060b, #1b1931 32%, #272444 55%, #05050a)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%",
                  padding: "26px 0",
                  backgroundImage: "linear-gradient(180deg, rgba(139,124,255,0.32), rgba(139,124,255,0.05))",
                }}
              >
                <svg width="44" height="44" viewBox="0 0 24 24">
                  <path d={CRESCENT_PATH} fill="#f3e2b3" />
                </svg>
                <span style={{ marginTop: 14, fontSize: 30, letterSpacing: 8 }}>EVENFALL</span>
                <span style={{ marginTop: 4, fontSize: 15, letterSpacing: 4, color: "#c4bbff" }}>NIGHT RECOVERY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: regular, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
