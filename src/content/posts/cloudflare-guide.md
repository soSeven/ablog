---
title: "使用 Cloudflare Workers 构建无服务器 API"
date: 2026-04-20
tags: ["Cloudflare", "Serverless", "教程"]
excerpt: "从零开始搭建一个基于 Cloudflare Workers 的 API 服务，结合 D1 数据库实现数据持久化。"
---

## 前言

Cloudflare Workers 是一个运行在 Cloudflare 边缘网络上的无服务器计算平台。它让你能够在全球 300+ 个数据中心运行代码，每天提供 10 万次免费请求。

## 创建项目

首先安装 Wrangler CLI：

```bash
npm install -g wrangler
wrangler login
```

使用 Hono 框架创建项目：

```bash
npm create hono@latest my-api
```

## 核心 API 示例

```typescript
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.json({ message: 'Hello World' }))

app.get('/api/users', async (c) => {
  const db = c.env.DB
  const results = await db.prepare('SELECT * FROM users').all()
  return c.json(results)
})

export default app
```

## 配置 D1 数据库

在 `wrangler.toml` 中添加数据库绑定：

```toml
[[d1_databases]]
binding = "DB"
database_name = "my-app-db"
database_id = "your-database-id"
```

## 部署

```bash
wrangler deploy
```

部署完成后，你的 API 会自动获得一个 `*.workers.dev` 域名。

## 总结

Cloudflare Workers 的优势在于：

- **全球部署**：代码运行在离用户最近的节点
- **免费额度充足**：10 万请求/天对个人项目完全够用
- **零冷启动**：基于 V8 隔离，启动时间在毫秒级
- **生态完善**：KV、D1、R2 等存储服务一应俱全
