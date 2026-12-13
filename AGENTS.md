# AGENTS.md

This project uses Rstack CLI as its JS toolchain. For CLI and configuration
details, follow `.agents/rstack-cli-docs/SKILL.md`.

**Last updated**: 2026-12-13

## Setup

- **Language**: TypeScript 7
- **Package manager**: pnpm (do not use npm or yarn)
- **Versions**: `package.json` is the source of truth.
- **Editor**: VS Code settings and recommended extensions are in `.vscode/`.
- Keep `minimumReleaseAge: 0` in `pnpm-workspace.yaml`. It prevents pnpm from
  auto-injecting `minimumReleaseAgeExclude`, keeping version resolution predictable.

## Project Structure

| Part               | Tool    | Source       | Output                  | TypeScript config       |
| ------------------ | ------- | ------------ | ----------------------- | ----------------------- |
| Library (ESM, UMD) | Rslib   | `src/`       | `dist/`                 | `tsconfig.rslib.json`   |
| Demo (Playground)  | Rsbuild | `src-demo/`  | `src-docs/public/demo/` | `tsconfig.rsbuild.json` |
| Documentation site | Rspress | `src-docs/`  | `docs/`                 | `tsconfig.rspress.json` |
| Tests              | Rstest  | `__tests__/` | -                       | `tsconfig.rstest.json`  |

All tools, including Rslint and Prettier, are configured in `rstack.config.ts`
through `define.*`. The demo is embedded on the documentation site's Playground page.

## Package Contract

- Pure ESM (`"type": "module"`), Node.js 22+, modern browsers and bundlers. Only
  standard APIs (`ArrayBuffer`, `DataView`, `TextDecoder`); no DOM or `node:` imports in `src/`.
- Public API is `package.json#exports` only: `.` (ESM + types), `./umd` (`<script>` only)
  and `./package.json`. Everything else in `dist/` is internal.
- `src/index.ts` exports `SymbolArt` (named and default), `Sound`, and the types
  `SymbolArtData`, `Layer` and `Position`. Changing or removing any of these is breaking.
- `sideEffects: false`: importing the package must not run code with side effects.
- Declarations use `isolatedDeclarations`: annotate the types of exported members.
- Before release: `pnpm run lint`, `pnpm run test`, `pnpm run build`, then
  `npx publint` and `npx @arethetypeswrong/cli --pack .`.

## Commands

- `pnpm run dev` - Start the demo development server
- `pnpm run dev:docs` - Build the demo and start the documentation server
- `pnpm run build` - Build the library
- `pnpm run build:demo` - Build the demo
- `pnpm run build:docs` - Build the demo and the documentation site
- `pnpm run preview` - Preview the built demo
- `pnpm run preview:docs` - Preview the built documentation site
- `pnpm run lint` - Lint (with auto-fix) and format all code (Rslint + Prettier)
- `pnpm run test` - Run all tests once
- `pnpm run test:watch` - Run tests in watch mode
- `pnpm run analyze` - Build the library with Rsdoctor analysis
- `pnpm run clean` - Remove build artifacts
- `pnpm run clean:hard` - Remove build artifacts and caches

## Code Design

- **Facade pattern**: Keep the public API simple and focused on high-level operations.
  Hide implementation details such as binary parsing, encoding, and version handling.
  Example: [`symbol-art-parser`](https://github.com/logue/symbol-art-parser) exposes only `.sar` ↔ JSON conversions.
- Prioritize external API clarity over internal implementation patterns. The same
  identifier may be used for both a type and a value when it improves ergonomics.
- **`types/`**: Use `.d.ts` for types only (no values), and `.ts` for types paired
  with default values or constants.
- **`interfaces/`**: Use only when multiple inheritance levels are needed or clear
  contract inheritance matters.

## Testing

- Co-locate tests with the source: `src/utils/helpers.ts` is tested by
  `src/utils/__tests__/helpers.spec.ts`.
- Use descriptive test names and group related tests with `describe`.
- Clean up resources after tests (`afterEach`, `afterAll`).
- Follow the same TypeScript rules as non-test code.

## Documentation

- When updating the documentation site, follow `.agents/rspress-docs-generator/SKILL.md`
  and validate changes with `pnpm run build:docs`.
- When creating or updating files in `src-docs/`, you MUST follow `TRANSLATION.md` strictly to maintain 1-to-1 Markdown block parity and `llms.txt` compatibility.
- The Playground (`src-demo/`) is single-language only; do NOT localize it.
- In Markdown, wrap names containing `__` in backticks (`__tests__`, `__dirname`)
  so they are not converted to bold.

## Bundle Analysis

Follow `.agents/skills/rsdoctor-analysis/SKILL.md`. Specific to this repository:

- `pnpm run analyze` writes its output to `.rstack/`, which is gitignored. Use
  `rg --hidden --no-ignore --files .rstack` to locate `rsdoctor-data.json`.
  `rg` (ripgrep) is not installed by `pnpm install`; install it separately.
- Use `rsdoctor-agent` from `@rsdoctor/agent-cli` to fetch data. `rsdoctor` from
  `@rsdoctor/cli` is only the browser viewer.

## Git & PR Rules

- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/),
  e.g. `fix(api): handle 429 rate limit with exponential backoff`.
- PRs should be focused on a single purpose; aim for diffs under ~400 lines.
- Commits and PRs are made in the name of the human you work with (their git configuration). Do not change `user.name` / `user.email`.
- **No mention of AI**: no "Co-Authored-By: Claude/Codex", no "Generated with…", no "AI-assisted" in commits, PRs or comments.
- Minimum **1 approving review** required before merging to `main`.
- **Secrets and personal data**: `git diff origin/main...HEAD` contains no secret, capability URL, credential or personal path.
- **PR description must include**: what changed, how to test, and screenshots if UI is affected.
