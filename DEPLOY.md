# Deploying this portfolio

The site is plain HTML, CSS and JavaScript. There is no build step, no framework and no
dependencies. Any static host serves it as-is; `vercel.json` adds caching and security headers.

## Is the deployment current?

Every page carries a build stamp, and the repository root has `build.txt`:

- open `https://<your-site>/build.txt`
- or view source on any page and look for `<meta name="build" content="...">`

If that timestamp is older than the newest commit on `main`, the deployment is stale.

## Vercel — connected to GitHub (the intended setup)

1. Project → **Settings → Git**. It must show `revanthofficial21/portfolio` and branch `main`.
2. **Deployments** tab. The newest entry should be at the top, matching the latest commit on
   `main`. If the newest is days old, auto-deploy is off: check **Settings → Git → Ignored Build
   Step** and the branch setting.
3. To force a fresh build: newest deployment → **⋯ → Redeploy**, and **untick "Use existing build
   cache"**. That checkbox is the usual cause of an old page surviving a new deploy.
4. Hard-refresh the site afterwards (Ctrl+Shift+R) — HTML is cached with `must-revalidate`, so a
   normal refresh can still show the previous copy.

## Vercel — not connected (manual upload)

If the project was created by dragging a folder in, pushing to GitHub changes nothing. Either:

- **Connect it:** Settings → Git → Connect Git Repository → pick `portfolio`, branch `main`. Every
  later push then deploys automatically; or
- **Upload again:** download the repository as a ZIP from GitHub (Code → Download ZIP) and drag it
  onto the Vercel project. Unzip it first so `index.html` is at the root.

## Other hosts

- **Netlify:** drag the unzipped folder onto app.netlify.com/drop.
- **GitHub Pages:** Settings → Pages → source "Deploy from a branch", `main`, `/ (root)`.
  `.nojekyll` is already present.

## Verifying after a deploy

1. `/build.txt` matches the newest commit time.
2. The homepage reads **6 Projects Built · 119 Tests Passing · 5 Certifications** and shows the
   portrait in the hero.
3. **Projects** lists six cards including REVANTH ONE.
