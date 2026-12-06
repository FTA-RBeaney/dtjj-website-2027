/**
 * Sync a contact's details from Supabase to Brevo using their email.
 */

export async function syncContactToBrevo({ firstName, email }: { firstName: string; email: string }) {
  await $fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    // eslint-disable-next-line node/no-process-env
    headers: { "api-key": process.env.BREVO_API_KEY! },
    body: {
      email,
      updateEnabled: true, // upsert
      attributes: {
        FIRSTNAME: firstName,
        TSHIRT_PREORDER: false,
      },
      listIds: [13],
    },
  });
}
