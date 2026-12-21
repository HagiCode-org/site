# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Register

brand

## Users

HagiCode's public site serves developers, tech leads, indie teams, and self-hosted operators who are evaluating an AI coding workspace. They arrive from GitHub, docs, release notes, social posts, and search. They need to understand what HagiCode is, why it is different from code-chat tools, and which public entry point fits them: website, docs, desktop, or container.

## Product Purpose

The site is the public narrative and conversion surface for the HagiCode ecosystem. It should explain HagiCode as an operational workspace for directing several Agent sessions at once, across one or many repositories, then direct visitors to install it without flattening the product into a single slogan. Success means the system feels legible, credible, and worth exploring further.

## Positioning

HagiCode is a workspace for commanding several Agents in parallel. Models now finish long tasks on their own, so the bottleneck moves from "can it write this" to "how many things can I run and keep track of at once". HagiCode answers that: dispatch many sessions, see them all on one wall (Command View and the project x status matrix), answer only the questions that need you, then accept and commit with Super Commit. It works with the Agent CLIs and models people already use (16 supported), keeps running unattended through Cadence (triggers and gates that decide when a HagiTask runs) and Backlog, and treats several repositories as one project through MonoSpecs. Proposals are an optional gate for large or cross-repository changes, not the default path. This matches the Docs product overview (`repos/docs`, `product-overview.mdx`), which is the narrative authority; the site must not claim more than it says.

## Primary Action

Every top-of-page call to action means install HagiCode, on whichever platform the visitor uses: Microsoft Store on Windows, Desktop for Windows, macOS and Linux, or the container route. The hero shows the install paths side by side and does not rank one platform as the real one. Docs is a secondary link, never the primary button.

## Brand Personality

Operational, ambitious, lucid. The tone should feel technically confident, systems-minded, and energetic without sounding breathless or inflated. Visitors should come away with a sense that HagiCode is serious software for real development work, not a novelty AI wrapper.

## Anti-references

Do not make HagiCode look like a generic AI SaaS landing page built from soft cream blocks, stock 3D blobs, and interchangeable productivity copy. Do not lean on decorative glassmorphism, neon-for-neon's-sake cyberpunk, mascot-driven toy AI branding, or anonymous enterprise minimalism. Avoid the hero-metric template, and do not reduce the product story to "chat with your code."

## Evidence on Hand

Real product screenshots and the docs site (`repos/docs`) are the citable evidence. Do not fabricate customers, testimonials, benchmarks, usage metrics, pricing, or licensing claims; if proof is missing, leave it out rather than inventing it.

## Terminology

Use one name per concept on the homepage and let metaphors appear only as a one-off headline, never as the name of the thing.

- **Command View** (zh-CN 指挥视图): the screen that shows all sessions as live tiles. Not "the wall", "the board" or "the matrix" in body copy.
- **Session** (zh-CN 会话): one running Agent task. Not "lane" or "thread" in body copy.
- **Agent CLI**: the tool the visitor already uses (Claude Code, Codex, GitHub Copilot, ...). **Agent** alone means the running worker.
- **Super Commit**, **MonoSpecs**, **Vault**, **Backlog**: product names, never translated or paraphrased.
- **Install**: the verb of every top-of-page call to action. "Get started" and "Learn more" are not used for buttons; a secondary link names its destination ("Read the product overview").

## Design Principles

- Show systems, not slogans.
- Make complexity legible.
- Technical, not costume.
- One clear next step per surface.
- Motion must explain, not decorate.

## Accessibility & Inclusion

Meet WCAG AA contrast and focus requirements across supported themes. Respect `prefers-reduced-motion`, preserve keyboard navigation, and keep multilingual typography readable for Latin and CJK content on desktop and mobile. Do not rely on color alone for meaning, and keep the primary story understandable even on small screens.
