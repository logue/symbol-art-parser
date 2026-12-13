---
title: API Overview
description: Overview of everything exported by symbol-art-parser, including the SymbolArt class, Sound constants and data types.
overview: true
---

# API Overview

The package has a single entry point, `symbol-art-parser`. Everything listed here is exported from it.

| Export                         | Kind     | Description                                                             |
| ------------------------------ | -------- | ----------------------------------------------------------------------- |
| [`SymbolArt`](./symbol-art.md) | Class    | Converts between `*.sar` binary data and JSON. Also the default export. |
| [`Sound`](./sound.md)          | Constant | Sound effect IDs, also usable as a type.                                |
| [`SymbolArtData`](./types.md)  | Type     | The JSON representation of a Symbol Art.                                |
| [`Layer`](./types.md)          | Type     | A single layer of a Symbol Art.                                         |
| [`Position`](./types.md)       | Type     | The four corner coordinates of a layer.                                 |

```ts
import { SymbolArt, Sound, type Layer, type Position, type SymbolArtData } from 'symbol-art-parser';
```

:::info
Only the exports above are part of the public API. Other files in `dist/` are internal and may change without notice.
:::
