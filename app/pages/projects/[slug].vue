<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug ?? "");
const path = `/projects/${slug}`;
const { data: project } = await useAsyncData(`project-${slug}`, () =>
  queryCollection("projects").path(path).first(),
);
const readTime = computed(() => getReadingTime(project.value?.body));

definePageMeta({
  art: false,
  readingProgress: true,
  viewTransition: {
    enabled: true,
    toTypes: (to, from) => (from.path === "/projects" ? ["project-forward"] : ["project-detail"]),
    fromTypes: (to) => (to.path === "/projects" ? ["project-back"] : ["project-detail"]),
  },
});

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
  });
}

useSeoMeta({
  title: () => project.value?.title ?? "Project",
  description: () => project.value?.excerpt ?? "Selected project by AIT AYOUB.",
  ogTitle: () => project.value?.title ?? "AIT AYOUB project",
  ogDescription: () => project.value?.excerpt ?? "Selected project by AIT AYOUB.",
});
</script>

<template>
  <article v-if="project" class="mx-auto max-w-3xl">
    <NuxtLink
      to="/projects"
      class="focus-ring mb-8 inline-flex items-center gap-2 text-sm text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--fg))]"
    >
      <Icon name="lucide:arrow-left" class="size-4" />
      Projects
    </NuxtLink>

    <header class="border-b border-[rgb(var(--line))] pb-7 sm:pb-8">
      <h1 class="text-3xl font-normal leading-tight sm:text-5xl">
        <span
          class="shared-title"
          :style="{
            viewTransitionName: getProjectTitleTransitionName(project.path),
            viewTransitionClass: 'project-title',
          }"
        >
          {{ project.title }}
        </span>
      </h1>
      <div class="mt-5 flex flex-wrap gap-2">
        <span class="meta-badge">{{ project.year }}</span>
        <span class="meta-badge">{{ project.role }}</span>
        <span class="meta-badge">{{ readTime }} min read</span>
      </div>
      <div class="mt-4 flex flex-wrap gap-3">
        <a
          v-if="project.href"
          :href="project.href"
          target="_blank"
          rel="noreferrer"
          class="project-action-link"
        >
          <Icon name="lucide:github" class="size-4" />
          GitHub
        </a>
        <a
          v-if="project.website"
          :href="project.website"
          target="_blank"
          rel="noreferrer"
          class="project-action-link"
        >
          <Icon name="lucide:globe" class="size-4" />
          Website
        </a>
      </div>
      <p class="mt-5 text-base leading-7 text-[rgb(var(--muted))] sm:text-lg sm:leading-8">
        {{ project.excerpt }}
      </p>
    </header>

    <ContentRenderer :value="project" class="markdown-body" />
  </article>
</template>
