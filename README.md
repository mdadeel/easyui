# EasyUI

A professional, themeable React UI component library designed with high craft and robust accessibility. Inspired by modern component workflows (21st.dev style), EasyUI provides accessible primitives, themeable design tokens, and immersive interactive examples.

**[Explore Live Site](https://easyui.mdadeel125.workers.dev/)** ·
**[Component Documentation](https://easyui.mdadeel125.workers.dev/components/button/)** ·
**[Theme Playground](https://easyui.mdadeel125.workers.dev/playground/)** ·
**[App Blocks](https://easyui.mdadeel125.workers.dev/blocks/)**

---

## Showcase Gallery

| Discover Collection | Component Detail |
| :---: | :---: |
| ![Discover Gallery](docs/images/discover.png) | ![Component Detail](docs/images/calendar-detail.png) |

| Theme Playground | App Blocks |
| :---: | :---: |
| ![Playground](docs/images/playground.png) | ![Blocks](docs/images/blocks.png) |

---

## Architecture

```
packages/tokens   Source design tokens (DTCG JSON) -> compiled CSS custom properties
packages/react    @easyui/react: components, provider, accessibility utilities, and styles
apps/playground   Component gallery, interactive showcase, and live theme editor
docs/             Planning notes, design showcase spec, reviews, and SEO / Search Console guides
```

---

## Installation & Usage

> **Package status:** `@easyui/react` (0.0.1) is not published to npm yet. Use it
> from this workspace (the playground depends on it via `workspace:*`), or build a
> tarball with `pnpm --filter @easyui/react run build` and then
> `cd packages/react && pnpm pack`, and install that `.tgz` in another project.
> Peer dependencies: `react` and `react-dom` `^18.2.0 || ^19.0.0`.

```tsx
import "@easyui/react/styles.css";
import { EasyUIProvider, Button } from "@easyui/react";

export function App() {
  return (
    <EasyUIProvider accent="#315f49" radius="md" theme="light">
      <Button>Get started</Button>
      <Button variant="secondary">Read docs</Button>
    </EasyUIProvider>
  );
}
```

---

## Development Commands

Requires Node `^22.22.2 || ^24.15.0 || >=26` (see `.nvmrc`; CI uses 24) and pnpm 9.15.9
(`corepack enable` picks it up from `packageManager`).

```bash
pnpm install       # Install monorepo dependencies
pnpm dev           # Build library packages and start the playground on localhost:5173
pnpm build         # Production build (tokens, ESM/CJS library, playground)
pnpm test          # Run unit and accessibility tests (Vitest + Testing Library)
pnpm lint          # Run ESLint on packages/react and apps/playground
pnpm typecheck     # Verify strict TypeScript types across workspaces
```

The playground's typecheck and tests resolve `@easyui/react` from its built `dist/`,
so run `pnpm build` once before `pnpm typecheck` or `pnpm test` on a fresh clone.
The dev server listens on localhost only; to reach it through a proxied or remote
host, run `pnpm --filter @easyui/playground run dev:remote` (binds all interfaces
and accepts any Host header).

---

## Deploying

The playground is served as a Cloudflare Worker with static assets (`wrangler.json`:
assets from `apps/playground/dist`, `apps/playground/worker.mjs` for the Search
Console verification file). Cloudflare Workers Builds runs build command
`pnpm run build` and deploy command `npx wrangler deploy`; GitHub Actions only
validates and does not deploy.

- **`SITE_URL`** (build-time environment variable): the production origin, e.g.
  `https://easyui.mdadeel125.workers.dev`. It drives canonical URLs, absolute social
  image URLs and `sitemap.xml`; leave it unset for preview builds. See
  [`.env.example`](.env.example) and [docs/SEARCH_CONSOLE.md](docs/SEARCH_CONSOLE.md).
- **Security headers** are set in `apps/playground/public/_headers`.

---

## Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before submitting pull requests.

## Security

For security vulnerability reporting, please review our [Security Policy](SECURITY.md).

## License

MIT License © EasyUI Contributors.
