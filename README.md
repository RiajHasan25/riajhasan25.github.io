
# Riaj Hasan Pranto — Portfolio

A high-performance, static-first personal portfolio built with **Astro**, **React**, and **Tailwind CSS v4**. Designed with a responsive sidebar layout, dark/light theme support, and centralized content management.

**Live Demo:** [riajhasan25.github.io/riaj-hasan-portfolio](https://riajhasan25.github.io/riaj-hasan-portfolio/)

---

## Tech Stack

- **Framework:** Astro (Static Site Generation)
- **Interactive UI:** React (Selective Hydration via Islands Architecture)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **CI/CD & Hosting:** GitHub Actions & GitHub Pages

---

## Architecture & Project Structure

The project separates static content rendering from interactive client-side controls to maintain minimal JavaScript overhead:

```text
riaj-hasan-portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── files/                     # Resume PDF storage
│   └── images/                    # Profile assets
├── src/
│   ├── components/
│   │   ├── PortfolioSidebar.jsx   # Interactive navigation & theme toggle (client:load)
│   │   ├── ProjectCard.astro      # Static project showcase card
│   │   └── SectionHeading.astro   # Section header component
│   ├── data/
│   │   └── portfolio.js           # Centralized portfolio content & links
│   ├── layouts/
│   │   └── BaseLayout.astro       # Document shell & SEO metadata
│   ├── pages/
│   │   └── index.astro            # Main portfolio view
│   └── styles/
│       └── global.css             # Tailwind v4 configuration & custom styles
└── astro.config.mjs               # Dynamic base-path & build configuration

```

---

## Getting Started

### Prerequisites

- **Node.js** `22.23.4` or higher
- **npm**

### Local Development

```bash
# Install dependencies
npm install

# Start development server at http://localhost:4321
npm run dev

# Build and preview production bundle locally
npm run build
npm run preview

```

---

## Content Configuration

All portfolio data is managed from a single source without modifying page markup:

1. **Profile & Sections (`src/data/portfolio.js`):** Update personal details, social links, experience, skills, education, and project URLs. Optional sections (publications, honors, references) automatically render once entries are added to their respective arrays.
2. **Profile Photo:** Place your image inside `public/images/` and update the `photo` path in `src/data/portfolio.js`.
3. **Resume:** Place your PDF at `public/files/resume.pdf` and set `resumeFile: 'files/resume.pdf'` in `src/data/portfolio.js` to enable the download link.

---

## Deployment

Pushing to the `main` branch triggers `.github/workflows/deploy.yml` to build and deploy the site automatically.

1. Push the codebase to `RiajHasan25/riaj-hasan-portfolio`.
2. Navigate to **Settings → Pages** in the GitHub repository.
3. Set **Build and deployment → Source** to **GitHub Actions**.

> **Path Configuration:** `astro.config.mjs` automatically sets the base path to `/riaj-hasan-portfolio` during GitHub Actions builds and `/` locally. If deploying to a custom domain or root user repository (`RiajHasan25.github.io`), update `repositoryName` in `astro.config.mjs` accordingly.
