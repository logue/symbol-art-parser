---
title: はじめに
description: Symbol Art Parserでできること、できないこと、*.sarファイルとJSONの対応について説明します。
---

# はじめに {#introduction}

Symbol Art Parserは、ファンタシースターオンライン2 ニュージェネシス（PSO2: NGS）のシンボルアートファイル（`*.sar`）を読み書きするためのTypeScriptライブラリです。

`*.sar`ファイルは暗号化されており、圧縮されている場合もあります。このライブラリはそれらの詳細を`SymbolArt`クラスひとつに隠蔽しているため、一方は`ArrayBuffer`、もう一方は通常のJSONオブジェクトとして扱うだけで済みます。

## 特長 {#features}

- **読み込み**：`*.sar`ファイルを復号・展開し、作者ID、名前、サイズ、効果音、レイヤーをJSONとして取得できます。
- **書き出し**：レイヤーや名前を編集したJSONなどから、有効な`*.sar`ファイルを作成できます。
- **移植性**：標準API（`ArrayBuffer`、`DataView`、`TextDecoder`）のみを使用するPure ESMです。モダンブラウザー、バンドラー、Node.js 22以降で動作します。
- **型定義**：`SymbolArtData`、`Layer`、`Position`の型と`Sound`定数をエクスポートしており、リポジトリーにはJSON Schema（`schema.json`）も含まれています。

## 対象範囲 {#scope}

このライブラリは`*.sar`ファイルの解析とシリアライズのみを行います。シンボルアートの描画は行わず、シンボル画像や効果音ファイルも同梱していません。シンボルアートを描画するには、レイヤーデータと独自の描画処理を組み合わせてください。[Playground](../../playground.mdx)はその一例です。

## 次のステップ {#next-steps}

- [クイックスタート](./getting-started.mdx)：パッケージをインストールし、最初のファイルを変換します。
- [APIリファレンス](../../api/index.md)：エクスポートされているすべてのクラス、定数、型を説明します。
