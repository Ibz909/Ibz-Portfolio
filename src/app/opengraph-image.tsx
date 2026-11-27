import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { profile } from "@/data/profile";
import { MonogramArt, ogColors } from "@/lib/og";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The default social preview, used by every page without its own. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: ogColors.bg,
        backgroundImage: `linear-gradient(135deg, ${ogColors.bg} 55%, rgba(37, 99, 235, 0.22))`,
        color: ogColors.fg,
      }}
    >
      <MonogramArt height={56} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {/* next/og bundles Geist Regular only, so the name is set large
            rather than bold. */}
        <div style={{ fontSize: 92, letterSpacing: -3 }}>{site.name}</div>
        <div
          style={{
            marginTop: 20,
            fontSize: 36,
            color: ogColors.muted,
          }}
        >
          {profile.descriptors[0]}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: `2px solid ${ogColors.line}`,
          paddingTop: 28,
          fontSize: 26,
          color: ogColors.accentText,
        }}
      >
        Projects · Technologies · Education · Contact
      </div>
    </div>,
    size,
  );
}
