# AGENTS.md

Single-page Next.js 15 (App Router) table converter app: paste/upload tabular data in 11 formats, edit it as a table, and export to any format. All client-side; no backend, no tests.

## Commands

- `pnpm dev` — dev server
- `pnpm lint` — eslint 9 + eslint-config-next (flat config in `eslint.config.mjs`, built with FlatCompat). Passes with 0 errors; 3 warnings remain in shadcn-generated files (`components/ui/chart.tsx`, `use-toast.ts` x2) — leave them.
- `pnpm exec tsc --noEmit` — typecheck. `pnpm build` also typechecks now (`typescript.ignoreBuildErrors` was removed from `next.config.mjs`), but tsc is faster for iteration.

## Toolchain

- pnpm 10 (workspace config is just an `allowBuilds` block). New native deps need `pnpm approve-builds` (currently approved: `sharp`, `unrs-resolver`).
- Tailwind v3 (`tailwind.config.ts`). Do not use v4 syntax/config.
- shadcn/ui (new-york), lucide icons, path alias `@/*` → repo root. Add shadcn components via `pnpm dlx shadcn@latest add ...`.

## Architecture

- The entire app is `app/page.tsx` (`"use client"`). Layout/theme in `app/layout.tsx`.
- Parsing: `hooks/useTableParsers.ts` — input text → `string[][]`. Errors toast and return `[]`.
- Output: `lib/formatGenerators.ts` — `generateOutput(format, string[][])`.
- Format registry: `lib/constants/formats.ts` (11 formats: csv, tsv, html, excel, markdown, latex, sql, json, yaml, xml, ascii). Adding a format means updating this file **plus** parsers, generators, `lib/constants/sampleData.ts`, and translations.
- i18n: `lib/i18n/translations.ts` (en/id, English default). All UI strings go through `t()` from `hooks/useLanguage.ts`; a missing key returns the key itself. Note: `useLanguage` always sets language to "en" on mount (ignores `navigator.language`).
- CSS: edit `app/globals.css`. `styles/globals.css` is a stale duplicate — do not touch.

## Conventions

- Existing comments in this codebase are in Japanese; match that when adding comments.
- Code style: no semicolons, double quotes, 2-space indent (default prettier), `@/` imports.
