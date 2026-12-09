# Thamizamudhan K — Professional Portfolio

Static **Next.js 15 App Router** portfolio website showcasing enterprise Data Engineering at **Tata Consultancy Services (Qantas Airways)**, four verified industry certifications (**Snowflake SnowPro Core**, **Databricks Data Engineer Associate**, **Databricks Generative AI Engineer Associate**, and **Microsoft Certified: GitHub Copilot**), incoming faculty appointment as **Assistant Professor** at **Dayananda Sagar University (joining 4 January 2027)**, and **PhD research in Generative AI** at **Shiv Nadar University Chennai**.

Live URL: [https://tk1573-sys.github.io/thamizamudhan-portfolio/](https://tk1573-sys.github.io/thamizamudhan-portfolio/)

---

## Architecture & Tech Stack

- **Framework:** Next.js 15 (`output: 'export'`, static HTML export to `out/`)
- **UI & Motion:** React 19, TypeScript (strict), Tailwind CSS v3, Framer Motion, Lucide React
- **Fonts:** `Playfair Display`, `Inter`, and `JetBrains Mono` bundled via `next/font/google`
- **Privacy Safeguard:** Personal phone numbers and private email addresses are intentionally excluded from repository source code, metadata, and the published public resume PDF (`public/assets/Thamizamudhan_K_Resume_Public.pdf`).

## Local Development & Verification

```bash
npm ci
npm run typecheck
npm run dev
```

For production static export (targets `/thamizamudhan-portfolio` GitHub Pages subpath):

```bash
npm run build
```

Generated static files are emitted to `out/`, including `out/index.html`, pre-rendered section routes, all 8 `/projects/[slug]/` case studies, images, badges, and downloadable PDFs.

## GitHub Pages Deployment

1. Merge this release branch into `main`.
2. In the GitHub repository go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Ensure GitHub repository **Default branch** is `main` (under **Settings → General**).
5. On every push to `main` (or manual **Run workflow**), `.github/workflows/deploy.yml` runs `npm ci`, `npm run typecheck`, `npm run build`, and deploys `out/` directly to GitHub Pages.
