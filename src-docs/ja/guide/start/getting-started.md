---
title: クイックスタート
description: symbol-art-parserをインストールし、*.sarファイルとJSONを相互に変換する方法と対応環境を説明します。
---

# クイックスタート {#getting-started}

## インストール {#installation}

パッケージマネージャーでパッケージをインストールします。

```bash
pnpm add symbol-art-parser
```

## 基本的な使い方 {#basic-usage}

`SymbolArt`のインスタンスを作成し、`data`に`*.sar`ファイルの内容を渡して、`json`から結果を読み取ります。

```ts
import { SymbolArt, Sound, type SymbolArtData } from 'symbol-art-parser';

const sar = new SymbolArt();

// *.sar ファイルを読み込む（例: `<input type="file">` から得た `File`）
sar.data = await file.arrayBuffer();

// *.sar → JSON
const json: SymbolArtData = sar.json;
console.log(json.name, json.layers.length, json.sound === Sound.Joy);

// JSON → *.sar（非圧縮で書き出し）
sar.json = json;
const data: ArrayBufferLike = sar.data;
```

:::tip
後方互換のため、default export（`import SymbolArt from 'symbol-art-parser'`）も引き続き利用できます。新しいコードでは名前付きエクスポートを使用してください。
:::

## scriptタグで使う {#using-a-script-tag}

バンドラーを使わないページでは、CDNからUMDビルドを読み込みます。ライブラリはグローバル変数`SymbolArt`として公開され、クラスは`SymbolArt.SymbolArt`で参照できます。

```html
<script src="https://cdn.jsdelivr.net/npm/symbol-art-parser/dist/index.umd.js"></script>
<script>
  const sar = new SymbolArt.SymbolArt();
</script>
```

## 対応環境 {#supported-environments}

| 環境           | 対応                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| Node.js        | 22以降。CommonJSのプロジェクトからは、Node.js 22.12以降の`require()`、または`import()`で読み込めます。 |
| ブラウザー     | モダンブラウザー。DOM APIは不要です。                                                                  |
| バンドラー     | ES Modulesと`package.json#exports`に対応したバンドラー。                                               |
| `<script>`タグ | UMDビルド（`dist/index.umd.js`）のみ。                                                                 |

## 次のステップ {#next-steps}

- [ファイルの読み込み](../usage/reading-files.md)：ブラウザーやNode.jsで`*.sar`ファイルを読み込みます。
- [ファイルの書き出し](../usage/writing-files.md)：JSONを編集し、`*.sar`ファイルとして保存します。
