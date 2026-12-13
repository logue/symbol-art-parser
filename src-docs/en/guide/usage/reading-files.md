---
title: Reading Files
description: Load a *.sar file in the browser or in Node.js and convert it to SymbolArtData JSON.
---

# Reading Files

To read a `*.sar` file, assign its contents as an `ArrayBuffer` to `SymbolArt#data`, then read `SymbolArt#json`.

## In the browser

Use the `File` object from an `<input type="file">` element:

```ts
import { SymbolArt } from 'symbol-art-parser';

const input = document.querySelector<HTMLInputElement>('input[type="file"]');

input?.addEventListener('change', async () => {
  const file = input.files?.[0];
  if (!file) return;

  const sar = new SymbolArt();
  sar.data = await file.arrayBuffer();
  console.log(sar.json);
});
```

## In Node.js

A Node.js `Buffer` can share its memory with other buffers, so copy exactly the bytes of the file into a new `ArrayBuffer`:

```ts
import { readFile } from 'node:fs/promises';
import { SymbolArt } from 'symbol-art-parser';

const buffer = await readFile('example.sar');

const sar = new SymbolArt();
sar.data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
console.log(sar.json);
```

:::warning
Passing `buffer.buffer` directly may include unrelated bytes from Node.js's shared memory pool, and the file will not be recognized.
:::

## Error handling

Setting `data` throws an `Error` when the input is not a Symbol Art file:

| Message                             | Cause                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `[SymbolArt.data] not a SAR file`   | The file is shorter than 4 bytes or does not start with `sar`.         |
| `[SymbolArt.data] invalid flag <n>` | The 4th byte is neither `0x84` (compressed) nor `0x04` (uncompressed). |

```ts
try {
  sar.data = await file.arrayBuffer();
} catch (error) {
  console.error('This is not a Symbol Art file.', error);
}
```

## Reading the result

`SymbolArt#json` returns a `SymbolArtData` object. See [Types](../../api/types.md) for every field. For example, to find the name of the sound effect:

```ts
import { Sound } from 'symbol-art-parser';

const json = sar.json;
const soundName = Object.keys(Sound).find(key => Sound[key] === json.sound);
console.log(`${json.name}: ${json.layers.length} layers, sound ${soundName ?? 'unknown'}`);
```
