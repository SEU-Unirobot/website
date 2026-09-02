# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

东南大学 RoboCup 校队官网（SEU-Unirobot）。VitePress 静态站点 + Cloudflare Pages 自动构建部署，面向招新、校赛与合作的对外展示网站。

## Repository Status (2026-09-02)

- 2026-08-26 上线：Phase 0-5 完成，生产地址 https://website-9hs.pages.dev
- **公开仓库**，remote = git@github.com:SEU-Unirobot/website.git（GitHub org：SEU-Unirobot）
- 未绑定自定义域名（规划 Phase 6，可选，pages.dev 可长期使用）
- 2026-09-02：队史资料调研沉淀完成（Docs/ 本地文档，不入库）：2003 建队 → 仿真/救援 2008-2011 世界冠军 → Kidsize 2012 起步、2016/2017 世界杯八强、2019 RCAP 亚军 → 刘川 2020 平台服役至今
- **下一阶段**：① 团队页"发展历程"板块实施（五阶段史 + 简洁/精美双显示模式，设计文档 `Docs/2026-09-02_团队页历史板块设计.md`）② 其余占位页填真内容

## Directory Structure

```
docs/                      网站内容（Markdown 源文件，构建进站点）
  index.md                 首页 hero + 队伍简介
  .vitepress/config.mts    站点配置与导航（nav）
  competition/  team/      校赛说明 / 团队介绍
  blog/  sponsor.md        博客 / 合作页
  public/files/            可下载资料（PDF 等）
Docs/                      开发日志与规划文档（大写目录，.gitignore 排除，不入公开仓库）
node_modules/              依赖（不入库）
```

## Build Commands

```bash
npm run docs:dev       # 本地预览 http://localhost:5173
npm run docs:build     # 构建到 docs/.vitepress/dist
npm run docs:preview   # 预览构建产物
```

## Deploy (Cloudflare Pages)

- **Build command**: `npm run docs:build`；**Build output directory**: `docs/.vitepress/dist`；环境变量 `NODE_VERSION=24`
- ⚠ **不要用 Cloudflare 的 VitePress preset**（`npx vitepress build`）：它在仓库根运行，加载不到 `docs/.vitepress/config.mts`（配置失效），页面全生成到 `docs/` 子路径 → 根域 404。必须显式 `vitepress build docs`
- 维护流程：改 `docs/` 下 md → `git push` → 1-3 分钟自动构建上线。队员只需改 Markdown

## Git Conventions

- 每次 git commit **不要**添加 `Co-Authored-By` 尾注
- 公开仓库：网站内容改动可随时推送；本地 commit 可以攒批再推
- **忽略提交（.gitignore 已配置，勿手动添加）**：
  - `node_modules/` 依赖
  - `docs/.vitepress/dist/` 构建产物
  - `docs/.vitepress/cache/` 缓存
  - `Docs/` 开发日志与规划文档（只留本地，不入公开仓库）

## 关键信息

- 规划与执行记录：`Docs/校队官网搭建指南.md`（8 阶段清单 + 本地修订）
- 对话日志：`Docs/2026-08-26_校队官网搭建上线.md`
- GitHub org：SEU-Unirobot；Cloudflare 项目名 `website`（域名自动加后缀 `website-9hs`）
- Node 24 / VitePress 1.6.4 / zh-CN

## 常见坑

- **脚手架**：npm 上的 `create-vitepress` 是第三方同名包（非 vuejs 官方），初始化一律手动写 package.json，不要用 `npm create vitepress`
- **新页面**：在 `docs/` 下建 md + front matter（title/date/tags），导航项在 `config.mts` 的 `nav` 数组配置
- **资料下载**：文件放 `docs/public/files/`，用 `/files/xxx.pdf` 引用
