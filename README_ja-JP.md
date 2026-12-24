<div align="center">

# HagiCode

[![license](https://img.shields.io/badge/license-AGPL--3.0-ffd43b)](./LICENSE)
[![last commit](https://img.shields.io/github/last-commit/HagiCode-org/site)](https://github.com/HagiCode-org/site/commits/main)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fhagicode.com&label=website)](https://hagicode.com)

<p><strong>HagiCode は、AI コーディングツール、ゲーム化されたフィードバックシステム、そして完全な開発ワークスペースを 1 つのプラットフォームにまとめた製品です。</strong></p>

<p>リポジトリの理解、提案の作成、タスクの分解、コードの変更、コミットの整理、複数リポジトリの管理、そして再利用可能な知識の蓄積までを、同じワークスペースから行えます。</p>

<p><strong>Windows では Microsoft Store から HagiCode を入手してください。Store でインストールして購読すると、常に最新バージョンを利用できます。</strong></p>

<a href="https://www.hagicode.com/">Website</a>
·
<a href="https://docs.hagicode.com/product-overview/">Product Overview</a>
·
<a href="https://www.hagicode.com/desktop/">Desktop</a>
·
<a href="https://apps.microsoft.com/detail/9N3PM0N3SVDW">Microsoft Store</a>
·
<a href="https://docs.hagicode.com/blog/">Blog</a>

</div>

[English](./README.md) · [简体中文](./README_cn.md) · [繁體中文](./README_zh-Hant.md) · [日本語](./README_ja-JP.md) · [한국어](./README_ko-KR.md) · [Deutsch](./README_de-DE.md) · [Français](./README_fr-FR.md) · [Español](./README_es-ES.md) · [Português (Brasil)](./README_pt-BR.md) · [Русский](./README_ru-RU.md)

---

## Microsoft Store

HagiCode for Windows は Microsoft Store で提供されており、Windows で始めるための推奨の方法です。Store でインストールして購読すると最新バージョンを維持でき、ダウンロードや製品の詳細は公式サイト [hagicode.com](https://www.hagicode.com/) で確認できます。

| プレビュー | 製品 | 概要 | 開始先 |
| --- | --- | --- | --- |
| <img src="./src/assets/img/readme-sync/workspace-overview.png" alt="HagiCode desktop workspace preview" width="280" /> | **HagiCode for Windows** | Windows でのデスクトップアプリの推奨入口です。インストールして購読すると最新バージョンを維持できます。 | [Open Microsoft Store](https://apps.microsoft.com/detail/9N3PM0N3SVDW) · [Desktop downloads](https://www.hagicode.com/desktop/) |

## HagiCode とは

HagiCode は、単なるコード用チャットボックスとして作られたものではありません。AI をソフトウェア開発の全工程に持ち込み、リポジトリの理解、変更の計画、コード実装、コミット整理、知識の蓄積、そしてアイデアからアーカイブまでの流れ全体をレビュー可能な形で維持します。

![セッション、コミットメモ、主要アクションが統合された HagiCode ワークスペースの概要。](./src/assets/img/readme-sync/workspace-overview.png)

## 中核機能

### 1. AI コーディングと任意の OpenSpec 提案

大規模な作業や複数リポジトリにまたがる作業では、HagiCode はファイルに手を付ける前に提案で変更を承認制にできます。OpenSpec は依頼をスコープ、タスク、影響分析、検証手順、そしてレビューしやすい実行履歴に整理します。小さな作業はそのまま Agent に任せられます。

![ワークフローステップ、実行結果、履歴コンテキストを表示する HagiCode の提案セッション画面。](./src/assets/img/readme-sync/open-spec-proposal-workflow.png)

### 2. 主要 Agent CLI

HagiCode は Codex、Claude Code、GitHub Copilot、OpenCode、Hermes、QoderCLI、Kiro、Kimi、Antigravity、Grok Build、Pi、DeepAgents、Codebuddy をサポートします。チームは作業ごとに適した CLI を選べます。

### 3. チャットペインではなく、完全な開発ワークスペース

このワークスペースは、通常は別々のツールに散らばる機能を 1 つの流れにまとめます。

- `MonoSpecs` はマルチリポジトリの棚卸し、スコープ、調整を担当
- `Skills` はインストール可能なワークフロー拡張と信頼性を意識したツールを担当
- `Vault` はプロジェクトをまたいで再利用できる知識の蓄積を担当
- `Super Commit` と `code-server` 連携は、最後の仕上げまで同じ流れの中で完了できるようにします

<p align="center">
  <img src="./src/assets/img/readme-sync/monospecs-multi-repo.png" alt="複数リポジトリの変更状態を示す MonoSpecs の概要画面。" width="49%" />
  <img src="./src/assets/img/readme-sync/skills-gallery.png" alt="検索可能なインストール型スキルとソースフィルターを表示する HagiCode Skills Gallery。" width="49%" />
</p>

<p align="center">
  <img src="./src/assets/img/readme-sync/vault-workspace.png" alt="再利用可能な知識ソースとワークスペース操作を表示する Vault ワークスペース。" width="100%" />
</p>

### 4. 実務に役立つゲーム化フィードバック

HagiCode は、実績、日次レポート、効率倍率、トークン処理量、テーマ化された UI フィードバックを装飾ではなく製品機能として扱います。その結果、長時間走る AI 作業を見えるまま保てるワークスペースになり、すべてが無限スクロールのチャットに押し込まれることがありません。

![日々の進捗、マイルストーン指標、長期的なフィードバックを表示する実績ホール。](./src/assets/img/readme-sync/gamified-feedback.png)

## 公式エントリーポイント

- [Website](https://www.hagicode.com/) で製品サイト全体を見る
- [Product Overview](https://docs.hagicode.com/product-overview/) で公式の公開製品紹介を見る
- [Desktop](https://www.hagicode.com/desktop/) でローカルファーストの導入とサービス管理を見る
- [Microsoft Store](https://apps.microsoft.com/detail/9N3PM0N3SVDW) は Windows でインストールして購読し、最新バージョンを維持するための入口
- [Blog](https://docs.hagicode.com/blog/) で製品更新と長文記事を見る

## ライセンス

このリポジトリは [GNU Affero General Public License v3.0 (AGPL-3.0)](./LICENSE) の下で公開されています。
