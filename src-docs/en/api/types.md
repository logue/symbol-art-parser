---
title: Types
description: Reference for the SymbolArtData, Layer and Position types that describe the JSON form of a Symbol Art.
---

# Types

These types describe the object returned by `SymbolArt#json`. They are type-only exports:

```ts
import type { Layer, Position, SymbolArtData } from 'symbol-art-parser';
```

A JSON Schema with the same structure is available as [`schema.json`](https://github.com/logue/symbol-art-parser/blob/master/schema.json) in the repository.

## SymbolArtData

| Property   | Type                                | Description                                                                     |
| ---------- | ----------------------------------- | ------------------------------------------------------------------------------- |
| `authorId` | `number`                            | SEGA account ID of the author. IDs differ between Japanese and global accounts. |
| `name`     | `string`                            | Name of the Symbol Art.                                                         |
| `size`     | `{ height: number; width: number }` | Size of the Symbol Art.                                                         |
| `sound`    | [`Sound`](./sound.md)               | Sound effect ID.                                                                |
| `layers`   | [`Layer`](#layer)`[]`               | Layers, in the order stored in the file.                                        |

## Layer

| Property    | Type                    | Range   | Description                                |
| ----------- | ----------------------- | ------- | ------------------------------------------ |
| `symbol`    | `number`                | 10 bits | Symbol (part) ID.                          |
| `isVisible` | `boolean`               | -       | Whether the layer is visible.              |
| `position`  | [`Position`](#position) | -       | Corner coordinates of the symbol.          |
| `r`         | `number`                | 0–63    | Red channel.                               |
| `g`         | `number`                | 0–63    | Green channel.                             |
| `b`         | `number`                | 0–63    | Blue channel.                              |
| `a`         | `number`                | 0–7     | Opacity. `7` is fully opaque.              |
| `x`         | `number`                | 0–63    | Additional color value stored in the file. |
| `y`         | `number`                | 0–63    | Additional color value stored in the file. |
| `z`         | `number`                | 0–63    | Additional color value stored in the file. |

:::tip
The Playground converts a layer color to CSS as `rgba(r * 4, g * 4, b * 4, a / 7)`.
:::

## Position

Each corner is a pair of `x` and `y` coordinates in the range 0–255. Moving corners independently lets a symbol be scaled, rotated, flipped or skewed.

| Property      | Type                       | Description          |
| ------------- | -------------------------- | -------------------- |
| `topLeft`     | `{ x: number; y: number }` | Top-left corner.     |
| `bottomLeft`  | `{ x: number; y: number }` | Bottom-left corner.  |
| `topRight`    | `{ x: number; y: number }` | Top-right corner.    |
| `bottomRight` | `{ x: number; y: number }` | Bottom-right corner. |
