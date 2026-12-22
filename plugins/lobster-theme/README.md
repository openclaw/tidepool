# Lobster theme

| Dark | Light |
| --- | --- |
| ![Dark](https://raw.githubusercontent.com/openclaw/tidepool/main/plugins/lobster-theme/assets/preview-dark.png) | ![Light](https://raw.githubusercontent.com/openclaw/tidepool/main/plugins/lobster-theme/assets/preview-light.png) |

[Build and install the Lobster archive](https://github.com/openclaw/tidepool#install-a-theme) from the repository root. Choose **Lobster** in **Settings → Appearance**.

The portable palette in `themes/lobster.json` pairs orange and teal accents with a dark teal or sand background. **Settings → Labs → Custom plugin UI** adds the lobster artwork, Space Grotesk controls, Fraunces chat text and scooped corners on the composer. Browsers without `corner-shape` keep rounded corners.

## Artwork

From this plugin directory, export each 1600 × 1000 SVG as a lossless WebP. A 256-color palette without dithering keeps the file near 18 KB. For the dark version run

```sh
rsvg-convert -w 1600 -h 1000 -o out.png assets/lobster-dark.svg
magick out.png -dither None -colors 256 out.png
cwebp -lossless -exact -z 6 out.png -o assets/lobster-dark.webp
```

Repeat for the light version and update the matching base64 strings in `src/artwork.ts`. The plugin bundler accepts the images as JavaScript strings but rejects data URLs in CSS.
