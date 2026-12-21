# Tidepool

Tidepool contains experimental [OpenClaw](https://github.com/openclaw/openclaw) plugins. Each theme works on its own and includes light and dark palettes.

| Theme | Appearance |
| --- | --- |
| [Red Hat](plugins/redhat-theme) | Neutral grays, red buttons, Red Hat fonts, build and deployment status messages, and a penguin in a fedora. |
| [Lobster](plugins/lobster-theme) | Teal or sand backgrounds, orange accents, lobster artwork, and a composer with scooped corners. |

## Install a theme

Use Node.js 24.22.1 or newer in the 24.x line (24.24.0 recommended) and pnpm 12.30.1. Build both themes from the repository root.

```sh
git clone https://github.com/openclaw/tidepool.git
cd tidepool
pnpm install --frozen-lockfile
pnpm build
```

The build writes each bundle to `dist/` and records its paths in `openclaw.plugin.json`. Pack the theme before installing it. Copying a workspace directory can leave broken dependency links in the installer’s staging directory.

For Red Hat, run these commands from the repository root.

```sh
pnpm -C plugins/redhat-theme pack --out ../../redhat-theme.tgz
openclaw plugins install ./redhat-theme.tgz
```

For Lobster, run

```sh
pnpm -C plugins/lobster-theme pack --out ../../lobster-theme.tgz
openclaw plugins install ./lobster-theme.tgz
```

Review the local source and requested capabilities before confirming. For a trusted archive in a noninteractive shell, add `--force --accept-capabilities` after `install` to confirm both prompts. Restart the Gateway to load the theme.

Choose the theme in **Settings → Appearance**. Turn on **Settings → Labs → Custom plugin UI** for artwork, Google Fonts and additional styles. The portable palette works with that setting off.

## Development

After installing dependencies, run

```sh
pnpm test
pnpm build
pnpm check
```

The tests cover plugin reloads and foreground contrast in the portable palettes. The build type-checks and bundles each plugin. The final check validates the built manifests.

Keep each plugin self-contained, with no shared runtime. Add it under `plugins/<name>/` with an `openclaw.plugin.json`, a package named `@openclaw/tidepool-<name>`, and a README with a screenshot. Land any required host changes in OpenClaw first.

## License

MIT. Third-party names and marks belong to their owners. These community themes are independent of Red Hat, Inc.
