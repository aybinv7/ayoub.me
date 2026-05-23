export const useThemeMode = () => {
  const mode = useState<"light" | "dark">("theme-mode", () => "light");
  const isReady = useState("theme-mode-ready", () => false);

  const setDocumentMode = (value: "light" | "dark") => {
    mode.value = value;

    if (import.meta.client) {
      document.documentElement.classList.toggle("dark", value === "dark");
      localStorage.setItem("theme-mode", value);
    }
  };

  const toggleMode = (event?: MouseEvent) => {
    const nextMode = mode.value === "dark" ? "light" : "dark";

    if (
      !import.meta.client ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDocumentMode(nextMode);
      return;
    }

    const source = event?.currentTarget;
    const bounds = source instanceof HTMLElement ? source.getBoundingClientRect() : null;
    const x = bounds
      ? Math.min(Math.max(bounds.left + bounds.width / 2, 48), window.innerWidth - 48)
      : window.innerWidth - 48;

    document.documentElement.dataset.themeTransition = "active";

    const transition = document.startViewTransition(() => {
      setDocumentMode(nextMode);
    });

    void transition.finished.finally(() => {
      delete document.documentElement.dataset.themeTransition;
    });

    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `polygon(${x - 2}px 0, ${x + 18}px 0, ${x + 2}px 100%, ${x - 18}px 100%)`,
            "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          ],
        },
        {
          duration: 1180,
          easing: "cubic-bezier(0.83, 0, 0.17, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );

      document.documentElement.animate(
        {
          opacity: [1, 0.72],
          filter: ["contrast(1)", "contrast(0.92)"],
          transform: ["scale(1)", "scale(0.996)"],
        },
        {
          duration: 1180,
          easing: "cubic-bezier(0.83, 0, 0.17, 1)",
          pseudoElement: "::view-transition-old(root)",
        },
      );
    });
  };

  if (import.meta.client) {
    onMounted(() => {
      const saved = localStorage.getItem("theme-mode");
      const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

      setDocumentMode(saved === "light" || saved === "dark" ? saved : preferred);
      isReady.value = true;
    });
  }

  return {
    isReady: readonly(isReady),
    mode: readonly(mode),
    toggleMode,
  };
};
