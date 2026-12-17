# Jerry Wang – Resume Website (React)

Personal resume website built with React and Webpack, deployed via **GitHub Pages (user page)**.

Website: https://pen9rum.github.io/

---

## 🚀 Deployment Guide

### Local Development
```bash
npm install
npm start
```
Open: http://localhost:8080

---

### GitHub Pages Deployment (Current Setup)

> ⚠️ This repository is a **GitHub user page** (`pen9rum.github.io`)  
> GitHub Pages serves files from the **repository root**, not `dist/`.

#### Deployment Steps (Run every time you update content)
```powershell
npm run deploy
```

**Explanation**
- `npm run deploy` runs `scripts/deploy.ps1`
- The script builds production files into `dist/`
- It copies `dist/` contents to the repository root
- It commits the changes and pushes to GitHub
- GitHub Pages automatically rebuilds and deploys the site

Useful options:
```powershell
npm run deploy --message="update reviewer service"
npm run deploy:nopush
npm run deploy:dry

# Direct PowerShell options also work:
powershell -ExecutionPolicy Bypass -File scripts/deploy.ps1 -Message "update resume" -NoPush
```

---

---

## 🔄 Automatic updates & site features

| Feature | Where | How it works |
|---|---|---|
| Publications & citations | `src/data/scholar.json` | `scripts/fetch_scholar.py` scrapes the Google Scholar profile. GitHub Actions (`.github/workflows/auto-update.yml`) runs it **daily**, rebuilds and redeploys only when something changed, and keeps its own schedule from being disabled. Run manually: `npm run update:scholar` (also runs automatically in `npm run deploy`). |
| Topic tags / roles / venue | `src/data/publications.js` + `publicationExtras` in `src/data/resumeData.js` | New Scholar papers appear automatically (grouped by year, marked **New** for 45 days). Topic tags (several per paper, defined in `publicationTopics`, which also drive the filter tabs) and author position are inferred from the title and author list; only accepted papers show a venue, everything else shows arXiv. `publicationExtras` overrides (matched by title prefix). Papers not on Scholar yet go in `manualPublications`. |
| Visit counter (觸擊率) | `src/utils/engagement.js` | Free [Abacus](https://abacus.jasoncameron.dev) counter: page views, unique visitors, booking-button click rate. Not counted on localhost. |
| Collaboration booking | `booking` in `src/data/resumeData.js` | Paste your Google Calendar appointment-schedule link into `booking.url`. If empty, the button opens a pre-filled Google Calendar event inviting you. |

## 📁 Project Structure (Key Files)
```
pen9rum.github.io/
├── src/                  # React source code
├── dist/                 # Webpack build output
├── bundle.js             # ⚠️ File actually served by GitHub Pages
├── index.html            # Entry point for Pages
├── webpack.config.js
└── package.json
```

---

## ✏️ Updating Resume Content
Edit the following file:
```text
src/data/resumeData.js
```

After editing, **always rebuild and deploy**.

---

## 🛠 Tech Stack
- React 18
- Webpack 5
- Bootstrap 5
- GitHub Pages

---

## 📄 License
MIT
