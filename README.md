# weilexia.github.io

基于 Jekyll + GitHub Pages 的中英双语个人主页与博客，**默认语言为英文**，中文位于 `/zh/`。无需构建服务器，推送源码到 GitHub 后由 Pages 自动构建发布。

> 本文件已在 `_config.yml` 的 `exclude` 中，不会被发布到线上。

## 目录结构

```text
weilexia.github.io/
├── _config.yml                # 站点配置：标题、url/baseurl、插件、默认 permalink
├── Gemfile                    # 依赖声明（github-pages）
├── index.html                 # 英文首页（根路径，默认语言）
├── blog/
│   └── index.html             # 英文文章列表
├── zh/                        # 中文站点
│   ├── index.html             # 中文首页
│   └── blog/
│       └── index.html         # 中文文章列表
├── 404.html                   # 404 页面（英文）
├── _data/                     # 双语文案，改内容只动这里
│   ├── en.yml                 # 英文：导航、首页各板块、页脚、UI 文案
│   └── zh.yml                 # 中文：字段结构与 en.yml 保持一致
├── _includes/                 # 可复用片段
│   ├── head.html              # <head>：标题、hreflang、SEO、主题初始化脚本
│   ├── header.html            # 顶部导航 + 语言切换 + 主题切换
│   ├── footer.html            # 页脚
│   └── post-list.html         # 文章列表（按 page.lang 过滤，可传 limit）
├── _layouts/                  # 布局，由内向外渲染
│   ├── default.html           # 最外层：按 page.lang 取 _data，套 head/header/footer
│   ├── home.html              # 首页：hero / 关于 / 经历 / 技能 / 项目 / 文章 / 联系
│   └── post.html              # 文章页：面包屑、标题、日期、正文、返回列表
├── _posts/                    # 文章（Markdown，文件名需带日期）
│   ├── 2026-01-10-hello-world.md                 # 中文
│   ├── 2026-01-10-hello-world-en.md              # 英文
│   ├── 2026-02-18-why-jekyll-github-pages.md     # 中文
│   └── 2026-02-18-why-jekyll-github-pages-en.md  # 英文
└── assets/
    ├── css/style.css          # 全站样式（含深浅色主题）
    ├── js/main.js             # 主题切换、移动端导航
    └── images/
        ├── avatar.svg         # 头像
        └── favicon.svg        # 站点图标
```

`_` 开头的目录（`_data` / `_includes` / `_layouts` / `_posts`）是 Jekyll 的约定目录，不会原样输出到站点。

## URL 对照

| 内容 | 英文（默认） | 中文 |
| --- | --- | --- |
| 首页 | `/` | `/zh/` |
| 文章列表 | `/blog/` | `/zh/blog/` |
| 文章 | `/posts/<slug>/` | `/zh/posts/<slug>/` |

每个页面都在 front matter 里用两个字段参与双语互链：

- `lang`：决定读取 `_data/en.yml` 还是 `_data/zh.yml`，也用于文章列表过滤；
- `alt_url`：另一种语言对应页面的路径，驱动右上角语言切换按钮与 `hreflang`；文章页用 `permalink` 指定自己的固定地址。

## 常用操作

### 本地预览（需先安装 Ruby）

```bash
bundle install
bundle exec jekyll serve
```

访问 `http://127.0.0.1:4000/` 查看英文版，`http://127.0.0.1:4000/zh/` 查看中文版。

### 新增文章

在 `_posts/` 下新建 `YYYY-MM-DD-slug.md`（英文版可加 `-en` 后缀），front matter 示例：

```yaml
---
title: 文章标题
lang: zh                       # zh 或 en
categories: [技术]
tags: [Jekyll]
description: 一句话摘要
permalink: /zh/posts/slug/     # 中文文章必须显式指定，英文文章可省略
alt_url: /posts/slug/          # 另一语言版本的路径
---
```

### 修改文案与个人信息

只改 `_data/en.yml` 与 `_data/zh.yml`，两个文件的字段结构需保持一致，HTML 模板不用动。站点级标题、描述、部署地址在 `_config.yml`。

## 注意事项

1. **front matter 的值含 `: `（冒号 + 空格）时必须加引号**，否则 YAML 解析失败，Jekyll 会静默跳过该文件，页面访问 404 且构建日志没有 error。例：`description: "All posts: technical notes"`。
2. **中文文章必须显式写 `permalink`**，因为 `_config.yml` 的默认 `permalink: /posts/:title/` 无法区分语言，中英同名文章会撞 URL。
3. **中文旧链接已变更**：原 `/blog/`、`/posts/<slug>/` 现在是英文页面，中文版只在 `/zh/...` 下。
4. **仓库名必须是 `weilexia.github.io`**（用户站点）才能发布在根路径；若改回项目站点，`_config.yml` 的 `baseurl` 需填 `/仓库名`。
