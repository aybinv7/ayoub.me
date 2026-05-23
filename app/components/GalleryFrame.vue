<script setup lang="ts">
import type { GalleryItem } from "~/data/gallery";

const props = withDefaults(
  defineProps<{
    item: GalleryItem;
    imageClass?: string;
    imageSizeClass?: string;
    imageObjectClass?: string;
    imageStyle?: Record<string, string>;
    showMeta?: boolean;
  }>(),
  {
    imageClass: "",
    imageSizeClass: "h-full w-full",
    imageObjectClass: "object-cover",
    imageStyle: () => ({}),
    showMeta: true,
  },
);

const hasError = ref(false);
const canShowImage = computed(() => Boolean(props.item.src) && !hasError.value);

watch(
  () => props.item.src,
  () => {
    hasError.value = false;
  },
);
</script>

<template>
  <figure class="min-w-0">
    <div
      class="relative grid overflow-hidden border border-[rgb(var(--line))] bg-[rgb(var(--soft))]"
      :class="imageClass"
    >
      <img
        v-if="canShowImage"
        :src="item.src"
        :alt="item.title"
        :class="[imageSizeClass, imageObjectClass]"
        :style="imageStyle"
        loading="lazy"
        decoding="async"
        @error="hasError = true"
      />
      <div
        v-else
        class="grid h-full min-h-64 place-items-center px-6 text-center text-[rgb(var(--muted))]"
      >
        <span class="text-sm uppercase tracking-[0.28em]">{{ item.title }}</span>
      </div>
      <figcaption
        v-if="showMeta"
        class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/42 to-transparent px-4 pb-4 pt-16 text-white opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <h2 class="text-xl font-normal leading-tight">{{ item.title }}</h2>
        <p class="mt-1 max-w-xl text-sm leading-5 text-white/78">
          {{ item.description }}
        </p>
      </figcaption>
    </div>
  </figure>
</template>
