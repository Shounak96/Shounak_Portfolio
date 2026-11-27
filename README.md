# Shounak Powar — Engineering Portfolio

A Next.js portfolio with 13 statically generated case studies.

## Run locally

Requires Node.js 24 for the preview checks.

```powershell
npm ci
npm run dev
```

To build and preview the static export:

```powershell
npm run build
npm run preview
```

Open http://127.0.0.1:3000. The production export is written to `out/`.

Project content lives in `content/projects.ts`. The résumé is served from `public/resume.pdf`.
