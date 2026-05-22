<div align="center">

# 🌌 Astro Cinematic Scroll Story

**An immersive, high-performance static storytelling experience showcasing architectural mastery.**

[![Astro](https://img.shields.io/badge/Astro-6.1.2-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sitemap](https://img.shields.io/badge/SEO-Sitemap_Ready-67E8F9?style=for-the-badge)](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
[![Netlify](https://img.shields.io/badge/Netlify-Deploy-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

*Designed for the senior developer, this project features zero layout shifts, intricate scroll-bound animations, and a DRY, semantic architecture that outputs 100% pure static performance. Welcome to the future of the cinematic web.*

</div>

---

## ✨ Highlights

- **Cinematic Reveal Engine:** A custom, ultra-performant Vanilla JS `IntersectionObserver` class for jank-free, staggered scroll animations.
- **Advanced Tailwind v4:** Leverages `@theme` variables, complex custom gradients, `backdrop-blur`, and dynamic utility composition.
- **DRY Data Architecture:** Entire storytelling sections dynamically map over typed frontmatter (`src/data/story.ts`).
- **SEO & Performance First:** Auto-generated `sitemaps`, dynamic `robots.txt`, rich OpenGraph injection, and purely static HTML output.

---

## 🧭 Pages

- `/` - Main landing page
- `/robots.txt` - Crawler rules generated dynamically
- `/sitemap-index.xml` - Auto-generated sitemap

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Astro 5 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| SEO | `@astrojs/sitemap`, canonical metadata, robots.txt |
| Hosting | Static deployment ready (Netlify optimized) |

---

## 🚀 Local Development

### 📦 Install

```bash
npm install
```

### ▶️ Run dev server

```bash
npm run dev
```

### 🏗️ Build

```bash
npm run build
```

---

## 📁 Project Structure

```text
astro-cinematic-scroll-story/
├── public/
│   ├── favicon.svg
│   └── og.svg
├── src/
│   ├── data/
│   │   └── story.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts
│   └── styles/
│       └── global.css
├── .gitignore
├── astro.config.mjs
├── LICENSE
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🌐 Deployment

### 🌐 Netlify (Recommended)

1. Push your code to GitHub
2. Connect repository to Netlify
3. Build settings are auto-configured via `netlify.toml`
4. Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

---

## 📄 License

MIT License. See `LICENSE`.
