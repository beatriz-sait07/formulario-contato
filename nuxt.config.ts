// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  app: {
    head: {
      title: "Formulário de Contato",
      meta: [{ name: "description", content: "Formulário de Contato" }],
    },
  },

  modules: [
    "@nuxtjs/tailwindcss",
    "@vee-validate/nuxt",
    "@vue-api/nuxt",
    "nuxt-lucide-icons",
  ],
});