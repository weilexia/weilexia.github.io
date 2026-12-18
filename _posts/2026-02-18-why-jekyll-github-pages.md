---
title: 为什么用 Jekyll + GitHub Pages
lang: zh
categories: [技术]
tags: [Jekyll, GitHub Pages, 静态博客]
description: 记录一下这个站点的技术选型：为什么是静态站点，为什么是 Jekyll，以及部署到 GitHub Pages 的流程。
permalink: /zh/posts/why-jekyll-github-pages/
alt_url: /posts/why-jekyll-github-pages/
---

这个站点是用 Jekyll 生成的静态页面，源码放在 GitHub 上，由 GitHub Pages 直接构建和托管。下面是当时的几个考虑。

## 为什么是静态站点

个人站点无非是展示介绍和发布文章，动态能力基本用不上。静态站点的好处很直接：

- 没有服务器要维护，也不用担心被扫描、被刷流量。
- 纯 HTML 加载快，搜索引擎也友好。
- 内容用 Git 管理，改错了随时回滚。

## 为什么是 Jekyll

Jekyll 是 GitHub Pages 原生支持的生成器，不需要额外配置构建流程：

```bash
# 本地预览（需要先安装 Ruby）
bundle install
bundle exec jekyll serve
```

把源码推送到仓库，GitHub 就会自动完成构建和发布。相比之下，Hexo、VitePress 这类工具当然更现代，但需要自己准备构建产物或配置 Actions，对一个以内容为主的个人站点来说，这部分复杂度没有必要。

## 中英文是怎么做的

没有引入多语言插件，而是把所有文案抽到两个数据文件里：

```yaml
# _data/zh.yml
hero:
  name: "Weile Xia"
  role: "后端工程师 · 独立开发者"

# _data/en.yml
hero:
  name: "Weile Xia"
  role: "Backend Engineer · Indie Maker"
```

页面模板根据当前页面的语言去读对应的数据文件。这样改个人信息时只需要动 `_data` 目录下的两个文件，不用碰任何 HTML。

文章则通过 front matter 里的 `lang` 字段区分，列表页只展示当前语言的文章。

## 小结

选型没有标准答案，适合自己的就是好的。对我来说，「写完 Markdown 推一下就上线」这件事本身就足够有吸引力了。
