import { defineConfig } from 'vitepress'

const overviewItems = [
  { text: 'Products', link: '/products.html' },
  { text: 'API', link: '/api.html' },
  { text: 'Contact', link: '/contact.html' }
]

const learningItems = [
  { text: 'Documentation', link: '/learning/documentation.html' },
  { text: 'Cheatsheets', link: '/learning/cheatsheets.html' },
  { text: 'Blog', link: '/learning/blog.html' }
]

export default defineConfig({
  lang: 'en-CA',
  title: 'PaperBeam',
  description: 'FlexText workflow guidance for teams that ship content at product speed.',
  cleanUrls: false,
  themeConfig: {
    logo: '/logo.png',
    nav: [
      { text: 'Products', link: '/products.html' },
      { text: 'API', link: '/api.html' },
      { text: 'Learning', items: learningItems },
      { text: 'Contact', link: '/contact.html' }
    ],
    sidebar: [
      {
        text: 'Overview',
        items: overviewItems
      },
      {
        text: 'Learning',
        items: learningItems
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/paperbeam/flextext' }
    ]
  }
})
