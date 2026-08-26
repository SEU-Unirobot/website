import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'SEU-Unirobot',
  description: '东南大学机器人校队',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '校赛', link: '/competition/' },
      { text: '团队', link: '/team/' },
      { text: '博客', link: '/blog/' },
      { text: '合作', link: '/sponsor' },
    ],
  },
})
