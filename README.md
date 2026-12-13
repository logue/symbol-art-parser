# Symbol Art Parser

[![npm version](https://img.shields.io/npm/v/symbol-art-parser.svg)](https://www.npmjs.com/package/symbol-art-parser)
[![NPM Downloads](https://img.shields.io/npm/dm/symbol-art-parser.svg?style=flat)](https://www.npmjs.com/package/symbol-art-parser)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/symbol-art-parser/badge)](https://www.jsdelivr.com/package/npm/symbol-art-parser)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

TypeScript library for parsing and serializing PSO2: NGS Symbol Art files (`*.sar`). It converts `*.sar` files to JSON and back, in the browser or in Node.js. Rendering is out of scope.

- 📖 **Documentation**: <https://logue.dev/symbol-art-parser/> ([日本語](https://logue.dev/symbol-art-parser/ja/))
- 🎨 **Playground**: <https://logue.dev/symbol-art-parser/demo/>

## Installation

```bash
pnpm add symbol-art-parser
```

## Usage

```ts
import { SymbolArt, type SymbolArtData } from 'symbol-art-parser';

const sar = new SymbolArt();

// *.sar -> JSON
sar.data = await file.arrayBuffer();
const json: SymbolArtData = sar.json;

// JSON -> *.sar
sar.json = json;
const data: ArrayBufferLike = sar.data;
```

See the [documentation](https://logue.dev/symbol-art-parser/) for the API reference, the data model, the file format and development instructions.

## Reference

- [saredit](https://github.com/HybridEidolon/saredit) - The processing referred to this program.

## License

[MIT](LICENSE)

&copy; 2022-2026 By Logue.

All rights to the copyrighted works (images, data, audios, texts, etc.) used in ["PSO2: NGS"](https://ngs.pso2.com/) are owned by [SEGA Corporation](https://sega.com/) or its licensors.
