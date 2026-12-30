# Sankar Sundaram — Data Engineering Knowledge Base

Personal site, Data Engineering Knowledge Base, and Field Notes blog built with [Docusaurus](https://docusaurus.io/) and deployed to [https://msankar17.github.io](https://msankar17.github.io).

## Installation

```bash
npm install
```

## Local Development

```bash
npm start
```

Starts a local development server at `http://localhost:3000/` with live reload.

## Build

```bash
npm run build
```

Generates static production files into the `build/` directory. You can preview the production build locally with:

```bash
npm run serve
```

## Deployment

Pushing to `main` automatically builds and deploys the site to GitHub Pages via `.github/workflows/deploy.yml`. Make sure **Settings → Pages → Source** is set to **GitHub Actions** in the `msankar17.github.io` repository.
