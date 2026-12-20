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
docs/             Architecture decision records, showcase design spec, and discovery plans
```

---

## Installation & Usage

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

```bash
pnpm install       # Install monorepo dependencies
pnpm dev           # Build library packages and start local dev playground
pnpm build         # Production build (tokens, ESM/CJS library, playground)
pnpm test          # Run unit and accessibility tests (Vitest + Testing Library)
pnpm lint          # Run ESLint across packages
pnpm typecheck     # Verify strict TypeScript types across workspaces
```

---

## Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before submitting pull requests.

## Security

For security vulnerability reporting, please review our [Security Policy](SECURITY.md).

## License

MIT License © EasyUI Contributors.
