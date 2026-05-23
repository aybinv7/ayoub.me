<script setup lang="ts">
const progress = ref(0);

let frame = 0;

const update = () => {
  cancelAnimationFrame(frame);

  frame = requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    progress.value = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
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
  <div class="fixed left-0 top-0 z-50 h-px w-full bg-transparent">
    <div
      class="h-full origin-left bg-[rgb(var(--fg))]"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
