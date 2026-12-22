# Changelog

## Unreleased

- Fix missing light and dark previews in both packed theme READMEs without adding screenshots to the plugin archives.
- Use the host's HTML parser for LinkeDOM so the theme build no longer installs domutils 3.
- Wait seven days before Dependabot proposes new npm and GitHub Actions versions.
- Use the patched HTML parser in the OpenClaw development fixture.
- Document installing packed themes so workspace dependency links no longer break local installation.
- Remove the unused TypeBox dependency from both themes and refresh the OpenClaw build tools.
- Refresh OpenClaw, TypeBox, and pnpm dependencies, and validate built plugin manifests in CI.
- Keep Lobster fonts and artwork installed across Control UI plugin reloads. Thanks @SebTardif!
- Keep Red Hat fonts and artwork installed across Control UI plugin reloads. Thanks @SebTardif!
- Add the `lobster-theme` plugin: deep-sea dark and sun-bleached light Lobster palettes, Space Grotesk and Fraunces, a large line-art lobster background, and pincer-tip composer corners (native polish behind Settings → Labs → Custom plugin UI).
