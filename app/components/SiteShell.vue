<script setup lang="ts">
const year = new Date().getFullYear();
const route = useRoute();
const showArt = computed(() => route.meta.art !== false);
const showReadingProgress = computed(() => route.meta.readingProgress === true);
const isFullWidth = computed(() => route.meta.fullWidth === true);
const isGalleryOpen = useState("gallery-open", () => false);
const { isHidden: isHeaderHidden } = useMobileHeaderAutoHide();
</script>

<template>
  <div class="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--fg))]">
    <ArtPlum v-if="showArt" />
    <ClientOnly>
      <ReadingProgress v-if="showReadingProgress" />
    </ClientOnly>

    <header
      class="sticky top-0 z-30 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 bg-transparent px-4 py-3 transition-transform duration-300 sm:gap-5 sm:border-b sm:border-[rgb(var(--line))] sm:px-8 sm:py-4 md:relative md:border-b-0 md:bg-transparent md:py-6 md:backdrop-blur-0"
      :class="[
        isHeaderHidden ? '-translate-y-full sm:translate-y-0' : 'translate-y-0',
        isGalleryOpen ? 'pointer-events-none -translate-y-full opacity-0' : 'opacity-100',
      ]"
    >
      <NuxtLink
        to="/"
        class="focus-ring text-xs tracking-[0.28em] [view-transition-name:site-mark] sm:text-sm"
      >
        AYBINV7
      </NuxtLink>
      <div class="flex items-center gap-5">
        <div class="hidden sm:block">
          <SideNav />
        </div>
        <ClientOnly>
          <div class="[view-transition-name:theme-toggle]">
            <ThemeToggle />
          </div>
        </ClientOnly>
        <ClientOnly>
          <MobileMenu />
        </ClientOnly>
      </div>
    </header>

    <main
      class="relative z-10 mx-auto w-full px-4 pb-16 pt-8 sm:px-8 md:pb-24 md:pt-10"
      :class="isFullWidth ? 'max-w-none' : 'max-w-5xl'"
    >
      <slot />
    </main>

    <footer
      class="relative z-10 mx-auto flex w-full max-w-5xl justify-between px-4 pb-14 text-sm text-[rgb(var(--muted))] sm:px-8 md:pb-10"
      :class="isGalleryOpen ? 'hidden' : ''"
    >
      <span>{{ year }}</span>
    </footer>
  </div>
</template>
