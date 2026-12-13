---
title: SymbolArt
description: Reference for the SymbolArt class, its data and json accessors and its static version information.
---

# SymbolArt

The `SymbolArt` class converts between the binary contents of a `*.sar` file and a [`SymbolArtData`](./types.md#symbolartdata) object.

```ts
import { SymbolArt } from 'symbol-art-parser';
// or, for backward compatibility:
import SymbolArt from 'symbol-art-parser';
```

## Constructor

```ts
new SymbolArt();
```

Creates an empty instance. Assign `data` or `json` before reading the other accessor.

## Instance properties

### data

- **Type:** `ArrayBufferLike`

The `*.sar` file as binary data.

- **Set**: Validates the header, then decrypts and, if needed, decompresses the file. Throws an `Error` if the data is not a `*.sar` file or has an unknown flag. See [Error handling](../guide/usage/reading-files.md#error-handling).
- **Get**: Returns an encrypted, uncompressed `*.sar` file.

```ts
sar.data = await file.arrayBuffer();
const bytes: ArrayBufferLike = sar.data;
```

### json

- **Type:** [`SymbolArtData`](./types.md#symbolartdata)

The Symbol Art as JSON.

- **Get**: Parses the current data and returns a new object on every access.
- **Set**: Serializes the object. Read `data` afterwards to get the `*.sar` file. An unknown `sound` is written as `Sound.None`.

```ts
const json = sar.json;
json.name = 'Renamed';
sar.json = json;
```

## Static properties

### version

- **Type:** `string`

The version of the library, for example `0.7.0`.

### build

- **Type:** `string`

The build date of the library as an ISO 8601 string.

```ts
console.log(`symbol-art-parser ${SymbolArt.version} (${SymbolArt.build})`);
```
