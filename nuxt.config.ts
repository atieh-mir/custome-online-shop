export default defineNuxtConfig({
  app: {
    head: {
      title: 'Customme Shop',
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate',
    '@nuxtjs/tailwindcss',
  ],
});
