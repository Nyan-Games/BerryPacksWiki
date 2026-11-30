import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "BerryPacks Wiki",
  description: "The Official BerryPacks Wiki",
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
        ['link', { rel: 'icon', type: 'image/png', href: '/favicon-32.png', sizes: '32x32' }],
        ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }]
  ],
  themeConfig: {
    logo: '/logo.png',
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Gameplay', link: '/gameplay' },
      { text: 'Packs', link: '/packs' },
      { text: 'Commands', link: '/commands' }
    ],

    sidebar: {
      '/gameplay': [
        {
          text: "Gameplay",
          items: [
            {text: 'Overview', link: '/gameplay'},
            {text: 'Berry Dust', link: '/gameplay/berrydust'}
          ]
        }
      ],
      '/packs': [
        {
          text: "Packs",
          items: [
            {text: 'Overview', link: '/packs'}
          ]
        }
      ],
      '/commands': [
        {
          text: "Commands",
          items: [
            {text: 'Overview', link: '/commands'}
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'discord', link: 'https://discord.com/invite/uSU4Xx4C76', ariaLabel: 'Discord Server' }
    ],

  search: {
      provider: 'local'
  },

  editLink: {
      pattern: 'https://github.com/',
      text: 'Edit this page'
  },

  }


})
