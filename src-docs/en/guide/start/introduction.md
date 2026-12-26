---
title: Introduction
description: What Symbol Art Parser does, what it does not do, and how a *.sar file maps to JSON.
---

# Introduction

Symbol Art Parser is a TypeScript library for reading and writing Symbol Art files (`*.sar`) from Phantasy Star Online 2: New Genesis (PSO2: NGS).

A `*.sar` file is encrypted and may be compressed. This library hides those details behind a single class, `SymbolArt`, so you only work with an `ArrayBuffer` on one side and a plain JSON object on the other.

## Features

- **Read**: Decrypt and decompress a `*.sar` file and get its author ID, name, size, sound effect and layers as JSON.
- **Write**: Build a valid `*.sar` file from JSON, for example after editing layers or the name.
- **Portable**: Pure ESM that only uses standard APIs (`ArrayBuffer`, `DataView`, `TextDecoder`). It runs in modern browsers, bundlers and Node.js 22 or later.
- **Typed**: The `SymbolArtData`, `Layer` and `Position` types and the `Sound` constants are exported, and a JSON Schema (`schema.json`) is included in the repository.

## Scope

This library only parses and serializes `*.sar` files. It does not render Symbol Arts and does not ship symbol images or sound files. To draw a Symbol Art, combine the layer data with your own rendering code; the [Playground](../../playground.mdx) is one example.

## Next steps

- [Getting Started](./getting-started.mdx): Install the package and convert your first file.
- [API Reference](../../api/index.md): Every exported class, constant and type.
