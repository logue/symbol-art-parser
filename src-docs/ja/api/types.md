---
title: 型
description: シンボルアートのJSON表現を表すSymbolArtData、Layer、Position型のリファレンスです。
---

# 型 {#types}

これらの型は`SymbolArt#json`が返すオブジェクトを表します。型のみのエクスポートです。

```ts
import type { Layer, Position, SymbolArtData } from 'symbol-art-parser';
```

同じ構造のJSON Schemaが、リポジトリーの[`schema.json`](https://github.com/logue/symbol-art-parser/blob/master/schema.json)として用意されています。

## SymbolArtData {#symbolartdata}

| プロパティ | 型                                  | 説明                                                                    |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------- |
| `authorId` | `number`                            | 作者のSEGA IDです。日本版とグローバル版のアカウントではIDが異なります。 |
| `name`     | `string`                            | シンボルアートの名前です。                                              |
| `size`     | `{ height: number; width: number }` | シンボルアートのサイズです。                                            |
| `sound`    | [`Sound`](./sound.md)               | 効果音のIDです。                                                        |
| `layers`   | [`Layer`](#layer)`[]`               | レイヤーです。ファイルに保存されている順に並びます。                    |

## Layer {#layer}

| プロパティ  | 型                      | 範囲     | 説明                                        |
| ----------- | ----------------------- | -------- | ------------------------------------------- |
| `symbol`    | `number`                | 10ビット | シンボル（パーツ）のIDです。                |
| `isVisible` | `boolean`               | -        | レイヤーが表示されているかどうかです。      |
| `position`  | [`Position`](#position) | -        | シンボルの四隅の座標です。                  |
| `r`         | `number`                | 0–63     | 赤チャンネルです。                          |
| `g`         | `number`                | 0–63     | 緑チャンネルです。                          |
| `b`         | `number`                | 0–63     | 青チャンネルです。                          |
| `a`         | `number`                | 0–7      | 不透明度です。`7`で完全に不透明になります。 |
| `x`         | `number`                | 0–63     | ファイルに保存されている追加の色の値です。  |
| `y`         | `number`                | 0–63     | ファイルに保存されている追加の色の値です。  |
| `z`         | `number`                | 0–63     | ファイルに保存されている追加の色の値です。  |

:::tip
Playgroundでは、レイヤーの色を`rgba(r * 4, g * 4, b * 4, a / 7)`としてCSSに変換しています。
:::

## Position {#position}

各頂点は0–255の範囲の`x`座標と`y`座標の組です。各頂点を個別に動かすことで、シンボルの拡大・縮小、回転、反転、変形ができます。

| プロパティ    | 型                         | 説明             |
| ------------- | -------------------------- | ---------------- |
| `topLeft`     | `{ x: number; y: number }` | 左上の頂点です。 |
| `bottomLeft`  | `{ x: number; y: number }` | 左下の頂点です。 |
| `topRight`    | `{ x: number; y: number }` | 右上の頂点です。 |
| `bottomRight` | `{ x: number; y: number }` | 右下の頂点です。 |
