---
title: API概要
description: SymbolArtクラス、Sound定数、データ型など、symbol-art-parserがエクスポートするすべてのAPIの概要です。
overview: true
---

# API概要 {#api-overview}

パッケージのエントリーポイントは`symbol-art-parser`のひとつだけです。ここに挙げるものはすべてそこからエクスポートされています。

| エクスポート                   | 種類   | 説明                                                                            |
| ------------------------------ | ------ | ------------------------------------------------------------------------------- |
| [`SymbolArt`](./symbol-art.md) | クラス | `*.sar`のバイナリーデータとJSONを相互に変換します。default exportでもあります。 |
| [`Sound`](./sound.md)          | 定数   | 効果音のIDです。型としても使用できます。                                        |
| [`SymbolArtData`](./types.md)  | 型     | シンボルアートのJSON表現です。                                                  |
| [`Layer`](./types.md)          | 型     | シンボルアートの1つのレイヤーです。                                             |
| [`Position`](./types.md)       | 型     | レイヤーの四隅の座標です。                                                      |

```ts
import { SymbolArt, Sound, type Layer, type Position, type SymbolArtData } from 'symbol-art-parser';
```

:::info
公開APIは上記のエクスポートのみです。`dist/`内のその他のファイルは内部実装であり、予告なく変更される場合があります。
:::
