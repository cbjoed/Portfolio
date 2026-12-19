# Casper Emil Bjødstrup | Portfolio

Static, multi-page portfolio for GitHub Pages. The overview is served from `/`; detail pages use direct `.html` paths, so they work without a client-side router or server rewrite rules.

## GitHub Pages deployment

In **Settings → Pages**, choose **Deploy from a branch**, select `main`, and publish the `/docs` folder. The site is served at `https://cbjoed.com/`.

## Pages

- `docs/index.html` — viewport-locked desktop overview with a mobile stacking layout
- `docs/experience.html` — role and education timeline
- `docs/projects.html` — selected projects and live prototypes
- `docs/architecture.html` — API platform, C4, and RAG notes
- `docs/contact.html` — direct contact links
- `docs/projects/speedtrap.html` — SpeedTrap project detail

## Brand palette

The palette in `docs/styles.css` is Nobia-inspired, not a verified corporate color specification. Replace the `--color-*` values in the `:root` block with approved Nobia brand hex codes when available.

## Profile details to confirm

- Add a verified LinkedIn profile URL to `docs/contact.html` when available; the page contains a source comment marking this spot.
- The Fitness prototype is linked at `https://fitness.cbjoed.com/` as supplied; confirm it is the intended public URL before launch.