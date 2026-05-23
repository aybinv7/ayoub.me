<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug ?? "");
const path = `/blog/${slug}`;
const { data: post } = await useAsyncData(`blog-${slug}`, () =>
  queryCollection("blog").path(path).first(),
);
const readTime = computed(() => getReadingTime(post.value?.body));

definePageMeta({
  art: false,
  readingProgress: true,
  viewTransition: {
    enabled: true,
    toTypes: (to, from) => (from.path === "/blog" ? ["blog-forward"] : ["blog-detail"]),
    fromTypes: (to) => (to.path === "/blog" ? ["blog-back"] : ["blog-detail"]),
  },
});

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post not found",
  });
}

useSeoMeta({
  title: () => post.value?.title ?? "Blog",
  description: () => post.value?.excerpt ?? "Writing by AIT AYOUB.",
  ogTitle: () => post.value?.title ?? "AIT AYOUB writing",
  ogDescription: () => post.value?.excerpt ?? "Writing by AIT AYOUB.",
});
</script>

<template>
  <article v-if="post" class="mx-auto max-w-3xl">
    <NuxtLink
      to="/blog"
      class="focus-ring mb-8 inline-flex items-center gap-2 text-sm text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--fg))]"
    >
      <Icon name="lucide:arrow-left" class="size-4" />
      Blog
    </NuxtLink>

    <header class="border-b border-[rgb(var(--line))] pb-7 sm:pb-8">
      <h1 class="text-3xl font-normal leading-tight sm:text-5xl">
        <span
          class="shared-title"
          :style="{
            viewTransitionName: getBlogTitleTransitionName(post.path),
            viewTransitionClass: 'blog-title',
          }"
        >
          {{ post.title }}
        </span>
      </h1>
      <div class="mt-5 flex flex-wrap gap-2">
        <span class="meta-badge">{{ post.date }}</span>
        <span class="meta-badge">{{ readTime }} min read</span>
      </div>
      <p class="mt-5 text-base leading-7 text-[rgb(var(--muted))] sm:text-lg sm:leading-8">
        {{ post.excerpt }}
      </p>
    </header>

    <ContentRenderer :value="post" class="markdown-body" />

    <NuxtLink
      to="/blog"
      class="focus-ring mt-9 inline-flex items-center gap-2 text-sm text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]"
    >
      <Icon name="lucide:arrow-left" class="size-4" />
      Back to writing
    </NuxtLink>
  </article>
</template>
