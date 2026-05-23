<script setup lang="ts">
import { profile } from "~/data/profile";

useSeoMeta({
  title: "Home",
  description:
    "AIT AYOUB portfolio: software engineering work, current focus, history, and contact.",
  ogTitle: "AIT AYOUB",
  ogDescription: "Software engineering portfolio with current work, history, writing, and contact.",
});
</script>

<template>
  <div class="space-y-12 sm:space-y-16 md:space-y-20">
    <section
      class="grid min-h-[42svh] content-center gap-8 md:min-h-[50vh] md:grid-cols-[1.25fr_0.75fr] md:gap-10"
    >
      <div>
        <p
          class="mb-4 text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))] sm:mb-5 sm:text-sm sm:tracking-[0.32em]"
        >
          {{ profile.role }}
        </p>
        <h1 class="max-w-3xl text-4xl font-normal leading-none sm:text-6xl md:text-7xl">
          {{ profile.name }}
        </h1>
      </div>

      <div
        class="self-end border-t border-[rgb(var(--line))] pt-5 text-base leading-7 text-[rgb(var(--muted))]"
      >
        <p>{{ profile.location }}</p>
        <a
          class="focus-ring mt-6 inline-block text-[rgb(var(--fg))] underline decoration-[rgb(var(--line))] underline-offset-8 hover:decoration-[rgb(var(--fg))]"
          :href="`mailto:${profile.email}`"
        >
          {{ profile.email }}
        </a>
        <div class="mt-5 flex flex-wrap gap-2">
          <a
            v-for="link in profile.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noreferrer"
            class="focus-ring inline-flex h-9 items-center gap-2 border border-[rgb(var(--line))] px-3 text-sm text-[rgb(var(--fg))] transition-colors hover:bg-[rgb(var(--soft))]"
          >
            <Icon :name="link.icon" class="size-4" />
            {{ link.label }}
          </a>
        </div>
      </div>
    </section>

    <section
      id="now"
      class="grid gap-5 border-t border-[rgb(var(--line))] pt-7 md:grid-cols-[0.35fr_1fr] md:gap-7 md:pt-8"
    >
      <h2
        class="text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))] sm:text-sm sm:tracking-[0.32em]"
      >
        Now
      </h2>
      <div class="space-y-4 text-base leading-7 sm:text-lg sm:leading-8">
        <p v-for="item in profile.now" :key="item">
          {{ item }}
        </p>
      </div>
    </section>

    <section
      id="history"
      class="grid gap-5 border-t border-[rgb(var(--line))] pt-7 md:grid-cols-[0.35fr_1fr] md:gap-7 md:pt-8"
    >
      <h2
        class="text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))] sm:text-sm sm:tracking-[0.32em]"
      >
        Years
      </h2>
      <ol class="divide-y divide-[rgb(var(--line))]">
        <li
          v-for="entry in profile.years"
          :key="entry.year"
          class="grid gap-2 py-5 sm:grid-cols-[8rem_1fr] sm:gap-3 sm:py-6"
        >
          <time class="text-sm text-[rgb(var(--muted))]">
            {{ entry.year }}
          </time>
          <p class="text-base leading-7 sm:text-lg">
            {{ entry.text }}
          </p>
        </li>
      </ol>
    </section>
  </div>
</template>
