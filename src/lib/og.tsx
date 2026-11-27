/**
 * Shared artwork for generated images (Open Graph, Apple touch icon).
 * Satori needs inline styles and literal colours, so the dark theme's
 * token values are repeated here.
 */
export const ogColors = {
  bg: "#0b1322",
  fg: "#f1f5f9",
  muted: "#a4b1c4",
  accent: "#3b82f6",
  accentText: "#60a5fa",
  line: "#1f2d42",
} as const;

export function MonogramArt({ height }: { height: number }) {
  return (
    <svg
      viewBox="0 0 44 28"
      height={height}
      width={(height * 44) / 28}
      fill="none"
    >
      <rect x="2" y="4" width="4.5" height="20" rx="0.75" fill={ogColors.fg} />
      <path
        d="M13 24V4.5l8.5 11.5L30 4.5V24"
        stroke={ogColors.fg}
        strokeWidth="4.5"
      />
      <circle cx="38.5" cy="21.5" r="2.75" fill={ogColors.accent} />
    </svg>
  );
}
