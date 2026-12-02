# Huntsville Marketing Agency website

Static rebuild of hsvmarketingagency.com in plain HTML, CSS and JavaScript. It has no build step.

```
index.html                     Home page
Huntsville-SEO/                Huntsville SEO service page        (/Huntsville-SEO)
facebook-advertising/          Facebook & Instagram ads           (/facebook-advertising)
Google-Advertising/            Google Ads management              (/Google-Advertising)
Huntsville-web-design/         Website design                     (/Huntsville-web-design)
hulu-advertising/              Hulu / streaming TV ads            (/hulu-advertising)
huntsville-graphic-design/     Graphic design                     (/huntsville-graphic-design)
huntsville-AI-marketing/       AI marketing                       (/huntsville-AI-marketing)
about/                         About us                           (/about)
contact-us/                    Contact page with consultation form (/contact-us)
huntsville-marketing-blog/     Blog index                         (/huntsville-marketing-blog)
post/<slug>/                   Blog articles                      (/post/<slug>)
assets/css/styles.css          Styles (colors and fonts are set in :root)
assets/js/main.js              Mobile menu, services dropdown, FAQ accordion, scroll reveals
assets/img/                    Logos, service images and blog thumbnails (WebP)
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Notes

- The consultation form embeds the live Jotform (`253505957270057`) used on the current site.
- Every page lives in a folder matching the live site's URL, and all internal links are relative, so the site also works when opened from a subfolder.
- The header, footer and mobile call bar are repeated on every page. When you change the menu, update it on every `index.html`.
