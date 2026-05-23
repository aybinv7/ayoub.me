<script setup lang="ts">
const { isReady, mode, toggleMode } = useThemeMode();
</script>

<template>
  <button
    type="button"
    class="focus-ring inline-flex size-8 items-center justify-center text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--fg))]"
    :aria-label="`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`"
    @click="toggleMode"
  >
    <Icon :name="isReady && mode === 'dark' ? 'lucide:moon' : 'lucide:sun'" class="size-4" />
  </button>
</template>
