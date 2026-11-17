import { z } from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.string().email("Please enter a valid email address.").max(254, "Email address is too long.")),
  consent: z.boolean().refine((value) => value, "Please confirm that you would like to receive supporter updates."),
});

export type NewsletterSignup = z.infer<typeof newsletterSchema>;
