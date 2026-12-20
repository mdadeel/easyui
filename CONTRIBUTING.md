# Contributing to EasyUI

First off, thank you for taking the time to contribute! EasyUI is a themeable, production-grade React UI component library designed for high craft and robust accessibility.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

1. Fork and clone the repository.
2. Install dependencies using pnpm:
   ```bash
   pnpm install
   ```
3. Start the development playground:
   ```bash
   pnpm dev
   ```
4. Run the test suite:
   ```bash
   pnpm test
   ```

## Development Workflow

- **Monorepo Structure**:
  - `packages/tokens`: Design tokens (DTCG JSON source -> CSS custom properties).
  - `packages/react`: `@easyui/react` core components and styles.
  - `apps/playground`: Component gallery, interactive preview app, and theme playground.
- **Branch Naming**: Use `feature/`, `fix/`, or `refactor/` prefixes.
- **Testing**: Every new component or bug fix must include unit and accessibility tests using Vitest and Testing Library.
- **Type Safety**: Ensure strict TypeScript compliance (`pnpm typecheck`).
- **Linting**: Ensure code passes all ESLint rules (`pnpm lint`).

## Submitting Pull Requests

1. Open an issue describing the bug or feature proposal.
2. Ensure all tests, type checks, and linters pass cleanly.
3. Submit a pull request with a clear description of changes.
