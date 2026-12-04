# Axiom Digital Solutions website
Live: https://axiomdigitalsol.com/ (custom domain via `CNAME`, DNS at Cloudflare; GitHub Pages from `main`, root). Pages: index, start (intake form -> FormSubmit -> business Gmail), thanks, terms, privacy; shared `assets/axiom.css` + `assets/axiom.js`.

Source of truth is the template in `joshmagalhaes/agency-ops`: `agency-site/*.html` + `agency-site/assets/` + `setup/agency.json`, built with `python3 scripts/fill_placeholders.py` into `agency-site/dist/`, then `dist/*` copied here (keep `CNAME`, `.nojekyll`, this file). Edit the template, rebuild, copy, push to `main` (pushing deploys).

Rules: no testimonials, client logos, counts or named clients unless the client gave written permission. QA at 1440px, iPhone 13 and 320px (zero console errors, no sideways scroll) before pushing.
