import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-14',

  devtools: {
    enabled: true,
  },

  modules: [
    '@nuxtjs/i18n',
  ],

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    langDir: 'locales',

    locales: [
      {
        code: 'fr',
        language: 'fr-FR',
        name: 'Français',
        file: 'fr.json',
      },
      {
        code: 'en',
        language: 'en-US',
        name: 'English',
        file: 'en.json',
      },
    ],

    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'cliph_locale',
      redirectOn: 'root',
      fallbackLocale: 'fr',
    },
  },

  css: [
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  app: {
    head: {
      title: 'ClipH',

      meta: [
        {
          name: 'theme-color',
          content: '#050505',
        },
      ],

      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/logo.png',
        },
        {
          rel: 'apple-touch-icon',
          href: '/logo.png',
        },
      ],
    },
  },

  nitro: {
    compressPublicAssets: true,
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },
})
