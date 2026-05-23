export const useMobileHeaderAutoHide = () => {
  const route = useRoute();
  const isHidden = ref(false);

  let frame = 0;
  let lastY = 0;

  const update = () => {
    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(() => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (currentY < 24 || delta < -6) {
        isHidden.value = false;
      } else if (delta > 6 && currentY > 80) {
        isHidden.value = true;
      }

      lastY = currentY;
    });
  };

  watch(
    () => route.fullPath,
    () => {
      isHidden.value = false;
      lastY = 0;
    },
  );

  onMounted(() => {
    lastY = window.scrollY;
    window.addEventListener("scroll", update, { passive: true });
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", update);
  });

  return { isHidden };
};
