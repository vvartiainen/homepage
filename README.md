# vartiainen.io

My personal portfolio, built with SvelteKit and prerendered as static HTML.
The Agent Platform screenshots use demo data. The Inter font is self-hosted
under the [SIL Open Font License](static/inter-license.txt). The AI tool icons
are under the [MIT License](static/icons-license.txt).

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run check
npm run lint
npm test -- --run
BASE_PATH=/homepage npm run build
BASE_PATH=/homepage npm run preview
```

The preview serves the GitHub Pages build at `/homepage/`. Omit `BASE_PATH`
from both commands to build and preview at the site root.

## Releasing

Pushing a version tag triggers the GitHub Pages workflow for
[the deployed portfolio](https://vvartiainen.github.io/homepage/).

```sh
git tag <version>
git push
git push --tags
```
