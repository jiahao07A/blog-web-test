import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Layered Portrait";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 68px",
          background: "linear-gradient(135deg, #f6efe3 0%, #ead9c2 55%, #d6bea6 100%)",
          color: "#1c1b19",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>LP BLOG</div>
        <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, maxWidth: "92%" }}>{title}</div>
        <div style={{ fontSize: 22, opacity: 0.85 }}>Personal Journal on Design & Frontend Engineering</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
