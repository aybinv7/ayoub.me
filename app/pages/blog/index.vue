<script setup lang="ts">
definePageMeta({
  readingProgress: true,
  viewTransition: {
    enabled: true,
    toTypes: (to, from) => (from.path.startsWith("/blog/") ? ["blog-back"] : ["blog-index"]),
    fromTypes: (to) => (to.path.startsWith("/blog/") ? ["blog-forward"] : ["blog-index"]),
  },
});

const { data: posts } = await useAsyncData("blog-posts", () =>
  queryCollection("blog").order("date", "DESC").all(),
);

useSeoMeta({
  title: "Blog",
  description: "Writing by AIT AYOUB on software, product shape, and engineering.",
  ogTitle: "AIT AYOUB writing",
  ogDescription: "Writing by AIT AYOUB on software and engineering.",
});
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <header class="border-b border-[rgb(var(--line))] pb-7 sm:pb-8">
      <p
        class="mb-4 text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))] sm:text-sm sm:tracking-[0.32em]"
      >
        Blog
      </p>
      <h1 class="text-3xl font-normal leading-tight sm:text-5xl">Writing</h1>
      <p class="mt-5 text-base leading-7 text-[rgb(var(--muted))] sm:text-lg sm:leading-8">
        Notes from software work. Short, specific, and edited.
      </p>
    </header>

    <ol class="divide-y divide-[rgb(var(--line))]">
      <li v-for="post in posts" :key="post.path">
        <NuxtLink
          :to="post.path"
          class="focus-ring group grid gap-3 py-5 no-underline sm:grid-cols-[1fr_auto] sm:gap-4 sm:py-7"
        >
          <span>
            <span class="block text-sm text-[rgb(var(--muted))]">{{ post.date }}</span>
            <span
              class="shared-title mt-3 block text-xl leading-tight sm:text-2xl"
              :style="{
                viewTransitionName: getBlogTitleTransitionName(post.path),
                viewTransitionClass: 'blog-title',
              }"
            >
              {{ post.title }}
            </span>
            <span class="mt-3 block text-base leading-7 text-[rgb(var(--muted))]">
              {{ post.excerpt }}
            </span>
          </span>
          <span
            class="inline-flex items-center text-[rgb(var(--muted))] group-hover:text-[rgb(var(--fg))]"
          >
            <Icon name="lucide:arrow-up-right" class="size-5" />
          </span>
        </NuxtLink>
      </li>
    </ol>
  </section>
</template>
