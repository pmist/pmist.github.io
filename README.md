# Parth Mistry — Engineering Portfolio

Personal portfolio for **Parth Mistry**, Senior Software Engineer / Enterprise Architect focused on AI & Agentic Engineering.

Live: https://pmist.github.io/

## What's here

- `index.html` — single-page portfolio (hero, capabilities, featured projects, AI & Agentic Engineering, experience, skills, writing, education, contact)
- `styles.css` — design system with light/dark themes, responsive layout, print styles
- `script.js` — theme toggle, mobile nav, scroll progress/active nav, reveal animations, interactive AI pillar tabs, copy-email
- `Parth-Mistry-Resume.pdf` — downloadable resume (generated from `resume.html`)
- `resume.html` — print-source for the PDF resume
- `resume.md` — markdown resume
- `og-image.png` — Open Graph share image
- `sitemap.xml`, `robots.txt` — SEO basics
- JSON-LD Person structured data and canonical/Open Graph/Twitter meta in `index.html`

## Regenerate PDF resume

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="Parth-Mistry-Resume.pdf" --virtual-time-budget=7000 "file:///<path>/resume.html"
```
