# vartiainen.io

My personal portfolio, built with SvelteKit and prerendered as static HTML.
The Agent Platform screenshots use demo data. The Inter font is self-hosted
under the [SIL Open Font License](static/inter-license.txt). The AI tool icons
are under the [MIT License](static/icons-license.txt).

## Development

Use Node.js 26 and npm.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run check
npm run lint
npm test -- --run
npm run build
npm run preview
```

## Releasing

Pushing a version tag triggers the GitHub Pages workflow for
[vartiainen.io](https://vartiainen.io/).

```sh
git tag <version>
git push
git push --tags
```
