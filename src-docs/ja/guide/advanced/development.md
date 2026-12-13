---
title: 開発
description: symbol-art-parserリポジトリーのセットアップ、ビルドとテストの実行、Playgroundとドキュメントの開発について説明します。
---

# 開発 {#development}

## セットアップ {#setup}

リポジトリーではpnpmとNode.js 22以降を使用します。

```bash
git clone https://github.com/logue/symbol-art-parser.git
cd symbol-art-parser
pnpm install
```

## コマンド {#commands}

| コマンド              | 説明                                                           |
| --------------------- | -------------------------------------------------------------- |
| `pnpm run build`      | ライブラリを`dist/`にビルドします。                            |
| `pnpm run test`       | すべてのテストを1回実行します。                                |
| `pnpm run lint`       | すべてのコードをリント（自動修正あり）し、フォーマットします。 |
| `pnpm run dev`        | Playgroundの開発サーバーを起動します。                         |
| `pnpm run dev:docs`   | Playgroundをビルドし、ドキュメントサーバーを起動します。       |
| `pnpm run build:docs` | Playgroundとドキュメントサイトをビルドします。                 |

## プロジェクト構成 {#project-structure}

| ディレクトリー | ツール  | 内容                                 |
| -------------- | ------- | ------------------------------------ |
| `src/`         | Rslib   | ライブラリのソース（ESMとUMDビルド） |
| `src-demo/`    | Rsbuild | Playground                           |
| `src-docs/`    | Rspress | このドキュメントサイト               |

Rstest、Rslint、Prettierを含むすべてのツールは`rstack.config.ts`で設定し、Rstack CLI（`rs`）から実行します。

## コントリビュート {#contributing}

IssueやPull Requestは[GitHub](https://github.com/logue/symbol-art-parser)で受け付けています。コミットメッセージは[Conventional Commits](https://www.conventionalcommits.org/)に従います。
