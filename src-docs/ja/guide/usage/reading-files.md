---
title: ファイルの読み込み
description: ブラウザーやNode.jsで*.sarファイルを読み込み、SymbolArtData形式のJSONに変換する方法を説明します。
---

# ファイルの読み込み {#reading-files}

`*.sar`ファイルを読み込むには、その内容を`ArrayBuffer`として`SymbolArt#data`に代入し、`SymbolArt#json`を読み取ります。

## ブラウザーの場合 {#in-the-browser}

`<input type="file">`要素から得た`File`オブジェクトを使用します。

```ts
import { SymbolArt } from 'symbol-art-parser';

const input = document.querySelector<HTMLInputElement>('input[type="file"]');

input?.addEventListener('change', async () => {
  const file = input.files?.[0];
  if (!file) return;

  const sar = new SymbolArt();
  sar.data = await file.arrayBuffer();
  console.log(sar.json);
});
```

## Node.jsの場合 {#in-nodejs}

Node.jsの`Buffer`は他のバッファーとメモリーを共有している場合があるため、ファイルのバイト列だけを新しい`ArrayBuffer`にコピーします。

```ts
import { readFile } from 'node:fs/promises';
import { SymbolArt } from 'symbol-art-parser';

const buffer = await readFile('example.sar');

const sar = new SymbolArt();
sar.data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
console.log(sar.json);
```

:::warning
`buffer.buffer`をそのまま渡すと、Node.jsの共有メモリープールにある無関係なバイトが含まれ、ファイルとして認識されない場合があります。
:::

## エラー処理 {#error-handling}

入力がシンボルアートファイルでない場合、`data`への代入時に`Error`がスローされます。

| メッセージ                          | 原因                                                          |
| ----------------------------------- | ------------------------------------------------------------- |
| `[SymbolArt.data] not a SAR file`   | ファイルが4バイト未満であるか、`sar`で始まっていません。      |
| `[SymbolArt.data] invalid flag <n>` | 4バイト目が`0x84`（圧縮）でも`0x04`（非圧縮）でもありません。 |

```ts
try {
  sar.data = await file.arrayBuffer();
} catch (error) {
  console.error('シンボルアートファイルではありません。', error);
}
```

## 結果の読み取り {#reading-the-result}

`SymbolArt#json`は`SymbolArtData`オブジェクトを返します。各フィールドについては[型](../../api/types.md)を参照してください。たとえば、効果音の名前は次のように取得できます。

```ts
import { Sound } from 'symbol-art-parser';

const json = sar.json;
const soundName = Object.keys(Sound).find(key => Sound[key] === json.sound);
console.log(`${json.name}: ${json.layers.length} layers, sound ${soundName ?? 'unknown'}`);
```
