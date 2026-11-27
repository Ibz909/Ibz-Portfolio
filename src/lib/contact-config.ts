import "server-only";

/** True only when every Resend setting is present. Never exposes the values. */
export function isContactConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
    process.env.CONTACT_TO_EMAIL &&
    process.env.CONTACT_FROM_EMAIL,
  );
}
