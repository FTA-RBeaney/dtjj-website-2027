<script setup lang="ts">
import Lesson from "/images/about-us.jpg";

definePageMeta({
  layout: "website",
});

const { data: page } = await useAsyncData("vision", () =>
  queryCollection("pages").path("/vision").first());

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

useSeoMeta({
  title: `${page.value.title} | Downtown Jazz Jam`,
  description: page.value.description,
});
</script>

<template>
  <div v-if="page">
    <section class="section">
      <WebsiteHeader
        :title="page.title"
      />
      <div class="container grid grid-cols-2 gap-8">
        <div class="prose" style="max-width: 65ch; margin-inline: 0;">
          <ContentRenderer :value="page" />
        </div>
        <div>
          <img :src="Lesson" class="rounded-lg overflow-hidden">
        </div>
      </div>
    </section>
  </div>
</template>
