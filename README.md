# JAMB 2026 CBT Practice Site

A free JAMB UTME mock exam website built for Nigerian students.  
Built by **Wisdom** — with 300 unique JAMB-style past questions across all subjects.

---

## How to Put This on GitHub and Host It Free

### STEP 1 — Upload to GitHub

1. Go to [github.com](https://github.com) and sign up / log in (free).
2. Click the **+** button (top right) → **New repository**.
3. Give it a name like `jamb-2026-cbt`.
4. Set it to **Public**, then click **Create repository**.
5. Download and install [GitHub Desktop](https://desktop.github.com/) (easiest way, no command line).
6. Open GitHub Desktop → **File** → **Add Local Repository**.
7. Point it to the folder you extracted from the zip file.
8. Click **Publish repository** and choose the repo you just created.

---

### STEP 2A — Host Free on Netlify (Recommended)

Netlify is the easiest free hosting — no card required.

1. Go to [netlify.com](https://netlify.com) and sign up with your GitHub account.
2. Click **Add new site** → **Import an existing project**.
3. Choose **GitHub** and select your `jamb-2026-cbt` repo.
4. Netlify will auto-detect the settings. Leave them as:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.
6. In about 1 minute your site will be live at a free `.netlify.app` address!

> Every time you push changes to GitHub, Netlify rebuilds and re-deploys automatically.

---

### STEP 2B — Host Free on Vercel (Alternative)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub.
2. Click **Add New** → **Project** → Import your repo.
3. Leave settings as default and click **Deploy**.
4. Your site goes live at a free `.vercel.app` address instantly.

---

### STEP 2C — Host Free on GitHub Pages

1. Push your code to GitHub (Step 1).
2. In your repo, go to **Settings** → **Pages**.
3. Under **Source**, select **GitHub Actions**.
4. Create a file `.github/workflows/deploy.yml` with:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

5. Push and GitHub will deploy it automatically.

---

## Running Locally (on your own computer)

Make sure you have [Node.js](https://nodejs.org) (v18+) installed, then:

```bash
npm install
npm run dev
```

Open your browser to `http://localhost:5173`.

---

## Features

- 300 unique JAMB past questions (no repeats)
- English (60 questions), plus 40 each for Maths, Physics, Chemistry, Biology, Government, CRS & Economics
- 2-hour countdown timer
- Subject tabs during the exam
- JAMB-style scaled scoring (out of 400)
- Dark mode
- Floating WhatsApp button
- Built-in calculator
- Google AdSense ready
