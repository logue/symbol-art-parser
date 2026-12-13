---
title: Sound
description: Reference for the Sound constants, which map sound effect names to the IDs stored in a Symbol Art.
---

# Sound

`Sound` maps the names of the sound effects played when a Symbol Art is shown to the numeric IDs stored in `SymbolArtData#sound`. `Sound` is also a type that represents one of these IDs.

```ts
import { Sound } from 'symbol-art-parser';

if (sar.json.sound === Sound.Joy) {
  // ...
}
```

## Values

| Name        | ID   |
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

## Looking up a name

To get the name from an ID, search the entries:

```ts
const name = Object.keys(Sound).find(key => Sound[key] === json.sound);
```
