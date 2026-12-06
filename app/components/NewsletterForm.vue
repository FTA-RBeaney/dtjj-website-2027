<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import type { Newsletter } from "#shared/schemas/newsletter";
import { NewsletterSchema } from "#shared/schemas/newsletter";

const toast = useToast();
const formSubmitted = ref(false);

const formState = reactive<Partial<Newsletter>>({
  firstName: "",
  email: "",
});

async function onSubmit(event: FormSubmitEvent<Newsletter>) {
  const result = NewsletterSchema.safeParse(event.data);

  if (!result.success) {
    toast.add({
      title: "Newsletter Sign Up",
      description: "Please check your input.",
      color: "error",
    });
    return;
  }

  await $fetch("/api/newsletter", { method: "POST", body: event.data });

  toast.add({
    title: "Newsletter Sign Up",
    description: "Thank you for signing up!",
    color: "success",
  });
  formSubmitted.value = true;
}
</script>

<template>
  <div v-if="!formSubmitted" class="signup text-center flex flex-col items-center max-w-2xl mt-12">
    <p class="signup__title">
      Join the list for 2027
    </p>
    <p>
      Enter your email to receive updates and announcements on the next edition.
    </p>
    <UForm
      :schema="NewsletterSchema"
      :state="formState"
      class="w-100 p-6"
      @submit="onSubmit"
    >
      <div class="grid gap-4">
        <UFormField name="firstName">
          <label for="newsletter-firstName">Name</label>
          <input
            id="newsletter-name"
            v-model="formState.firstName"
            type="text"
            autocomplete="name"
          >
        </UFormField>
        <UFormField name="email">
          <label for="newsletter-email">Email</label>
          <input
            id="newsletter-email"
            v-model="formState.email"
            type="email"
            autocomplete="email"
          >
        </UFormField>
      </div>
      <UButton
        type="submit"
        class="btn btn--primary"
        block
      >
        Sign up
      </UButton>
    </UForm>
  </div>
  <div v-else class="signup text-center flex flex-col items-center max-w-2xl mt-12">
    <p class="signup__title">
      Thank you for signing up!
    </p>
  </div>
</template>
