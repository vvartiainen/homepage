# vartiainen.io

My personal portfolio, built with SvelteKit, prerendered as static HTML and
served by Cloudflare.
The Agent Platform screenshots use demo data. The Inter font is self-hosted
under the [SIL Open Font License](static/inter-license.txt). The AI tool icons
are under the [MIT License](static/icons-license.txt).

## Development

With [direnv](https://direnv.net/) and Nix, `direnv allow` loads Node.js 26 and
puts the project's tools on the path. `nix develop` starts the same shell by
hand. Without Nix, install Node.js 26.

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

## Deploying

[vartiainen.io](https://vartiainen.io/) runs on Cloudflare Workers as
[static assets](https://developers.cloudflare.com/workers/static-assets/). The
domain and other settings are in [wrangler.jsonc](wrangler.jsonc), and the
cache rules are in [static/_headers](static/_headers).

Sign in once with `npx wrangler login`. To build and publish the site:

```sh
npm run deploy
```

To go back to the previous version, run `npx wrangler rollback`.
