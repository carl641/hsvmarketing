# Huntsville Marketing Agency website

Static rebuild of hsvmarketingagency.com in plain HTML, CSS and JavaScript. It has no build step.

```
index.html            Home page
Huntsville-SEO/       Huntsville SEO service page (served at /Huntsville-SEO)
assets/css/styles.css Styles (colors and fonts are set in :root)
assets/js/main.js     Mobile menu, services dropdown, FAQ accordion, scroll reveals
assets/img/           Logos, service images and blog thumbnails (WebP)
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Notes

- The consultation form embeds the live Jotform (`253505957270057`) used on the current site.
- Service, blog and contact links point to the existing paths (`/Huntsville-SEO`, `/post/...`, `/contact-us`, etc.).
