/**
 * Local LinkedIn mark (Simple Icons no longer includes it): a rounded
 * square with "in" cut out.
 */
export function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4 1h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm1.6 7.9V19h3.2V8.9H5.6Zm1.6-1.4a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7ZM10.6 8.9V19h3.2v-5.3c0-1.5.6-2.3 1.8-2.3 1.1 0 1.6.8 1.6 2.3V19h3.2v-6c0-2.9-1.4-4.3-3.6-4.3-1.4 0-2.4.6-3 1.6V8.9h-3.2Z"
      />
    </svg>
  );
}
