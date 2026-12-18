import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }]
  ],
  title: "LyricPatch 文档",
  description: "LyricPatch 使用说明、JSON 格式、配置项参考与动画高亮",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '使用说明', link: '/lyricpatch' },
      { text: 'JSON 格式', link: '/json' },
      { text: '配置项', link: '/config' },
      { text: '动画与高亮', link: '/animations' },
      { text: '主站', link: 'https://kusilk.de5.net/', target: '_self' }
    ],

    sidebar: [
      {
        text: '文档',
        items: [
          { text: '使用说明', link: '/lyricpatch' },
          { text: 'JSON 格式', link: '/json' },
          { text: '配置项参考', link: '/config' },
          { text: '动画与高亮', link: '/animations' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ],

    footer: {
      message: 'LyricPatch · 使用说明、配置参考与动画文档',
      copyright: 'LSPosed 模块 · DerpFest v17'
    }
  }
})
