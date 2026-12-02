# Portfolio — Morla Revanth Kumar

Personal portfolio for a software engineer working across backend, full-stack and product engineering.
Hand-written HTML, CSS and vanilla JavaScript — no framework, no build step, no dependencies.

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero, stat strip, toolkit, featured work, process, testimonials, CTA |
| `about.html` | Story, at-a-glance panel, education timeline, certifications |
| `skills.html` | Grouped stack, capabilities, full toolkit |
| `projects.html` | Five case studies + smaller projects strip |
| `experience.html` | Timeline of projects, education and credentials |
| `contact.html` | Email, phone, LinkedIn, GitHub, résumé download |
| `404.html` | Not-found page with links back into the site |

## Featured projects

- **shaRPoint** — AI student collaboration platform. React, TypeScript, Supabase. [Live](https://sharpoint.vercel.app)
- **ProxiSpeak** — spatial voice office. React, WebRTC, Web Audio API, Socket.IO, MongoDB.
- **Deterministic Cross-Browser E2E Test Automation** — flakiness 50% → 0% under three controlled conditions. Node, Playwright, Selenium, AWS, Terraform.
- **NexusFlow** — visual IoT telemetry and rule engine. React Flow, RxJS, MongoDB time-series.
- **Home Tutor Finder** — Spring Boot and MySQL REST backend.

## Stack

Java · Spring Boot · React · TypeScript · Node.js · Express · MySQL · MongoDB · Supabase · Firebase · WebRTC · Playwright

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

```
.
├── index.html
├── about.html
├── skills.html
├── projects.html
├── experience.html
├── contact.html
└── assets
    ├── css/style.css
    ├── js/main.js
    ├── img/            # project screenshots
    └── revanth-resume.pdf
```

## Notes

- Testimonial cards on the home page are placeholders awaiting real quotes.
- Layout checked at 320, 390, 768 and 1440 px with no horizontal overflow; mobile menu closes on link click and on Escape.
- Pages render fully with JavaScript disabled — reveals and the mobile nav degrade gracefully.
- `404.html` gives unknown addresses the site's own page instead of the GitHub default.
- Deploy: static site, serve the repository root. Works on GitHub Pages, Netlify or Vercel unchanged.

## Contact

- Email: revanthofficial21@gmail.com
- LinkedIn: [revanth-kumar-679b89340](https://linkedin.com/in/revanth-kumar-679b89340)
- GitHub: [@revanthofficial21](https://github.com/revanthofficial21)
