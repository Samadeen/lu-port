import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_AUTHOR, SITE_DESCRIPTION } from "@/src/seo";

export const alt = "nwa · Ugonwa Ohagwasi, Product Designer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/images/favicon/apple-touch-icon.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f6f2ec",
          padding: "72px",
        }}
      >
        <img src={logoSrc} width={180} height={180} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "#1a1714",
              lineHeight: 1.05,
            }}
          >
            {SITE_AUTHOR}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#5f5a55",
              lineHeight: 1.35,
              maxWidth: 920,
            }}
          >
            {SITE_DESCRIPTION}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
