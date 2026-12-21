import { defineControlUiPlugin } from "openclaw/plugin-sdk/control-ui";
import { ARTWORK_DARK, ARTWORK_LIGHT } from "./artwork.js";
import { contract } from "./contract.js";
import { bindOwnedThemeNodes } from "./control-ui-nodes.js";
import "./control-ui.css";

// Plugin bundles cannot carry fonts. The host supplies JetBrains Mono.
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Space+Grotesk:wght@300..700&display=swap";
const THEME = ':root[data-theme-id="lobster-theme/lobster"]';

export default defineControlUiPlugin({
  id: contract.pluginId,
  activate() {
    const link = document.createElement("link");
    link.id = "lobster-theme-fonts";
    link.rel = "stylesheet";
    link.href = FONTS_HREF;
    const style = document.createElement("style");
    style.id = "lobster-theme-artwork";
    style.textContent =
      `${THEME}[data-theme-mode="dark"] { --app-background-image: url("${ARTWORK_DARK}"); }\n` +
      `${THEME}[data-theme-mode="light"] { --app-background-image: url("${ARTWORK_LIGHT}"); }\n`;
    return bindOwnedThemeNodes<HTMLElement>(document, link, style);
  },
});
