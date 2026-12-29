<div align="center">

# HagiCode

[![license](https://img.shields.io/badge/license-AGPL--3.0-ffd43b)](./LICENSE)
[![last commit](https://img.shields.io/github/last-commit/HagiCode-org/site)](https://github.com/HagiCode-org/site/commits/main)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fhagicode.com&label=website)](https://hagicode.com)

<p><strong>HagiCode is a product that combines an AI coding tool, a gamified feedback system, and a full development workspace into one platform.</strong></p>

<p>Use it to understand repositories, write proposals, break down tasks, modify code, organize commits, manage multiple repositories, and build a reusable knowledge base without leaving the same workspace.</p>

<p><strong>On Windows, get HagiCode from the Microsoft Store: install and subscribe there to stay on the latest version.</strong></p>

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

HagiCode for Windows is available on the Microsoft Store, the recommended way to start on Windows. Install and subscribe there to stay on the latest version, and use the official website at [hagicode.com](https://www.hagicode.com/) for downloads and product details.

| Preview | Product | What it is | Start here |
| --- | --- | --- | --- |
| <img src="./src/assets/img/readme-sync/workspace-overview.png" alt="HagiCode desktop workspace preview" width="280" /> | **HagiCode for Windows** | Recommended entry point for the desktop app on Windows: install and subscribe to stay on the latest version. | [Open Microsoft Store](https://apps.microsoft.com/detail/9N3PM0N3SVDW) · [Desktop downloads](https://www.hagicode.com/desktop/) |

## What HagiCode Is

HagiCode was not built to be another code chat box. It brings AI into the full software development process: understanding repositories, planning changes, implementing code, organizing commits, tracking knowledge, and keeping work reviewable from idea to archive.

![HagiCode workspace overview showing sessions, commit notes, and top-level actions in one integrated workspace.](./src/assets/img/readme-sync/workspace-overview.png)

## Core Capabilities

### 1. AI coding with optional OpenSpec proposals

For large or cross-repository work, HagiCode can gate the change behind a proposal before any file is touched. OpenSpec turns requests into scope, tasks, impact analysis, validation steps, and an execution trail that stays easy to review. Small jobs can go straight to an agent.

![HagiCode proposal session view showing workflow steps, execution results, and historical context.](./src/assets/img/readme-sync/open-spec-proposal-workflow.png)

### 2. Mainstream Agent CLIs

HagiCode supports Codex, Claude Code, GitHub Copilot, OpenCode, Hermes, Qoder, Kiro, Kimi, Antigravity, DeepAgents, CodeBuddy, Pi, OMP, Junie, DSH, and Grok Build, so teams can pick the CLI that fits each task.

### 3. A full development workspace, not just a chat pane

The workspace ties together the capabilities that usually end up scattered across separate tools:

- `MonoSpecs` for multi-repository inventory, scope, and coordination
- `Skills` for installable workflow extensions and trust-aware tooling
- `Vault` for reusable knowledge capture across projects
- `Super Commit` and `code-server` integration for finishing the job inside the same flow

<p align="center">
  <img src="./src/assets/img/readme-sync/monospecs-multi-repo.png" alt="MonoSpecs multi-repository status overview showing change status across multiple repositories." width="49%" />
  <img src="./src/assets/img/readme-sync/skills-gallery.png" alt="HagiCode Skills Gallery showing searchable installable skills and source filters." width="49%" />
</p>

<p align="center">
  <img src="./src/assets/img/readme-sync/vault-workspace.png" alt="Vault workspace showing reusable knowledge sources and workspace actions." width="100%" />
</p>

### 4. Gamified feedback that stays operationally useful

HagiCode treats achievements, daily reports, efficiency multipliers, token throughput, and themed interface feedback as part of the product, not cosmetic leftovers. The result is a workspace that keeps long-running AI work visible instead of flattening everything into one scrolling transcript.

![Achievement hall showing daily progress, milestone metrics, and long-term feedback surfaces.](./src/assets/img/readme-sync/gamified-feedback.png)

## Official Entry Points

- [Website](https://www.hagicode.com/) for the full product homepage
- [Product Overview](https://docs.hagicode.com/product-overview/) for the canonical public introduction
- [Desktop](https://www.hagicode.com/desktop/) for local-first installation and service management
- [Microsoft Store](https://apps.microsoft.com/detail/9N3PM0N3SVDW) to install and subscribe on Windows and stay on the latest version
- [Blog](https://docs.hagicode.com/blog/) for product updates and long-form posts

## Development

Requires Node.js 24 or newer and pnpm 12.16.1 (pinned in `package.json`; run `corepack enable` once).

```bash
pnpm install
pnpm run dev        # dev server on PORT_WEBSITE (default 31264)
pnpm run build      # production build into dist/
pnpm run test       # unit and script tests
pnpm run typecheck  # TypeScript check
pnpm run i18n:check # locale files and generated resources
```

The directory layout and the full command list are in [AGENTS.md](./AGENTS.md).

## License

This repository is released under the [GNU Affero General Public License v3.0 (AGPL-3.0)](./LICENSE).
