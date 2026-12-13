---
title: File Format
description: Byte-level layout of the PSO2 Symbol Art *.sar file, including header, encryption, compression and layer bit fields.
---

# File Format

This page describes the `*.sar` file format as implemented by this library. You do not need it to use the library, but it helps when you work with the raw values in `SymbolArtData`.

## Overview

A `*.sar` file consists of a 4-byte header followed by an encrypted body:

1. The header is checked and removed.
2. The body is decrypted with Blowfish.
3. If the file is compressed, the body is XORed with `0x95` and decompressed.
4. The resulting payload is parsed into `SymbolArtData`.

## Header

| Offset | Size | Value                                        |
| ------ | ---- | -------------------------------------------- |
| 0      | 3    | Magic number `sar` (`0x73 0x61 0x72`)        |
| 3      | 1    | Flag: `0x84` compressed, `0x04` uncompressed |

## Encryption and compression

The body is encrypted with Blowfish using the 4-byte key `0x09 0x07 0xC1 0x2B`. Compressed files are additionally XORed byte by byte with `0x95` and compressed with an LZ77-style algorithm. When writing, this library always produces uncompressed files.

## Payload

All multi-byte values are little-endian.

| Size         | Type     | Field              |
| ------------ | -------- | ------------------ |
| 4            | `u32`    | `authorId`         |
| 1            | `u8`     | Number of layers   |
| 1            | `u8`     | `size.height`      |
| 1            | `u8`     | `size.width`       |
| 1            | `u8`     | `sound`            |
| 16 × layers  | -        | Layers (see below) |
| Rest of file | UTF-16LE | `name`             |

## Layer

Each layer is 16 bytes long.

| Size | Type     | Field                         |
| ---- | -------- | ----------------------------- |
| 2    | `u8` × 2 | `position.topLeft` (x, y)     |
| 2    | `u8` × 2 | `position.bottomLeft` (x, y)  |
| 2    | `u8` × 2 | `position.topRight` (x, y)    |
| 2    | `u8` × 2 | `position.bottomRight` (x, y) |
| 4    | `u32`    | Properties 1 (bit fields)     |
| 4    | `u32`    | Properties 2 (bit fields)     |

### Properties 1

| Bits  | Width | Field                                    |
| ----- | ----- | ---------------------------------------- |
| 0–5   | 6     | `r`                                      |
| 6–11  | 6     | `g`                                      |
| 12–17 | 6     | `b`                                      |
| 18–20 | 3     | `a`                                      |
| 21–30 | 10    | `symbol`                                 |
| 31    | 1     | Hidden flag (`isVisible` is its inverse) |

### Properties 2

| Bits  | Width | Field  |
| ----- | ----- | ------ |
| 0–5   | 6     | `x`    |
| 6–11  | 6     | `y`    |
| 12–17 | 6     | `z`    |
| 18–31 | 14    | Unused |

## References

- [saredit](https://github.com/HybridEidolon/saredit): The parsing in this library is based on this program.
- [Technical specification of Symbol Art Parser (Japanese)](https://qiita.com/logue/items/77b25ea2fdd713c64c2c)
