import { z } from "zod";

/** Shared by the form (client) and the /api/contact route (server). */
export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(contactLimits.name.min, "Please enter your name.")
    .max(
      contactLimits.name.max,
      `Please keep your name under ${contactLimits.name.max} characters.`,
    ),
  email: z
    .email("Please enter a valid email address.")
    .max(contactLimits.email.max, "That email address is too long."),
  subject: z
    .string()
    .trim()
    .min(contactLimits.subject.min, "Please add a short subject.")
    .max(
      contactLimits.subject.max,
      `Please keep the subject under ${contactLimits.subject.max} characters.`,
    ),
  message: z
    .string()
    .trim()
    .min(
      contactLimits.message.min,
      `Please write at least ${contactLimits.message.min} characters.`,
    )
    .max(
      contactLimits.message.max,
      `Please keep your message under ${contactLimits.message.max} characters.`,
    ),
  /** Honeypot: hidden from people, so it should always be empty. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
