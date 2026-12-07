import { NewsletterSchema } from "#shared/schemas/newsletter";
import { syncContactToBrevo } from "../utils/brevo";

export default defineEventHandler(async (event) => {
  const body = NewsletterSchema.parse(await readBody(event));

  try {
    await syncContactToBrevo(body);
  }
  catch (error: any) {
    // Brevo's response body says why (e.g. "Key not found" or "unrecognised IP address")
    console.error("[newsletter] Brevo request failed", error?.statusCode, error?.data ?? error);
    throw createError({ statusCode: 502, statusMessage: "Newsletter signup failed" });
  }

  return { ok: true };
});
