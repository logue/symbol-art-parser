---
title: Sound
description: 効果音の名前とシンボルアートに保存されるIDを対応付けるSound定数のリファレンスです。
---

# Sound

`Sound`は、シンボルアートの表示時に再生される効果音の名前と、`SymbolArtData#sound`に保存される数値IDを対応付けます。`Sound`は、これらのIDのいずれかを表す型でもあります。

```ts
import { Sound } from 'symbol-art-parser';

if (sar.json.sound === Sound.Joy) {
  // ...
}
```

## 値 {#values}

| 名前        | ID   |
| ----------- | ---- |
| `None`      | `1`  |
| `Normal`    | `2`  |
| `Joy`       | `3`  |
| `Anger`     | `4`  |
| `Sorrow`    | `5`  |
| `Anxiety`   | `6`  |
| `Surprised` | `7`  |
| `Doubt`     | `8`  |
| `Whistle`   | `9`  |
| `Shy`       | `10` |
| `Success`   | `11` |

## 名前の取得 {#looking-up-a-name}

IDから名前を取得するには、エントリーを検索します。

```ts
const name = Object.keys(Sound).find(key => Sound[key] === json.sound);
```
