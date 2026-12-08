# readme-art

Generates the hero banners, flow diagrams and README files for AFK and MAS, which still use the older card layout, and the hero banner on the profile page.

one, pilot, bat, add and trade have hand-written READMEs that follow `templates/PRODUCT_README.md` and use screenshots instead of hero and flow art. This tool does not write their READMEs, banners or doc pages.

```bash
npm install
export OPSOR_REPOS=/path/to/checkouts   # the folder that holds opsor/, afk/, mas/, ...
npm run build        # hero.png and flow.png into afk and mas docs/brand/, hero.png into opsor docs/brand/
npm run build -- opsor  # only the profile hero
node readmes.mjs     # README.md for afk and mas
```

A checkout that is not under `OPSOR_REPOS` can be set on its own with `OPSOR_REPO_<NAME>` (for example `OPSOR_REPO_AFK`). Every script checks that each repo it uses is an existing git checkout and stops otherwise, so nothing is written by accident.

- `build.mjs` draws the artwork as SVG and renders it to PNG with resvg, using local system fonts, so the typography is identical everywhere.
- `readmes.mjs` holds one config per project (features, security, FAQ) and the shared layout.
- `content/` has hand-written blocks reused verbatim (AFK's architecture diagram and tables).
- `brand.mjs` writes the product marks and app icons, and copies the marks to the profile's `assets/`.
- `docs.mjs` gives the AFK and MAS guide pages the same header and footer as their READMEs.
- `icon-png.mjs` renders a single SVG to a PNG of a given width.
- `repos.mjs` resolves and checks the checkout folders for all of the above.
