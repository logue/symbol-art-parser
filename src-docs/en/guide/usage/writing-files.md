---
title: Writing Files
description: Edit SymbolArtData JSON and serialize it back into a *.sar file in the browser or in Node.js.
---

# Writing Files

To create a `*.sar` file, assign a `SymbolArtData` object to `SymbolArt#json`, then read `SymbolArt#data`. The result is an encrypted `*.sar` file as an `ArrayBuffer`.

## Editing a Symbol Art

You can modify the JSON from an existing file and write it back:

```ts
import { SymbolArt, Sound } from 'symbol-art-parser';

const sar = new SymbolArt();
sar.data = await file.arrayBuffer();

const json = sar.json;
json.name = 'My Symbol Art';
json.sound = Sound.Joy;
// Hide the first layer.
json.layers[0].isVisible = false;

sar.json = json;
const output = sar.data;
```

## Saving in the browser

Wrap the result in a `Blob` and download it:

```ts
const blob = new Blob([sar.data], { type: 'application/octet-stream' });
const url = URL.createObjectURL(blob);

const link = document.createElement('a');
link.href = url;
link.download = 'symbol-art.sar';
link.click();

URL.revokeObjectURL(url);
```

## Saving in Node.js

Write the bytes with `node:fs`:

```ts
import { writeFile } from 'node:fs/promises';

await writeFile('symbol-art.sar', new Uint8Array(sar.data));
```

## Notes

- Files are always written **uncompressed** (flag `0x04`). This library reads both compressed and uncompressed files.
- If `sound` is not one of the values of [`Sound`](../../api/sound.md), `Sound.None` is written instead.
- Numbers are truncated to the bit width of each field. For example, color channels keep only their lower 6 bits. See [File Format](../advanced/file-format.md) for the bit layout.
