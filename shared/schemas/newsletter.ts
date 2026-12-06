import * as z from "zod";

export const NewsletterSchema = z.object({
  firstName: z.string().min(2, "Too short"),
  email: z.email("Invalid email"),
});

export type Newsletter = z.output<typeof NewsletterSchema>;
