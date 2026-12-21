import { defineControlUiPlugin } from "openclaw/plugin-sdk/control-ui";
import { ARTWORK_DARK, ARTWORK_LIGHT } from "./artwork.js";
import { contract } from "./contract.js";
import { bindOwnedThemeNodes } from "./control-ui-nodes.js";
import "./control-ui.css";

// Plugin bundles cannot carry fonts.
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&family=Red+Hat+Mono:ital,wght@0,300..700;1,300..700&family=Red+Hat+Text:ital,wght@0,300..700;1,300..700&display=swap";
const THEME = ':root[data-theme-id="redhat-theme/redhat"]';

export default defineControlUiPlugin({
  id: contract.pluginId,
  activate() {
    const link = document.createElement("link");
    link.id = "redhat-theme-fonts";
    link.rel = "stylesheet";
    link.href = FONTS_HREF;
    const style = document.createElement("style");
    style.id = "redhat-theme-artwork";
    style.textContent =
      `${THEME}[data-theme-mode="dark"] { --app-background-image: url("${ARTWORK_DARK}"); }\n` +
      `${THEME}[data-theme-mode="light"] { --app-background-image: url("${ARTWORK_LIGHT}"); }\n`;
    return bindOwnedThemeNodes<HTMLElement>(document, link, style);
  },
});
