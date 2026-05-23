<script setup lang="ts">
import { galleryItems } from "~/data/gallery";

definePageMeta({
  readingProgress: true,
  fullWidth: true,
  viewTransition: {
    enabled: true,
    toTypes: ["gallery"],
    fromTypes: ["gallery"],
  },
});

const selectedIndex = ref<number | null>(null);
const isGalleryOpen = useState("gallery-open", () => false);

watch(
  selectedIndex,
  (value) => {
    isGalleryOpen.value = value !== null;
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  isGalleryOpen.value = false;
});

const runTransition = (update: () => void) => {
  if (
    !import.meta.client ||
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }

  document.startViewTransition(update);
};

const openCarousel = (index: number) => {
  runTransition(() => {
    selectedIndex.value = index;
  });
};

const closeCarousel = () => {
  runTransition(() => {
    selectedIndex.value = null;
  });
};

const getThumbnailTransitionStyle = (id: string) =>
  selectedIndex.value === null
    ? {
        viewTransitionName: `gallery-image-${id}`,
        viewTransitionClass: "gallery-image",
      }
    : undefined;

useSeoMeta({
  title: "Gallery",
  description: "A personal image gallery by AIT AYOUB.",
  ogTitle: "AIT AYOUB gallery",
  ogDescription: "Personal images and visual notes by AIT AYOUB.",
});
</script>

<template>
  <section class="w-full px-1 sm:px-2">
    <ol class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="(item, index) in galleryItems" :key="item.id">
        <button
          type="button"
          class="focus-ring group block w-full text-left"
          @click="openCarousel(index)"
        >
          <GalleryFrame
            :item="item"
            image-class="aspect-[4/5] max-h-[34rem] sm:aspect-[5/6] sm:max-h-[30rem]"
            :style="getThumbnailTransitionStyle(item.id)"
          />
        </button>
      </li>
    </ol>

    <ClientOnly>
      <GalleryCarousel
        v-if="selectedIndex !== null"
        :items="galleryItems"
        :initial-index="selectedIndex"
        @close="closeCarousel"
      />
    </ClientOnly>
  </section>
</template>
