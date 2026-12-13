# Symbol Art Parser

[English](README.md) | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/symbol-art-parser.svg)](https://www.npmjs.com/package/symbol-art-parser)
[![NPM Downloads](https://img.shields.io/npm/dm/symbol-art-parser.svg?style=flat)](https://www.npmjs.com/package/symbol-art-parser)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/symbol-art-parser/badge)](https://www.jsdelivr.com/package/npm/symbol-art-parser)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/symbol-art-parser/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/symbol-art-parser)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

TypeScript implementation for parsing and serializing PSO2: NGS Symbol Art files (.sar).

This library focuses on SAR file parsing and serialization. It does not include rendering or drawing logic.

## Demo

- <https://logue.dev/symbol-art-parser/>

## Installation

```bash
pnpm add symbol-art-parser
```

## Usage

```ts
import { SymbolArt, Sound, type SymbolArtData } from 'symbol-art-parser';

const sar = new SymbolArt();

// Read a *.sar file (e.g. a `File` from `<input type="file">`).
sar.data = await file.arrayBuffer();

// *.sar -> JSON
const json: SymbolArtData = sar.json;
console.log(json.name, json.layers.length, json.sound === Sound.Joy);

// JSON -> *.sar (written uncompressed)
sar.json = json;
const data: ArrayBufferLike = sar.data;
```

The default export (`import SymbolArt from 'symbol-art-parser'`) is kept for backward compatibility.

### Browser `<script>` (UMD)

```html
<script src="https://cdn.jsdelivr.net/npm/symbol-art-parser/dist/index.umd.js"></script>
<script>
  const sar = new SymbolArt.SymbolArt();
</script>
```

## Supported environments

- Pure ESM package. Node.js 22 or later (CommonJS projects can load it with `require()` on Node.js 22.12+ or with `import()`).
- Modern browsers and bundlers. Only standard APIs are used (`ArrayBuffer`, `DataView`, `TextDecoder`); no DOM or Node.js built-ins are required.
- The UMD build (`dist/index.umd.js`) is for `<script>` tags only.

## Data model

The following types are exported from the package (`SymbolArtData`, `Layer`, `Position`, `Sound`):

- [src/types/SymbolArtData.ts](src/types/SymbolArtData.ts)
- [src/types/Layer.ts](src/types/Layer.ts)
- [schema.json](schema.json)

## Development

```bash
pnpm install
pnpm run build
pnpm run test
pnpm run lint
```

The project uses:

- Rslib for the library build
- Rsbuild for the demo site
- Rstest for tests
- Rspress for the documentation site
- Rslint and Prettier for linting and formatting

All tools are configured in `rstack.config.ts` and run through the Rstack CLI (`rs`).

## Reference

- [saredit](https://github.com/HybridEidolon/saredit) - The processing referred to this program.
- [PSO2NGSのシンボルアートをパースするライブラリ「Symbol Art Parser」の技術仕様書](https://qiita.com/logue/items/77b25ea2fdd713c64c2c)

## License

[MIT](LICENSE)

&copy; 2022-2026 By Logue.

All rights to the copyrighted works (images, data, audios, texts, etc.) used in ["PSO2: NGS"](https://ngs.pso2.com/) are owned by [SEGA Corporation](https://sega.com/) or its licensors.
