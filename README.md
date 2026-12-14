# Modal Studio

Design system and landing page for **Modal Studio**, a Melbourne marketing and digital studio for small business. It's the sister studio to Irithal.

- [BRIEF.md](BRIEF.md): the design brief, start here
- [DESIGN.md](DESIGN.md): the full design system (tokens and rules)
- [PRODUCT.md](PRODUCT.md): audience, services, constraints
- [design-system/](design-system/): `tokens.css`, `components.css`, `palettes.css` (Full Yellow) and a live specimen (`index.html`)
- [landing/](landing/): the landing page (Yellow on White)

## Live site

https://modal-studio.pages.dev (Cloudflare Pages, project `modal-studio`). Design system specimen: https://modal-studio.pages.dev/design-system/

Deploy: `sh build.sh` then `npx wrangler pages deploy dist --project-name modal-studio --branch main`.

## Private previews (Claude artifacts)

- Landing page: https://claude.ai/artifact/A5on3Va5NyoU3FnLjxpNdm
- Design system specimen: https://claude.ai/artifact/HMkKNPShhqjXWmxZYzHWEp

## Run it locally

Any static server from the repo root, for example:

```
python -m http.server 8000
```

Then open http://localhost:8000/landing/ and http://localhost:8000/design-system/.

The health-check form is not connected to a backend yet (see `landing/landing.js`).
