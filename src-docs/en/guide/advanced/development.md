---
title: Development
description: Set up the symbol-art-parser repository, run builds and tests, and work on the Playground and documentation.
---

# Development

## Setup

The repository uses pnpm and Node.js 22 or later:

```bash
git clone https://github.com/logue/symbol-art-parser.git
cd symbol-art-parser
pnpm install
```

## Commands

| Command               | Description                                              |
| --------------------- | -------------------------------------------------------- |
| `pnpm run build`      | Build the library into `dist/`.                          |
| `pnpm run test`       | Run all tests once.                                      |
| `pnpm run lint`       | Lint (with auto-fix) and format all code.                |
| `pnpm run dev`        | Start the Playground development server.                 |
| `pnpm run dev:docs`   | Build the Playground and start the documentation server. |
| `pnpm run build:docs` | Build the Playground and the documentation site.         |

## Project structure

| Directory   | Tool    | Content                             |
| ----------- | ------- | ----------------------------------- |
| `src/`      | Rslib   | Library source (ESM and UMD builds) |
| `src-demo/` | Rsbuild | Playground                          |
| `src-docs/` | Rspress | This documentation site             |

All tools, including Rstest, Rslint and Prettier, are configured in `rstack.config.ts` and run through the Rstack CLI (`rs`).

## Contributing

Issues and pull requests are welcome on [GitHub](https://github.com/logue/symbol-art-parser). Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).
