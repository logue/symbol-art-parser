# Symbol Art Parser

[English](README.md) | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/symbol-art-parser.svg)](https://www.npmjs.com/package/symbol-art-parser)
[![NPM Downloads](https://img.shields.io/npm/dm/symbol-art-parser.svg?style=flat)](https://www.npmjs.com/package/symbol-art-parser)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/symbol-art-parser/badge)](https://www.jsdelivr.com/package/npm/symbol-art-parser)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/symbol-art-parser/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/symbol-art-parser)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

PSO2: NGS のシンボルアートファイル（.sar）を解析・書き出しするための TypeScript 実装です。

このライブラリは SAR ファイルの解析とシリアライズのみを対象としており、描画・レンダリング機能は含まれません。

## デモ

- <https://logue.dev/symbol-art-parser/>

## インストール

```bash
pnpm add symbol-art-parser
```

## 使い方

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

後方互換のため、default export（`import SymbolArt from 'symbol-art-parser'`）も引き続き利用できます。

### ブラウザの `<script>`（UMD）

```html
<script src="https://cdn.jsdelivr.net/npm/symbol-art-parser/dist/index.umd.js"></script>
<script>
  const sar = new SymbolArt.SymbolArt();
</script>
```

## 対応環境

- Pure ESM パッケージです。Node.js 22 以降に対応します（CommonJS からは Node.js 22.12 以降の `require()`、または `import()` で読み込めます）。
- モダンブラウザおよびバンドラーに対応します。標準 API（`ArrayBuffer`、`DataView`、`TextDecoder`）のみを使用し、DOM や Node.js 組み込みモジュールには依存しません。
- UMD ビルド（`dist/index.umd.js`）は `<script>` タグでの利用専用です。

## データモデル

以下の型をパッケージから import できます（`SymbolArtData`、`Layer`、`Position`、`Sound`）。

- [src/types/SymbolArtData.ts](src/types/SymbolArtData.ts)
- [src/types/Layer.ts](src/types/Layer.ts)
- [schema.json](schema.json)

## 開発

```bash
pnpm install
pnpm run build
pnpm run test
pnpm run lint
```

このプロジェクトでは以下を使用しています。

- Rslib（ライブラリのビルド）
- Rsbuild（デモサイトのビルド）
- Rstest（テスト）
- Rspress（ドキュメントサイト）
- Rslint と Prettier（リンティングとフォーマット）

すべてのツールは `rstack.config.ts` で設定し、Rstack CLI（`rs`）から実行します。

## 参考

- [saredit](https://github.com/HybridEidolon/saredit) - 本プログラムの処理はこちらを参考にしています。
- [PSO2NGSのシンボルアートをパースするライブラリ「Symbol Art Parser」の技術仕様書](https://qiita.com/logue/items/77b25ea2fdd713c64c2c)

## ライセンス

[MIT](LICENSE)

&copy; 2022-2026 By Logue.

["PSO2: NGS"](https://ngs.pso2.com/) にて使用されている著作物（画像・データ・音声・テキスト等）の権利は、[株式会社セガ](https://sega.com/)またはそのライセンサーに帰属します。
