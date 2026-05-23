export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  experimental: {
    viewTransition: true,
  },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxtjs/tailwindcss", "@nuxt/icon", "@nuxt/content"],
  app: {
    viewTransition: false,
    head: {
      htmlAttrs: {
        lang: "en-GB",
      },
      titleTemplate: "%s | AIT AYOUB",
      meta: [
        { name: "theme-color", content: "#ffffff" },
        {
          name: "description",
          content: "AIT AYOUB portfolio. Software work, current focus, writing, and contact.",
        },
        {
          property: "og:site_name",
          content: "AIT AYOUB",
        },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/logo/karam-icon.png" },
        { rel: "apple-touch-icon", href: "/logo/karam.jpg" },
      ],
    },
  },
});
