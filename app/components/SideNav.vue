<script setup lang="ts">
const route = useRoute();

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
];

const isActive = (to: string) => {
  if (to === "/") {
    return route.path === "/";
  }

  return (
    route.path === to ||
    (to === "/blog" && route.path.startsWith("/blog/")) ||
    (to === "/projects" && route.path.startsWith("/projects/")) ||
    (to === "/gallery" && route.path.startsWith("/gallery"))
  );
};
</script>

<template>
  <nav
    aria-label="Main navigation"
    class="flex min-w-[16rem] items-center justify-end gap-5 text-sm"
  >
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="focus-ring inline-flex h-8 items-center border-b border-transparent text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--fg))]"
      :class="isActive(link.to) ? 'border-[rgb(var(--fg))] text-[rgb(var(--fg))]' : ''"
    >
      {{ link.label }}
    </NuxtLink>
  </nav>
</template>
