/** Original "IM" monogram: a bar, a folded M and an accent dot. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 28"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <rect x="2" y="4" width="4.5" height="20" rx="0.75" fill="currentColor" />
      <path
        d="M13 24V4.5l8.5 11.5L30 4.5V24"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinejoin="miter"
        strokeLinecap="butt"
      />
      <circle cx="38.5" cy="21.5" r="2.75" className="fill-accent" />
    </svg>
  );
}
