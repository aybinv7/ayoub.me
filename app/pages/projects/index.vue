<script setup lang="ts">
definePageMeta({
  readingProgress: true,
  viewTransition: {
    enabled: true,
    toTypes: (to, from) =>
      from.path.startsWith("/projects/") ? ["project-back"] : ["projects-index"],
    fromTypes: (to) =>
      to.path.startsWith("/projects/") ? ["project-forward"] : ["projects-index"],
  },
});

const { data: projects } = await useAsyncData("projects", () =>
  queryCollection("projects").order("year", "DESC").all(),
);

useSeoMeta({
  title: "Projects",
  description: "Selected projects by AIT AYOUB.",
  ogTitle: "AIT AYOUB projects",
  ogDescription: "Selected software and product work by AIT AYOUB.",
});
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <header class="border-b border-[rgb(var(--line))] pb-7 sm:pb-8">
      <p
        class="mb-4 text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))] sm:text-sm sm:tracking-[0.32em]"
      >
        Projects
      </p>
      <h1 class="text-3xl font-normal leading-tight sm:text-5xl">Selected work</h1>
      <p class="mt-5 text-base leading-7 text-[rgb(var(--muted))] sm:text-lg sm:leading-8">
        Product systems, debugging tools, and focused internal software.
      </p>
    </header>

    <ol class="divide-y divide-[rgb(var(--line))]">
      <li v-for="project in projects" :key="project.path">
        <NuxtLink
          :to="project.path"
          class="focus-ring group grid gap-3 py-5 no-underline sm:grid-cols-[1fr_auto] sm:gap-4 sm:py-7"
        >
          <span>
            <span class="block text-sm text-[rgb(var(--muted))]">
              {{ project.year }} · {{ project.role }}
            </span>
            <span
              class="shared-title mt-3 block text-xl leading-tight sm:text-2xl"
              :style="{
                viewTransitionName: getProjectTitleTransitionName(project.path),
                viewTransitionClass: 'project-title',
              }"
            >
              {{ project.title }}
            </span>
            <span class="mt-3 block text-base leading-7 text-[rgb(var(--muted))]">
              {{ project.excerpt }}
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
