# CSV Table Plugin Modernization Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernize the CSV Table plugin while fixing documented behavior and preserving its public code-block syntax.

**Architecture:** Keep the small existing separation between plugin registration, CSV transformation, utilities, and rendering. Add regression coverage at the same unit boundaries, then update the build and release infrastructure around the unchanged feature surface.

**Tech Stack:** Obsidian plugin API, TypeScript, Jest/ts-jest, esbuild, pnpm, GitHub Actions

---

## Chunk 1: User-Facing Correctness

### Task 1: CSV Processing Behavior

**Files:**
- Modify: `src/csv_table.test.ts`
- Modify: `src/util.test.ts`
- Modify: `src/csv_table.ts`
- Modify: `src/util.ts`

- [ ] Add a failing test showing `maxRows` counts matching filtered rows.
- [ ] Run `pnpm test --runInBand src/util.test.ts` and confirm that test fails for the existing early cut-off.
- [ ] Move row limiting to apply to successful filtered results.
- [ ] Add failing tests for default date casting and CSV content without data rows.
- [ ] Run `pnpm test --runInBand src/csv_table.test.ts` and confirm expected failures.
- [ ] Pass `cast_date` through parser options and safely derive columns for empty results.
- [ ] Run `pnpm test --runInBand` and `pnpm run build`.
- [ ] Commit as `fix(csv): correct filtering and empty data handling`.

### Task 2: Source Path And Styled Render Output

**Files:**
- Modify: `src/main.ts`
- Modify: `src/render.ts`
- Modify: `src/render.test.ts` or add minimal DOM-capable test support if practical
- Modify: `styles.css`

- [ ] Add test coverage for rendered table class assignment where DOM testing is available.
- [ ] Run the focused test and confirm failure before implementation.
- [ ] Add the CSS class to successful table renders and reduce error styling that overwhelms note layouts.
- [ ] Normalize the YAML `source` path with Obsidian's `normalizePath`.
- [ ] Run `pnpm test --runInBand` and `pnpm run build`.
- [ ] Commit as `fix(plugin): normalize paths and style rendered tables`.

## Chunk 2: Maintenance Baseline

### Task 3: Dependencies And Build

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `.gitignore`
- Replace: `rollup.config.js` with `esbuild.config.mjs`
- Modify: `tsconfig.json`
- Modify: `jest.config.js`
- Modify: `src/csv_table.ts`
- Modify: TypeScript sources as required by strict type checks
- Create: `eslint.config.mjs`

- [ ] Update package scripts and dependencies toward the official sample plugin baseline while retaining Jest tests.
- [ ] Install dependencies with `pnpm install` and commit the resulting lockfile.
- [ ] Replace deprecated CSV Parse sync import with the current public module export.
- [ ] Enable modern type checking and repair type errors without changing feature behavior.
- [ ] Configure lint checks for TypeScript source.
- [ ] Run `pnpm test --runInBand`, `pnpm run lint`, and `pnpm run build`.
- [ ] Commit as `build: modernize plugin toolchain and dependencies`.

### Task 4: Automation And Documentation

**Files:**
- Modify: `.github/workflows/test.yml`
- Modify: `.github/workflows/release.yml`
- Modify: `README.md`
- Modify: `manifest.json` and `versions.json` only if the required minimum app version changes

- [ ] Update CI to supported actions, Node, pnpm install, test, lint, and build commands.
- [ ] Update release automation to build and publish required plugin artifacts through supported actions.
- [ ] Document supported source paths, corrected `maxRows` semantics, development commands, and maintenance status.
- [ ] Run `pnpm test --runInBand`, `pnpm run lint`, and `pnpm run build`.
- [ ] Commit as `ci: refresh plugin validation and release workflows` or split docs if it is independently meaningful.

## Chunk 3: Completion

### Task 5: Full Verification

**Files:**
- Inspect all changed files and git history.

- [ ] Run `pnpm test --runInBand`.
- [ ] Run `pnpm run lint`.
- [ ] Run `pnpm run build`.
- [ ] Review `git status --short --branch` and `git log --oneline`.
- [ ] Report the committed changes and any verification limitation requiring Obsidian UI testing.
