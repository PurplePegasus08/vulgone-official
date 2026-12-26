# Vulgone — static frontend

This repository builds a static React website with Vite. It does not require an Express server, database, or server-side API.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to GitHub Pages

The GitHub Actions workflow at `.github/workflows/deploy.yml` builds the site and deploys `dist/` whenever changes are pushed to `main`.

For this repository, the project-site URL is:

`https://purplepegasus08.github.io/vulgone-official/`

If Pages has not been enabled for the repository yet, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then push or merge a commit to `main`, or manually run the **Deploy Vulgone to GitHub Pages** workflow from the Actions tab.

## Frontend-only form behaviour

- The contact form prepares an email in the visitor's email application. The visitor must press Send.
- The responsible-disclosure form prepares an email and a local receipt. The report is not received by Vulgone until the visitor sends the email.
- Threat intelligence is the curated article collection bundled with the website; it is not a live RSS feed.

No secrets or environment variables are required to build and host the static frontend.
