---
title: SymbolArt
description: SymbolArtクラスのdataとjsonアクセサー、静的なバージョン情報についてのリファレンスです。
---

# SymbolArt

`SymbolArt`クラスは、`*.sar`ファイルのバイナリーと[`SymbolArtData`](./types.md#symbolartdata)オブジェクトを相互に変換します。

```ts
import { SymbolArt } from 'symbol-art-parser';
// または、後方互換のため:
import SymbolArt from 'symbol-art-parser';
```

## コンストラクター {#constructor}

```ts
new SymbolArt();
```

空のインスタンスを作成します。一方のアクセサーを読み取る前に、`data`または`json`を代入してください。

## インスタンスプロパティ {#instance-properties}

### data

- **型：**`ArrayBufferLike`

バイナリーデータとしての`*.sar`ファイルです。

- **代入**：ヘッダーを検証し、ファイルを復号します。必要に応じて展開も行います。`*.sar`ファイルでない場合や不明なフラグの場合は`Error`をスローします。[エラー処理](../guide/usage/reading-files.md#error-handling)を参照してください。
- **取得**：暗号化された非圧縮の`*.sar`ファイルを返します。

```ts
sar.data = await file.arrayBuffer();
const bytes: ArrayBufferLike = sar.data;
```

### json

- **型：**[`SymbolArtData`](./types.md#symbolartdata)

JSONとしてのシンボルアートです。

- **取得**：現在のデータを解析し、アクセスのたびに新しいオブジェクトを返します。
- **代入**：オブジェクトをシリアライズします。その後`data`を読み取ると`*.sar`ファイルを取得できます。不明な`sound`は`Sound.None`として書き込まれます。

```ts
const json = sar.json;
json.name = 'Renamed';
sar.json = json;
```

## 静的プロパティ {#static-properties}

### version

- **型：**`string`

ライブラリのバージョンです（例：`0.7.1`）。

### build

- **型：**`string`

ライブラリのビルド日時です（ISO 8601形式の文字列）。

```ts
console.log(`symbol-art-parser ${SymbolArt.version} (${SymbolArt.build})`);
```
