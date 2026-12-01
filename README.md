# 12 Week Skill Tracker

A static web app for a 12-week bank exam prep plan: daily checklist, mock scores with a trend chart, and a mistake log. No build step, no dependencies, no third-party requests. Data stays in the user's browser, with JSON export/import for backups. Installable and works offline.

## Run locally
Open `index.html`, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy v1 with GitHub Pages (from a branch)
1. Create a GitHub repository and push this folder to the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. Your site goes live at `https://<username>.github.io/<repo>/` in a minute or two.
5. Tag the release: `git tag v1.0.0 && git push origin v1.0.0`.

All asset paths are relative, so it works under a repository subpath.

## Updating
Edit files, bump the version in `CHANGELOG.md`, the footer in `index.html`, and `CACHE` in `sw.js` so installed copies refresh.

## Roadmap
- v1.1: optional cloud sync and real accounts (for example Firebase or Supabase)
