---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.0.0"
  argument-hint: <file-or-pattern>
  local-modification: "Reads the pinned, reviewed guidelines.md instead of fetching remote instructions on every run. See .claude/skills/SOURCES.md."
---

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the pinned guidelines in `guidelines.md` (same folder as this file)
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

This project pins a reviewed snapshot instead of fetching it on each run:

- Local file: `guidelines.md`
- Upstream: `https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`
- Pinned commit: `434b7f91364665f2f733b310ec54809bf8f37937` (2026-10-05), MIT license in `LICENSE`

To refresh, download the upstream file, review the diff by hand, and only then replace `guidelines.md` and update the pinned commit here and in `.claude/skills/SOURCES.md`.

## CrossDock AI overrides

`crossdock-design` wins on brand voice. In particular, ignore the upstream rule "Title Case for headings/buttons": CrossDock uses sentence case in English and Spanish ("Book a demo", "Agendar una demo").

## Usage

When a user provides a file or pattern argument:
1. Read `guidelines.md`
2. Read the specified files
3. Apply all rules from the guidelines, with the overrides above
4. Output findings using the format specified in the guidelines

If no files specified, ask the user which files to review.
