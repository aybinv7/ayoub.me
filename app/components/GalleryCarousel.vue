<script setup lang="ts">
import type { GalleryItem } from "~/data/gallery";

const props = defineProps<{
  items: GalleryItem[];
  initialIndex: number;
}>();

const emit = defineEmits<{
  close: [];
}>();

const track = ref<HTMLElement | null>(null);
const activeIndex = ref(props.initialIndex);
const showMeta = ref(true);
const isTrackReady = ref(false);

let frame = 0;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const renderedItems = computed(() =>
  isTrackReady.value
    ? props.items.map((item, index) => ({ index, item }))
    : [
        {
          index: props.initialIndex,
          item: props.items[props.initialIndex],
        },
      ],
);

const getSlideTransitionStyle = (slide: { index: number; item: GalleryItem }) =>
  slide.index === activeIndex.value
    ? {
        viewTransitionName: `gallery-image-${slide.item.id}`,
        viewTransitionClass: "gallery-image",
      }
    : undefined;

const scrollToIndex = (index: number, behavior: ScrollBehavior = "smooth") => {
  const node = track.value;
  const target = node?.children.item(index);

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const left = target.offsetLeft - (node.clientWidth - target.offsetWidth) / 2;

  node.scrollTo({
    behavior: prefersReducedMotion() ? "auto" : behavior,
    left,
  });
};

const move = (step: number) => {
  if (!isTrackReady.value) {
    return;
  }

  const next = Math.min(props.items.length - 1, Math.max(0, activeIndex.value + step));
  scrollToIndex(next);
};

const updateActiveIndex = () => {
  cancelAnimationFrame(frame);

  frame = requestAnimationFrame(() => {
    const node = track.value;

    if (!node) {
      return;
    }

    const center = node.scrollLeft + node.clientWidth / 2;
    const children = Array.from(node.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );

    activeIndex.value = children.reduce((closest, child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const currentCenter = children[closest].offsetLeft + children[closest].offsetWidth / 2;

      return Math.abs(childCenter - center) < Math.abs(currentCenter - center) ? index : closest;
    }, 0);
  });
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    emit("close");
  }

  if (event.key === "ArrowLeft") {
    move(-1);
  }

  if (event.key === "ArrowRight") {
    move(1);
  }
};

onMounted(async () => {
  document.documentElement.style.overflow = "hidden";
  window.addEventListener("keydown", onKeydown);
  await nextTick();
  requestAnimationFrame(async () => {
    isTrackReady.value = true;
    await nextTick();
    scrollToIndex(props.initialIndex, "auto");
    activeIndex.value = props.initialIndex;
    updateActiveIndex();
  });
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("keydown", onKeydown);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <div
    class="fixed inset-0 z-50 grid bg-[rgb(var(--bg))] text-[rgb(var(--fg))]"
    role="dialog"
    aria-modal="true"
  >
    <div
      class="relative mx-auto grid h-dvh w-full grid-rows-[auto_1fr] px-3 pt-3 pb-1 sm:px-4 sm:pt-4 sm:pb-1"
    >
      <header class="flex items-center justify-between">
        <p class="text-xs uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
          {{ activeIndex + 1 }} / {{ items.length }}
        </p>
        <div class="flex items-center gap-4">
          <button
            type="button"
            class="focus-ring text-sm text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--fg))]"
            @click="showMeta = !showMeta"
          >
            {{ showMeta ? "Hide text" : "Show text" }}
          </button>
          <button
            type="button"
            class="focus-ring inline-flex size-8 items-center justify-center text-[rgb(var(--fg))]"
            aria-label="Close gallery"
            @click="emit('close')"
          >
            <Icon name="lucide:x" class="size-5" />
          </button>
        </div>
      </header>

      <div class="grid min-h-0 content-center sm:px-16 lg:px-20">
        <ol
          ref="track"
          class="gallery-carousel-track"
          aria-label="Gallery carousel"
          tabindex="0"
          @scroll.passive="updateActiveIndex"
        >
          <li
            v-for="slide in renderedItems"
            :key="slide.item.id"
            class="gallery-carousel-slide"
            :style="getSlideTransitionStyle(slide)"
          >
            <GalleryFrame
              :item="slide.item"
              :show-meta="showMeta"
              image-class="group mx-auto aspect-[4/5] h-[78dvh] max-h-[78dvh] w-full max-w-full sm:aspect-[16/10] sm:h-[82dvh] sm:max-h-[82dvh]"
            />
          </li>
        </ol>
      </div>

      <div
        class="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between px-4 sm:flex"
      >
        <button
          type="button"
          class="gallery-carousel-control pointer-events-auto"
          :disabled="!isTrackReady || activeIndex === 0"
          aria-label="Previous image"
          @click="move(-1)"
        >
          <Icon name="lucide:arrow-left" class="size-4" />
        </button>
        <button
          type="button"
          class="gallery-carousel-control pointer-events-auto"
          :disabled="!isTrackReady || activeIndex === items.length - 1"
          aria-label="Next image"
          @click="move(1)"
        >
          <Icon name="lucide:arrow-right" class="size-4" />
        </button>
      </div>
    </div>
  </div>
</template>
