import "server-only";
import { Resend } from "resend";
import type { ContactInput } from "@/lib/contact-schema";

/** Plain text only, so nothing a visitor types is ever rendered as HTML. */
export function buildContactEmail(input: ContactInput) {
  return {
    subject: `Portfolio: ${input.subject}`.replace(/[\r\n]+/g, " "),
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Subject: ${input.subject}`,
      "",
      input.message,
      "",
      "— Sent from the contact form on your portfolio.",
    ].join("\n"),
  };
}

/** Sends the message with Resend. Throws if Resend reports an error. */
export async function sendContactEmail(input: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from)
    throw new Error("Contact email isn't configured");

  const { subject, text } = buildContactEmail(input);
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: input.email,
    subject,
    text,
  });
  if (error) throw new Error(`Resend error: ${error.name}`);
}
