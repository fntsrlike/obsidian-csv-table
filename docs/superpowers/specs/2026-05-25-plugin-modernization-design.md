# CSV Table Plugin Modernization Design

## Goal

Bring this Obsidian plugin from its 2021 maintenance baseline to a
maintainable modern baseline while preserving the `csvtable` code block
feature and existing documented configuration syntax.

## Scope

The modernization is split into independently verifiable commits:

1. Correct existing CSV table behavior for `maxRows`, date casting, and
   CSV files with no data rows.
2. Normalize user-provided source paths and apply the plugin's table styling
   to rendered tables.
3. Adopt a current dependency and build baseline with a committed pnpm
   lockfile, modern CSV Parse imports, stricter TypeScript checking, and lint.
4. Refresh CI, release automation, and user-facing maintenance documentation.

No new table interaction features, settings UI, or expression language
changes are included.

## Behavior

`maxRows` limits the rendered rows after filtering, matching the README
description. CSV parser defaults include date casting, while explicit
`csvOptions` overrides continue to be respected. A header-only CSV renders an
empty table with its headings; an entirely empty CSV renders an empty table
without crashing.

The YAML `source` value remains a vault-root-relative path and is normalized
through Obsidian before lookup. Successful table renders receive the plugin
CSS class so styling is scoped and effective.

## Tooling And Release

The project will use the modern official Obsidian sample plugin baseline as
guidance: esbuild for bundling, current TypeScript and Obsidian type
definitions, explicit type checking, linting, and a reproducible pnpm
lockfile. CI runs installation, tests, lint/type checks, and build using a
supported Node release. Release automation publishes the files required by
Obsidian installations.

## Verification

Behavior changes are made test-first: each regression is introduced as a
failing Jest test before its implementation. Each product or tooling commit
must pass the relevant focused tests followed by the full test suite and
production build; tooling commits additionally run lint/type checking once
introduced. CI and documentation changes are verified through the same local
quality commands and inspection of the workflow configuration.
