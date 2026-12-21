# Modal Studio

Design system and landing page for **Modal Studio**, a Melbourne marketing and digital studio for small business. It's the sister studio to Irithal.

- [BRIEF.md](BRIEF.md): the design brief, start here
- [DESIGN.md](DESIGN.md): the full design system (tokens and rules)
- [PRODUCT.md](PRODUCT.md): audience, services, constraints
- [design-system/](design-system/): `tokens.css`, `components.css`, `palettes.css` (Full Yellow) and a live specimen (`index.html`)
- [brand/](brand/): logo files (SVG, PNG, favicons, social images). Rebuild with `node brand/build-logos.mjs`
- [landing/](landing/): the landing page and `confirmation.html`, served at `/confirmation` after the form is sent. The hero artwork layers in `landing/img/hero/` are built by `python landing/art/build-hero.py`.

## Blue redesign (December 2026)

The landing and confirmation pages now use the blue, white and near-black logo. Everything they need is in `landing/`: `landing.css` (colours and type at the top of the file) and `landing/img/` (logo, icons, share image and artwork).

BRIEF.md, DESIGN.md, `design-system/` and `brand/` still describe the yellow version and have not been changed. Follow `landing/landing.css` for the landing pages until those are updated.

## Live site

https://modalstudio.com.au (Cloudflare Worker `modal-studio`, built from this repo). Design system specimen: https://modalstudio.com.au/design-system/

Deploy: push to `main`. Cloudflare Workers Builds runs `sh build.sh` then `npx wrangler deploy` (see `wrangler.jsonc`).

## Private previews (Claude artifacts)

- Landing page: https://claude.ai/artifact/A5on3Va5NyoU3FnLjxpNdm
- Design system specimen: https://claude.ai/artifact/HMkKNPShhqjXWmxZYzHWEp

## Run it locally

Any static server from the repo root, for example:

```
python -m http.server 8000
```

Then open http://localhost:8000/landing/ and http://localhost:8000/design-system/.

The health-check form emails modalstudioau@gmail.com through FormSubmit, then sends people to `/confirmation` (see `landing/landing.js`).
