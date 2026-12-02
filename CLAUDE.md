# google-mymaps monorepo

npm workspaces monorepo. The core packages (`google-mymaps`, `astro-loader-google-mymaps`, `next-google-mymaps`) are ESM checked with tsc (JSDoc types), the Gatsby package is CommonJS JavaScript. Node >= 22.12.

## Layout

- `packages/google-mymaps`: the core, ESM with JSDoc types built into the git-ignored `types/`, tested with vitest. It is a fetcher: it downloads the public KML export of a map (`https://www.google.com/maps/d/kml?forcekml=1&mid=<id>`, no credential, the map must be shared with "anyone with the link") and parses it into layers, lines and points, returned as plain data. Nothing is kept between two runs. Frameworks inject a logger (`{info, warn, error}`). Its CLI bin is `google-mymaps` (`--out <file>` writes the maps as JSON).
- `packages/gatsby-source-google-mymaps`: the Gatsby plugin, a thin adapter over `google-mymaps` (options, nodes, schema), loaded with `import()` in `utils/source-nodes.js`, which fetches in `sourceNodes`. It is the former `gatsby-source-google-mymaps` repository: its options (`ids`, `name`, `transform`, `debug`), its `GoogleMyMaps` node and its fields did not change, the site `cedricdelpoux.fr` queries them (`name`, `polyline`, `route` and `points` come from its `transform`). Its `examples/basic` is a Gatsby site with its own tooling, it is not a workspace.
- `packages/astro-loader-google-mymaps`: the Astro content loader over `google-mymaps` (one entry per map, fetched in every `load()`). Its `examples/basic` site installs the loader as a copy (`install-links=true`), because Astro fails on a symlinked one.
- `packages/next-google-mymaps`: the Next.js adapter over `google-mymaps`. `withGoogleMymaps()` fetches once when `next dev` or `next build` starts and writes `.google-mymaps/maps.json` (`dataFile`), rewritten by every run, never reused. `next-google-mymaps/maps` reads it.
- The examples are not workspaces, their lockfiles are git-ignored, and they read the map ids (`GOOGLE_MYMAPS_ID`, comma-separated) from their own git-ignored `.env`.
- Shared at the root: `eslint.config.js` (one flat config with per-package overrides), `.prettierrc`, `.prettierignore`, `.editorconfig`, `.npmrc`, `.github/`, `.changeset/`, and the single `package-lock.json`.
- The dev dependencies shared by the packages (eslint, prettier, typescript, vitest, coverage, `@types/node`, globals) live in the root `package.json`. A package declares only its own.
- Each package keeps its own `LICENCE.md` copy because npm packs it from the package folder.
- The repository is `cedricdelpoux/google-mymaps` on GitHub (formerly `gatsby-source-google-mymaps`), the `repository.url` of every package points to it.
- Internal dependency ranges (`google-mymaps: ^1.0.0`) stay as they are: npm links the workspace packages while the versions satisfy the ranges.

## Data

Google My Maps has no change marker, so every run fetches every map fresh: there is no store. The parser keeps the shape of the former plugin: names stay strings, `description` is absent when the map has none, and a layer without placemarks gets empty lists.

## Logos

Each package has a `logo.svg` (the README header) and a table icon in `.github/assets/icons/<package>.svg` (the root README table). The root `logo.svg` is the `google-mymaps` one. The family copies the youtube-videos-sync geometry and only swaps the base mark.

- The base mark is the neutral tile of google-docs-sync: a 224 px square (`rx` 56) filled with `#9AA0A6` at 25% opacity. The official Google My Maps product icon (the red document with a folded corner and the white pin, the product icon served by Google at `https://www.gstatic.com/images/branding/product/2x/my_maps_512dp.png`) sits inside it, redrawn as vectors in the 768 × 1024 box of the icon: the body is a rounded rectangle (radius 64) with a diagonal cut, filled with a gradient from `#E0594D` to `#DB4437`, the fold is `#EEA8A2` with a shadow fading under it, the pin is `#EFEFEF` with a hole. It is drawn at `translate(55.75 37) scale(0.146484)`: 150 px high like the Google Docs doc, 112.5 px wide, centred on the tile.
- Badges are discs of radius 51 centred on the tile corners, (224, 224) and (0, 224), each with a transparent gap of radius 65 cut into the tile. Bottom-right is the feature, bottom-left the framework, only on framework packages. Every logo uses `viewBox="-53 -2 330 279"`.
- Features: `google-mymaps` is sync `#0969DA`. `gatsby-source-google-mymaps`, `astro-loader-google-mymaps` and `next-google-mymaps` get their framework (Gatsby `#639`, Astro and Next on the neutral grey `#3D444D` at 90%) bottom-left and sync bottom-right.
- Table icons use `viewBox="0 0 102 102"` for one disc and `0 0 194 102` for two (framework disc at `translate(0 0)`, feature disc at `translate(92 0)`, a gap of radius 59 centred on `cx` 143 cut out of the framework disc), shown 20 px tall in the HTML table of the root README.
- `.claude/previews/logos.html` (git-ignored) shows every logo at 32 and 100 px and every icon at 24 px on white and on `#0d1117`.

## Examples

The example sites are not workspaces: each one installs on its own with `npm install` in its folder (its `package-lock.json` is git-ignored).

- The Gatsby one loads the plugin by path in `gatsby-config.js` (`require.resolve("../..")`) instead of declaring it as a dependency, and sets `NODE_OPTIONS=--no-deprecation` in its scripts (the `punycode` deprecation of `uri-js` and `node-fetch` 2, pulled by Gatsby, would show up as `ERROR UNKNOWN` on every build). It declares `react` and `react-dom` ^18 directly (Gatsby 5), and `allowScripts` in its `package.json`.
- Each one pins its dev server to its own port: `gatsby-source-google-mymaps/examples/basic` 8116, `astro-loader-google-mymaps/examples/basic` 8117 and `next-google-mymaps/examples/basic` 8118. Astro (`strictPort`) and Next.js fail when the port is busy, Gatsby offers another one.
- The Astro example installs the loader as a copy (`install-links=true`), because Astro fails on a symlinked one. It declares `google-mymaps` as a direct `file:../../../google-mymaps` dependency instead of an `overrides` entry: npm 11 fails on the override with `ENOENT .../0/package.json`, and the copy of the loader would otherwise fetch the core from npm, where a version not published yet is missing.
- Their `.env` (and, for Next.js, the `.google-mymaps` data file folder) are git-ignored. `.env` holds `GOOGLE_MYMAPS_ID`.

## Commands

Run from the root.

- `npm install`: install everything and link the packages. With npm 10, a fresh resolution without a lock fails on the gatsby peer dependencies (npm bug): use npm 11 (`npx npm@11 install`) when the lock needs to be regenerated.
- `npm run lint`: builds the types first, then runs `eslint` in each package (and `tsc --noEmit` in the ES module ones), then `prettier --check .` at the root.
- `npm test`: runs each package test script (vitest). Each one writes `coverage/lcov.info`, git-ignored and not packed. The tests only write in temporary folders.
- `npm run build`: `tsc` in the ES module packages, it writes the git-ignored `types/` folder.
- `npm run format`: `prettier --write .`.
- `npm pack --dry-run -w <package>`: check the published files.

## Commits and releases

Commits, versioning and publishing follow the `open-source` skill: the package name as scope, one release commit per bumped package, versioned locally and pushed to `main`.

- Independent versions with changesets (`.changeset/config.json`, base branch `main`). A change to a package comes with a changeset: `npm run changeset`.
- `.github/workflows/release.yml` only publishes: it runs `npm run release` (`changeset publish`) with the `NPM_TOKEN` secret and `NPM_CONFIG_PROVENANCE=true`, for the versions npm does not have yet. The packages show the user as publisher and keep the provenance badge. There is no trusted publisher on purpose. A guard step fails the run when a changeset is pending, so the action never versions, commits or opens a pull request.
- `NPM_TOKEN` is a granular npm access token (read and write on all packages, bypass two-factor authentication), which expires after 90 days at most: when a release fails with an authentication error, create a new one and run `gh secret set NPM_TOKEN -R cedricdelpoux/google-mymaps`. A token can create a new package, so new packages are published by the workflow like the others. `google-mymaps`, `astro-loader-google-mymaps` and `next-google-mymaps` start at `1.0.0` in their `package.json`, with no changeset: the first push publishes them, along with the major changeset of `gatsby-source-google-mymaps` (2.0.0). `changeset publish` publishes `google-mymaps` before the packages that depend on it.
- Tags are `<package>@<version>`. The former repository had no tag before the merge, the Gatsby plugin starts at `gatsby-source-google-mymaps@2.0.0`.
- `.github/workflows/ci.yml` runs lint and tests on Node 22 and 24 (Gatsby 5 does not support Node 26). The Node 24 job uploads the `coverage/lcov.info` of each package to Codecov, one flag per package (`codecov.yml`, informational statuses, `carryforward`), with the `CODECOV_TOKEN` secret and `fail_ci_if_error: false`.
