export default defineNuxtConfig({
  css:['./app/assets/styles/main.css'],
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
    '@nuxtjs/storybook',
  ],


   components: [
    {
      path: '~/components/',
      pathPrefix: false,
    },
    {
      path: '~/components/**',
      pathPrefix: false,
    }
  ]
});