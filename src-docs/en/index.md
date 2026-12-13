---
title: Symbol Art Parser
description: TypeScript library that parses PSO2 NGS Symbol Art files (*.sar) into JSON and serializes JSON back into *.sar files.
pageType: home

hero:
  name: Symbol Art Parser
  text: Read and write PSO2 NGS Symbol Art files
  tagline: Convert *.sar files to JSON and back, in the browser or in Node.js.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/start/getting-started
    - theme: alt
      text: Playground
      link: /playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/symbol-art-parser
features:
  - title: Two-way conversion
    details: Decrypt and decompress a *.sar file into plain JSON, edit it, and write it back as a valid *.sar file.
    icon: 🔄
    link: /guide/usage/reading-files
  - title: Runs anywhere
    details: Pure ESM with no DOM or Node.js dependencies. Only ArrayBuffer, DataView and TextDecoder are used.
    icon: 🌐
    link: /guide/start/getting-started
  - title: Typed data model
    details: SymbolArtData, Layer and Position types plus a JSON Schema describe every field of a Symbol Art.
    icon: 🧩
    link: /api/types
  - title: Try it in the browser
    details: Drop a *.sar file into the Playground to inspect its layers, colors and sound effect.
    icon: 🎨
    link: /playground
---
