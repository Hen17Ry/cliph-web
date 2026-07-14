import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-14',

  devtools: {
    enabled: true,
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
      htmlAttrs: {
        lang: 'fr',
      },

      title: 'ClipH',

      meta: [
        {
          name: 'description',
          content:
            'ClipH est un gestionnaire moderne et persistant de presse-papiers pour Linux. Retrouvez facilement vos textes, images et fichiers copiés.',
        },
        {
          name: 'theme-color',
          content: '#050505',
        },
        {
          property: 'og:title',
          content: 'ClipH — Votre presse-papiers, toujours prêt',
        },
        {
          property: 'og:description',
          content:
            'Historique persistant, recherche rapide et insertion simplifiée pour Linux.',
        },
        {
          property: 'og:type',
          content: 'website',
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
