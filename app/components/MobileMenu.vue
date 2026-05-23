<script setup lang="ts">
const route = useRoute();
const isOpen = ref(false);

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

const close = () => {
  isOpen.value = false;
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    close();
  }
};

watch(
  () => route.fullPath,
  () => close(),
);

watch(isOpen, (value) => {
  document.documentElement.style.overflow = value ? "hidden" : "";
});

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <div class="sm:hidden">
    <button
      type="button"
      class="focus-ring relative z-50 inline-flex size-8 items-center justify-center text-[rgb(var(--fg))]"
      :aria-expanded="isOpen"
      aria-controls="mobile-menu"
      aria-label="Toggle navigation"
      @click="isOpen = !isOpen"
    >
      <Icon :name="isOpen ? 'lucide:x' : 'lucide:menu'" class="size-5" />
    </button>

    <Teleport to="body">
      <Transition name="mobile-menu">
        <div
          v-if="isOpen"
          id="mobile-menu"
          class="fixed inset-0 z-20 grid place-items-center bg-[rgb(var(--bg))] px-6 text-[rgb(var(--fg))] sm:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul class="flex flex-col items-center gap-7">
              <li v-for="link in links" :key="link.to">
                <NuxtLink
                  :to="link.to"
                  class="focus-ring block text-center text-5xl font-normal leading-none tracking-normal transition-colors"
                  :class="isActive(link.to) ? 'text-[rgb(var(--fg))]' : 'text-[rgb(var(--muted))]'"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
