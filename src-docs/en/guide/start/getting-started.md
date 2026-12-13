---
title: Getting Started
description: Install symbol-art-parser, convert a *.sar file to JSON and back, and check the supported environments.
---

# Getting Started

## Installation

Install the package with your package manager:

```bash
pnpm add symbol-art-parser
```

## Basic usage

Create a `SymbolArt` instance, give it the contents of a `*.sar` file through `data`, and read the result through `json`:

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

:::tip
The default export (`import SymbolArt from 'symbol-art-parser'`) is kept for backward compatibility. New code should use the named export.
:::

## Using a script tag

For pages without a bundler, load the UMD build from a CDN. The library is exposed as the global `SymbolArt`, and the class is available as `SymbolArt.SymbolArt`:

```html
<script src="https://cdn.jsdelivr.net/npm/symbol-art-parser/dist/index.umd.js"></script>
<script>
  const sar = new SymbolArt.SymbolArt();
</script>
```

## Supported environments

| Environment    | Support                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------- |
| Node.js        | 22 or later. CommonJS projects can use `require()` on Node.js 22.12 or later, or `import()`. |
| Browsers       | Modern browsers. No DOM API is required.                                                     |
| Bundlers       | Any bundler that supports ES modules and `package.json#exports`.                             |
| `<script>` tag | The UMD build (`dist/index.umd.js`) only.                                                    |

## Next steps

- [Reading files](../usage/reading-files.md): Load `*.sar` files in the browser or in Node.js.
- [Writing files](../usage/writing-files.md): Edit the JSON and save it as a `*.sar` file.
