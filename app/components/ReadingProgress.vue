<script setup lang="ts">
const progress = ref(0);
const isVisible = ref(false);
const isGalleryOpen = useState("gallery-open", () => false);

let frame = 0;

const update = () => {
  cancelAnimationFrame(frame);

  frame = requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    progress.value = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    isVisible.value = window.scrollY > 280;
  });
};

const scrollToTop = () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    top: 0,
  });
};

onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", update);
  window.removeEventListener("resize", update);
});
</script>

<template>
  <div>
    <div class="fixed left-0 top-0 z-50 h-px w-full bg-transparent">
      <div
        v-if="!isGalleryOpen"
        class="h-full origin-left bg-[rgb(var(--fg))]"
        :style="{ transform: `scaleX(${progress})` }"
      />
    </div>

    <button
      type="button"
      class="focus-ring fixed bottom-5 right-4 z-40 inline-flex size-9 items-center justify-center border border-[rgb(var(--line))] bg-[rgb(var(--bg))]/95 text-[rgb(var(--fg))] backdrop-blur transition duration-300 hover:bg-[rgb(var(--soft))] sm:bottom-6 sm:right-8"
      :class="
        isVisible && !isGalleryOpen
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      "
      aria-label="Return to top"
      @click="scrollToTop"
    >
      <Icon name="lucide:arrow-up" class="size-4" />
    </button>
  </div>
</template>
