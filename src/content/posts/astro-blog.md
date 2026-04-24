---
title: "为什么我选择 Astro 搭建博客"
date: 2026-04-15
tags: ["Astro", "前端", "建站"]
excerpt: "对比了多个静态站点生成器后，我选择 Astro 来搭建博客。这篇文章分享我的选择理由。"
---

## 静态站点生成器的选择

在决定搭建博客时，我调研了几个主流方案：

| 框架 | 语言 | 优点 | 缺点 |
|------|------|------|------|
| Next.js | React | 生态强大 | 个人博客太重 |
| Hugo | Go | 构建极快 | 模板语法不直观 |
| Hexo | Node.js | 中文社区好 | 主题风格老旧 |
| **Astro** | **多框架** | **岛屿架构，零 JS** | **生态还在成长** |

## Astro 的核心优势

### 1. 零 JavaScript 默认

Astro 默认不向客户端发送任何 JavaScript。页面在构建时渲染为纯 HTML，加载速度非常快。

### 2. 岛屿架构

当你需要交互时，可以通过"岛屿"按需加载组件：

```astro
<InteractiveCounter client:load />
```

只有这个组件会加载 JS，其余部分仍然是纯 HTML。

### 3. 内容集合

Astro 的内容集合功能非常适合博客：

```typescript
const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});
```

Zod schema 在构建时校验每一篇文章的 frontmatter，不用担心格式错误。

### 4. Markdown 支持

原生支持 Markdown，支持代码高亮、自动目录生成等功能，写作体验很好。

## 总结

如果你想要一个快速、轻量、写作体验好的博客框架，Astro 是一个很好的选择。它足够简单，也足够灵活。
