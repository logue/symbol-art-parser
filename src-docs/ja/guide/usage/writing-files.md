---
title: ファイルの書き出し
description: SymbolArtData形式のJSONを編集し、ブラウザーやNode.jsで*.sarファイルとして書き出す方法を説明します。
---

# ファイルの書き出し {#writing-files}

`*.sar`ファイルを作成するには、`SymbolArtData`オブジェクトを`SymbolArt#json`に代入し、`SymbolArt#data`を読み取ります。結果は暗号化された`*.sar`ファイルの`ArrayBuffer`です。

## シンボルアートの編集 {#editing-a-symbol-art}

既存のファイルから得たJSONを変更して書き戻せます。

```ts
import { SymbolArt, Sound } from 'symbol-art-parser';

const sar = new SymbolArt();
sar.data = await file.arrayBuffer();

const json = sar.json;
json.name = 'My Symbol Art';
json.sound = Sound.Joy;
// 最初のレイヤーを非表示にする
json.layers[0].isVisible = false;

sar.json = json;
const output = sar.data;
```

## ブラウザーで保存する {#saving-in-the-browser}

結果を`Blob`に包んでダウンロードします。

```ts
const blob = new Blob([sar.data], { type: 'application/octet-stream' });
const url = URL.createObjectURL(blob);

const link = document.createElement('a');
link.href = url;
link.download = 'symbol-art.sar';
link.click();

URL.revokeObjectURL(url);
```

## Node.jsで保存する {#saving-in-nodejs}

`node:fs`でバイト列を書き込みます。

```ts
import { writeFile } from 'node:fs/promises';

await writeFile('symbol-art.sar', new Uint8Array(sar.data));
```

## 注意事項 {#notes}

- ファイルは常に**非圧縮**（フラグ`0x04`）で書き出されます。このライブラリは圧縮・非圧縮のどちらのファイルも読み込めます。
- `sound`が[`Sound`](../../api/sound.md)のいずれの値でもない場合は、代わりに`Sound.None`が書き込まれます。
- 数値は各フィールドのビット幅に切り詰められます。たとえば、色チャンネルは下位6ビットのみが保持されます。ビット配置については[ファイル形式](../advanced/file-format.md)を参照してください。
