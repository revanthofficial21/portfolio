# Portfolio — Morla Revanth Kumar

Personal portfolio for a software engineer working across backend, full-stack and product
engineering. Hand-written HTML, CSS and vanilla JavaScript — no framework, no build step, no
dependencies.

Photo-led dark blue design: hero with portrait and stat strip, project cards with real product
screenshots, a timeline with a certifications panel, and a validated contact form.

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero with portrait, stat strip, three featured projects, closing CTA |
| `about.html` | Introduction, at-a-glance cards, education timeline, all five certifications |
| `skills.html` | Six skill groups with usage evidence, capabilities, laptop illustration |
| `projects.html` | Six project cards, then a full case study for each |
| `experience.html` | Timeline from REVANTH ONE back to SSC, certifications panel, stats |
| `contact.html` | Contact rows, social links, validated message form |
| `404.html` | Not-found page with links back into the site |

## Projects

- **shaRPoint** — AI student collaboration and academic platform. React, TypeScript, Supabase, PostgreSQL. 119 tests, RLS 14/14. [Live](https://sharpoint.vercel.app)
- **REVANTH ONE** — local-first AI assistant: streaming chat, memory with consent, voice, dashboard. React, Node.js, Ollama, Docker. 95 tests, CI.
- **ProxiSpeak** — spatial voice office with distance-based audio. React, WebRTC, Web Audio API, Socket.IO, MongoDB.
- **Deterministic Cross-Browser E2E Test Automation** — capstone; flakiness 50% → 12.5% → 0% across three controlled conditions, measured on Chromium at reduced scale. Node, Playwright, Selenium, AWS, Terraform.
- **NexusFlow** — visual IoT telemetry and rule engine. React Flow, RxJS, MongoDB time-series.
- **Home Tutor Finder** — Spring Boot and MySQL REST backend.

## Stack

Java · Spring Boot · React · TypeScript · Node.js · Express · MySQL · MongoDB · Supabase · WebRTC · Playwright · Docker

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

```
index.html  about.html  skills.html  projects.html  experience.html  contact.html  404.html
assets/css/style.css     one stylesheet, CSS custom properties, responsive
assets/js/main.js        nav, scroll reveals, contact-form validation
assets/img/              profile photo and project screenshots
assets/revanth-resume.pdf
build.txt                build stamp, also exposed as <meta name="build">
vercel.json              caching and security headers
DEPLOY.md                deployment and verification steps
```

## Notes

- Build stamp: `build.txt` and `<meta name="build">` carry the time the site was generated, so a
  stale deployment is visible immediately.
- Layout checked at 320, 360, 390, 768, 1024 and 1440 px with no horizontal overflow.
- Pages render fully with JavaScript disabled.
- `404.html` is picked up automatically by Vercel and GitHub Pages.
- Asset caching is one hour with revalidation, because filenames are stable and the screenshots
  change — `immutable` would pin old images in browsers for a year.

See [DEPLOY.md](DEPLOY.md) for deploying and verifying.
