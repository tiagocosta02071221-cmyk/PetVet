# PetVet Bauru — New Institutional Website

Complete institutional redesign of **PetVet Bauru**, built with semantic HTML5, modular CSS3, and modern JavaScript, ready for static deployment on **Vercel** and use with a custom domain.

## Project structure

```text
petvet-bauru/
├── index.html                  # Complete main page
├── dermatologia.html           # Dedicated Veterinary Dermatology page
├── 404.html                    # Custom error page
├── vercel.json                 # Clean URLs, caching, and security headers configuration
├── manifest.webmanifest        # Basic web app manifest
├── robots.txt                  # Search engine instructions
├── sitemap.xml                 # Sitemap (update the domain after publishing)
└── assets/
    ├── css/styles.css          # Visual system (dark green, sage green, light beige, and white)
    ├── js/site-config.js       # Central editable data file ("To be confirmed")
    ├── js/main.js              # Dynamic hydration, mobile menu, modal, form, and animations
    └── images/                 # Licensed images (Pexels) and SVG favicon
```

## Transparency policy ("To be confirmed")

No unconfirmed information has been invented. All pending fields are centralized in **`assets/js/site-config.js`** and displayed as **To be confirmed**:

- WhatsApp, landline, email, and Instagram
- Full address, postal code (CEP), and Google Maps map
- Service hours and on-call/emergency availability
- Clinic history, founding date, and CRMV registration
- Veterinary team (names, qualifications, and CRMV-SP registration)
- Additional services beyond the veterinary dermatology highlight
- Real customer reviews (no fictional testimonials)

## How to update the clinic's data

Open `assets/js/site-config.js` and fill in the confirmed values:

1. **WhatsApp:** in `contact.whatsappNumber`, enter digits only including the country code (e.g., `"5514999999999"`). In `contact.whatsappDisplay`, enter the formatted text (e.g., `"(14) 99999-9999"`).
2. **Phone / Email / Instagram:** fill in `phoneHref`, `phoneDisplay`, `email`, `emailDisplay`, `instagramUrl`, and `instagramDisplay`. Clickable links appear automatically.
3. **Address and Google Maps:** update `address.street`, `neighborhood`, `cep`, `mapsEmbedUrl` (the sharing `iframe` URL), and `mapsDirectionsUrl`.
4. **Hours:** edit the items in the `hours` array.
5. **Team:** add real objects to the `team` array (name, role, CRMV, qualifications, and photo).
6. **Services:** change `confirmed: true` and `status: "Confirmed"` (or remove/add items) in `services`.
7. **Reviews:** add only real authorized testimonials in `reviews` and, if desired, `googleReviewsUrl`.

## Publishing on Vercel

The project does not require a build step (`Framework Preset: Other`).

1. Upload this folder to a GitHub, GitLab, or Bitbucket repository (or use the Vercel CLI: `vercel`).
2. In Vercel, import the project keeping the root directory as `petvet-bauru/`.
3. After connecting the custom domain:
   - Update the URL in `robots.txt` and `sitemap.xml`.
   - Update `og:image` and `twitter:image` in `index.html` and `dermatologia.html` to absolute URLs with `https://`.
   - Update `domainPlaceholder` in `assets/js/site-config.js`.

## Image credits

The supporting photographs used in this project were obtained from **Pexels** (Pexels license for commercial/institutional use without mandatory attribution):

- `assets/images/hero-atendimento.jpg` — Pexels Photo 6235233
- `assets/images/dermatologia-destaque.jpg` — Pexels Photo 18708973
- `assets/images/consulta-editorial.jpg` — Pexels Photo 6235020
- `assets/images/consulta-shiba.jpg` — Pexels Photo 39550290
- `assets/images/cuidado-filhote.jpg` — Pexels Photo 28644464

> Recommendation: once the clinic has its own authorized photos of the team and facilities, simply replace the files in `assets/images/` while keeping the same names.
