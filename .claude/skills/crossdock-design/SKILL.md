---
name: crossdock-design
description: Use this skill to design or build any page, section, mock or asset for CrossDock AI (cross-dock.ai, agentes de IA para operaciones logísticas B2B), either for production in this Next.js repo or for throwaway prototypes/mocks. The live home page is the reference; contains the design guidelines, tokens, type, fonts, logo, and the catalog of house components to reuse.
user-invocable: true
---

Read the readme.md file within this skill, and explore the other available files.
If working on production code in this repo, read `NUEVA-PAGINA.md` and follow it: reuse `ProtoHeader`, `ProtoFooter` and the `--rt-*` tokens under `.dx.dx-route`.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), link `styles.css` from this skill (or inline it), copy assets out of `assets/`, and create static HTML files that use the tokens in `tokens/colors.css`.
If the user invokes this skill without any other guidance, ask them what page or section they want to build, ask a few questions (audience, goal, CTA, bilingual copy), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key facts: B2B logistics; indigo `#1C2A58` as the brand surface, paper `#F7F8FB` and ink `#111932` for reading, and **one** accent, yellow `#F6D364` (lime and the old palettes are retired); Geist for everything; heavy, tight headings ending in a period (weight 650-720, `letter-spacing` -.04 to -.07em); the road with three stops is the brand's one graphic; solid 1.5px ink borders on cards, radius 6-16px, hard offset shadows only, no gradients or stock photos; 12px minimum text; every CTA carries the `Arrow` icon; house icons only (`components/icons.tsx`); bilingual EN/ES (Colombian Spanish, "tú") on every page.
