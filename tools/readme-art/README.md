# readme-art

Generates the hero banners, flow diagrams and README files that still use the old card layout (AFK and MAS), and the hero banner on the profile page.

one, pilot, bat, add and trade have hand-written READMEs that follow `templates/PRODUCT_README.md` (screenshots instead of hero and flow art). This tool no longer writes their READMEs or banners.

```bash
npm install
export OPSOR_REPOS=/path/to/checkouts   # the folder that holds opsor/, afk/, mas/, ...
npm run build        # hero.png and flow.png into afk and mas docs/brand/, hero.png into opsor docs/brand/
node readmes.mjs     # README.md for afk and mas
```

- `build.mjs` draws the artwork as SVG and renders it to PNG with resvg, using local system fonts, so the typography is identical everywhere.
- `readmes.mjs` holds one config per project (features, security, FAQ) and the shared layout.
- `content/` has hand-written blocks reused verbatim (AFK's architecture diagram and tables).
- `brand.mjs` writes the product marks and app icons; `docs.mjs` restyles guide pages; `icon-png.mjs` renders one SVG to PNG.

All scripts refuse to run without `OPSOR_REPOS`, so nothing is written by accident.
