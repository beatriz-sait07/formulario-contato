// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@vee-validate/nuxt',
    '@vue-api/nuxt',
    'nuxt-lucide-icons'
  ]
})