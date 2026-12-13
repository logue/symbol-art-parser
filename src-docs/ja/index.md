---
title: Symbol Art Parser
description: PSO2 NGSのシンボルアートファイル（*.sar）をJSONに変換し、JSONから*.sarファイルを書き出すTypeScriptライブラリです。
pageType: home

hero:
  name: Symbol Art Parser
  text: PSO2 NGSのシンボルアートを読み書き
  tagline: ブラウザーでもNode.jsでも、*.sarファイルとJSONを相互に変換できます。
  actions:
    - theme: brand
      text: はじめる
      link: /ja/guide/start/getting-started
    - theme: alt
      text: Playground
      link: /ja/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/symbol-art-parser
features:
  - title: 双方向の変換
    details: '*.sarファイルを復号・展開してJSONにし、編集したJSONを有効な*.sarファイルとして書き出せます。'
    icon: 🔄
    link: /ja/guide/usage/reading-files
  - title: どこでも動作
    details: DOMやNode.jsに依存しないPure ESMです。使用するのはArrayBuffer、DataView、TextDecoderのみです。
    icon: 🌐
    link: /ja/guide/start/getting-started
  - title: 型付きのデータモデル
    details: SymbolArtData、Layer、Positionの型とJSON Schemaで、シンボルアートのすべてのフィールドを表します。
    icon: 🧩
    link: /ja/api/types
  - title: ブラウザーで試す
    details: Playgroundに*.sarファイルを読み込むと、レイヤー、色、効果音を確認できます。
    icon: 🎨
    link: /ja/playground
---
