# AGENTS.md

## Purpose

`@manafishrov/ui` — opinionated SolidJS + Tailwind component library used by
the Manafish app. Bun workspace with `lib` (the package) and `docs` (preview
site).

## Stack

- Bun + TypeScript, Vite, SolidJS
- Tailwind v4, oxlint, oxfmt
- Nix flake for the dev shell (Git for install hooks, Bun, and Node.js 26/npm)
- semantic-release (automated publishing)

## Foundations

The library is a thin styled layer over a few primitive sources. Match these
when adding components — don't reinvent behaviour that already exists:

- **`@ark-ui/solid`** — headless, accessible primitives (state machines,
  ARIA, focus management). Most components in `packages/lib/src/components/`
  are styled wrappers around an Ark primitive (Accordion, Combobox, Dialog,
  Menu, Select, Slider, Tabs, TagsInput, Tooltip, TreeView, …). Reach for
  Ark first; only build from scratch if no primitive fits.
- **`tailwind-variants`** — variant API for component styling. Used for all
  variant/size/state combinations, and class merging through its `cn` helper
  (v4 ships its own merge tables; don't add `tailwind-merge` beside it).
- **`tw-animate-css`** — animation utilities for Tailwind v4.
- **`@tanstack/solid-form`** — backs the `form` export.
- **`@tanstack/solid-router`** — backs the `link` export.
- **`unplugin-icons` + `@iconify-json/material-symbols`** — icon set used
  across components.
- **Fonts**: self-hosted through `theme.css`. Before changing typefaces or their
  roles, read the design foundations in `README.md`, including the Manafish wordmark.
- **`packages/lib/src/primitives/`** — internal building blocks shared
  across components. New cross-component logic belongs here, not duplicated
  in component files. `fieldErrors.ts` normalizes unknown validator output to
  deduplicated string messages; covered in `tests/fieldErrors.test.ts`.

## Structure

- `packages/lib/` — published library (`@manafishrov/ui`)
  - `src/components/` — public components (one file per component, plus
    folders for multi-file ones: `form/`, `marquee/`, `sidebar/`,
    `toaster/`)
  - `src/primitives/` — internal helpers shared across components
  - `src/Theme.tsx`, `src/Locale.tsx` — providers re-exported from
    `index.ts`
  - `src/theme.css` — Tailwind layer + design tokens (exported as
    `@manafishrov/ui/theme`)
- `packages/docs/` — Vite docs/preview site
- `scripts/verifyNpmPublisher.ts` — credential-safe trusted-publisher preflight;
  mocked exchange and failure cases are covered in `tests/npmPublisher.test.ts`
- Peer deps consumers must install: `solid-js`, `tailwindcss`,
  `@tanstack/solid-router`, `@tanstack/solid-form`, `unplugin-icons`,
  `@iconify-json/material-symbols`

## Commands

- Install: `bun install`
- Dev (docs): `bun run dev`
- Build everything: `bun run build` (`build:lib`, `build:docs`)
- Preview docs: `bun run preview`

### Quality (must pass before considering work done)

```sh
bun run build:lib      # emit the public JS, declarations and CSS checked by tests
bun run fmt:check
bun run lint           # oxlint, --deny-warnings, type-aware
bun run test           # Bun cookie, icon, field-error, Theme, exit-animation, toggle, export and publisher regressions
```

TypeScript Language Server 6 requires Node >=22.22.2; the dev shell supplies 26.
Native TypeScript 7 has no legacy tsserver. Set the editor's
`initializationOptions.tsserver.path` to the installed JavaScript compatibility
server; resolve its absolute path from the repository root with:

```sh
node -p "require.resolve('@typescript/old/lib/tsserver.js', {paths: [require.resolve('@typescript/typescript6')]})"
```

Re-resolve this version-specific path after dependency updates.
Do not rely on the default fallback: Bun's hoisting layout can select TypeScript 7
instead. When updating the server or shell, smoke-test configured LSP initialize,
TSX diagnostics/completion, and shutdown, and verify the reported server version.

Auto-fix variants: `fmt`, `lint:fix`. Exercise visual changes via the docs
site. Keep tests in `tests/`, outside the published library source.

## Rules

- Library code stays in `packages/lib/src/`. Don't put runtime logic in `docs`.
- Keep peer deps as peer deps; don't bundle them.
- Match existing component patterns and Tailwind conventions.
- Use strict types; never `as any`, `@ts-ignore`, or `@ts-expect-error`.
- Don't add dependencies without reason.
- Don't push without being asked. Pushing to `main` _is_ releasing (see
  below).

## Releases

Releases for `@manafishrov/ui` are **fully automated**.

- `.github/workflows/release.yaml` runs on every push to `main` and invokes
  `semantic-release` from `packages/lib/`. It analyses Conventional Commits
  since the last tag, decides the version bump, writes
  `packages/lib/package.json`, publishes to npm with provenance, creates the
  GitHub release, and deploys the docs to GitHub Pages.
- For actual releases, before tagging, semantic-release verifies npm >=11.5.1,
  GitHub OIDC and npm token exchange. No-release pushes skip the exchange.
  This preflight never writes or prints tokens; npm still handles publication.
- **Don't hand-edit `packages/lib/package.json`'s `version`** — semantic-
  release owns it.
- Therefore: commit messages drive releases. `feat:` → minor, `fix:` →
  patch, `BREAKING CHANGE:` in the body or `!` after the type → major.
  `chore:`/`docs:`/`refactor:` → no release.
- Don't tag manually. Don't push without being asked — every push to `main`
  may publish.

## Commits

Conventional Commits, focused on **why**.

```
<type>(<scope>): <subject>

[body explaining why, ~72 char wrap]
```

- Types: `feat`, `fix`, `refactor`, `perf`, `docs`, `chore`, `ci`, `build`,
  `revert`. `chore(deps)` reserved for Renovate.
- Scopes: `lib`, `docs`, `theme`, `flake`, `ci`, or a component name.
- Subject: imperative, lowercase, ≤72 chars, no period.

## Keep this file useful

If you add a workspace package, change scripts, add tests, or alter the
quality gates — update this file in the same commit.
