import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

for (const plugin of ["lobster-theme", "redhat-theme"]) {
  test(`${plugin} README previews resolve outside the source checkout`, () => {
    const root = new URL(`../plugins/${plugin}/`, import.meta.url);
    const readme = readFileSync(new URL("README.md", root), "utf8");
    for (const mode of ["dark", "light"]) {
      const file = `assets/preview-${mode}.png`;
      assert.ok(existsSync(new URL(file, root)), file);
      // The packed plugin deliberately omits the assets directory.
      const url = `https://raw.githubusercontent.com/openclaw/tidepool/main/plugins/${plugin}/${file}`;
      assert.ok(readme.includes(`](${url})`), url);
    }
  });
}
