<div align="center">

# Kalki UI Hooks Docs

**Interactive documentation, live demos, and API reference for all 62 hooks in [`kalki-ui-hooks`](https://github.com/RaviTejaLadi/kalki-ui-hooks).**

Built exclusively with [`kalki-ui`](https://kalki-ui.vercel.app/) `3.2.3`, React 19, TypeScript, Vite 7, and Tailwind CSS v4.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669.svg)](./LICENSE)

</div>

---

## Features

- **Powered by `kalki-ui@3.2.3`** — Uses `kalki-ui` components (`Stepper`, `SectionHeader`, `Highlighter`, `Tabs`, `Table`, `Drawer`, `Card`, `Badge`, `Button`, `Link`, `LinkButton`, `Empty`, `ContentScrollable`, `DotSeparator`, `Heading`, `Paragraph`, `Text`, `Code`, `UnOrderedList`, `ScrollToTop`, `ErrorPage`, `Spinner`, `Box`, `Div`, `Stack`) plus `kalki-ui-toast` for clipboard feedback.
- **Interactive live demos for all 62 hooks** — Every hook page pairs a working preview inside an error-bounded `DemoFrame` with syntax-highlighted TSX source code.
- **Fast discovery & navigation** —
  - Clickable category filter pills (`All (62)` + all 12 categories)
  - Search by hook **name, description, category, or tags** with `Highlighter` match underlining
  - Keyboard shortcut (`/` or `Ctrl+K` / `Cmd+K`) to focus catalog search
  - Inline clear (`×`) buttons and helpful `Empty` states in both the catalog and sidebar
  - Auto-scrolling active link in the sidebar and automatic scroll-to-top on route changes
- **Developer-friendly hook pages** — One-click copyable import snippet, section jump pills (`Usage`, `Examples`, `API Reference`, `Dependencies`), structured `Parameters` and `Returns` tables, and Previous / Next navigation cards.
- **Light & dark themes** — Syncs with `prefers-color-scheme`, persists selection in `localStorage`, and switches CodeMirror themes (`githubLight` / `andromeda`) and `Toaster` appearance automatically.
- **Responsive layout** — Fixed desktop sidebar, opaque mobile `Drawer` navigation for both the top bar and hooks sidebar, and safe scroll/floating-button clearance on desktop and mobile.

---

## Tech Stack

| Layer | Package / Tool |
| --- | --- |
| Framework | `react` `^19.1.1`, `react-dom` `^19.1.1`, `react-router-dom` `^7.8.0` |
| UI Components | `kalki-ui` `^3.2.3`, `kalki-ui-toast` `^1.2.1` |
| Icons | `lucide-react` `^0.539.0` |
| Code Highlighting | `@uiw/react-codemirror`, `@codemirror/lang-*`, `andromeda` & `github` themes |
| Styling | `tailwindcss` `^4.1.12`, `@tailwindcss/vite`, `tw-animate-css` |
| Build & Tooling | `vite` `^7.1.2`, `@vitejs/plugin-react-swc`, `typescript` `~5.8.3`, `eslint` `^9.33.0`, `prettier` `^2.6.2` |

> `kalki-ui@3.2.3` does not ship form text inputs (`<input>`, `<textarea>`, `<form>`), icons, toast notifications, or a syntax-highlighted code editor, so native form inputs, `lucide-react`, `kalki-ui-toast`, and CodeMirror are used strictly for those slots.

---

## Getting Started

### Monorepo Development (Recommended)

When `kalki-ui-hooks` sits alongside this repository:

```text
kalki-ui-hooks-mono/
├── kalki-ui-hooks/
└── kalki-ui-hooks-docs/
```

`vite.config.ts` automatically detects `../kalki-ui-hooks/src/index.ts` and aliases `kalki-ui-hooks` to the local source so edits to hooks reflect live with HMR.

```bash
cd kalki-ui-hooks-docs
npm install
npm run dev
```

The dev server starts on **`http://localhost:1020`** and opens automatically in your browser.

### Standalone Install

```bash
npm install
npm run dev
```

> **Note:** Make sure the version of `kalki-ui-hooks` in `package.json` matches a published release containing all 62 hooks before building standalone (see [Deployment](#deployment)).

---

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `1020` |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run format` | Format JS/TS/TSX/JSON files with Prettier |

---

## Project Structure

```text
kalki-ui-hooks-docs/
├── public/                              # Favicons and web manifest
├── src/
│   ├── App.tsx                          # Router, RootLayout, Suspense, ScrollToTop
│   ├── main.tsx                         # App entry, ThemeProvider, Toaster
│   ├── index.css                        # Tailwind v4 + layered kalki-ui stylesheet & theme tokens
│   ├── components/
│   │   ├── CodeSnippet.tsx              # Copyable command/import snippet
│   │   ├── ErrorBoundary.tsx            # Runtime error boundary (used globally & per demo)
│   │   ├── Loading.tsx                  # Route suspense fallback
│   │   ├── NotFound.tsx                 # 404 ErrorPage
│   │   ├── SyntaxHighLighter.tsx        # Read-only CodeMirror block with copy button
│   │   ├── context/ThemeContext.tsx     # Light/dark mode provider & hook
│   │   ├── HooksPageComponents/         # HeaderSection, SectionTitle, APIReference, HookNavigationFooter
│   │   └── Layout/
│   │       ├── Footer/Footer.tsx
│   │       ├── HooksLayout/             # HooksLayout & HooksSidebar
│   │       └── TopBar/                  # TopBar, Logo, ThemeToggle
│   ├── data/
│   │   ├── hooksData.ts                 # Combines all categories + lookup helpers
│   │   └── categories/                  # Structured docs, examples, API tables, and tags (12 files/folders)
│   ├── demos/
│   │   ├── index.ts                     # Maps each hook path → live demo component (62 entries)
│   │   ├── source.ts                    # Displayed TSX snippet for each live demo (62 entries)
│   │   ├── DemoFrame.tsx                # Preview + SyntaxHighlighter frame
│   │   ├── ui.tsx                       # Shared DemoRow / DemoStack / DemoValue / DemoHint helpers
│   │   └── *.tsx                        # Category demo components
│   ├── lib/
│   │   ├── site.ts                      # URLs, package name, category badge variants
│   │   └── utils.ts                     # cn() helper
│   ├── pages/
│   │   ├── Home.tsx                     # Landing page
│   │   ├── HooksHomePage.tsx            # Searchable, filterable catalog of all 62 hooks
│   │   ├── HookDetail.tsx               # Individual hook documentation page
│   │   └── homePage/                    # HeroSection, InstallationSection, FeaturesSection, HooksSection
│   └── types/                           # HookAPI, HookData, HookExample types
├── vercel.json                          # SPA fallback rewrite to /index.html
├── vite.config.ts                       # Local kalki-ui-hooks alias & kalki-ui/styles.css alias
└── package.json
```

---

## CSS Layering Architecture

In [src/index.css](./src/index.css), `kalki-ui/styles.css` is imported inside a named CSS layer placed **below** Tailwind v4's `utilities` layer:

```css
@layer theme, base, kalki-ui, components, utilities;
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=IBM+Plex+Mono:wght@400;500&display=swap');
@import 'tailwindcss';
@import 'tw-animate-css';
@import 'kalki-ui/styles.css' layer(kalki-ui);
```

This guarantees that Tailwind responsive and override classes (such as `hidden`, `md:block`, `lg:flex`, `lg:hidden`, `sm:p-6`, `border-0`) always win over `kalki-ui`'s scoped `:where(.kalki-ui)` styles while keeping all `kalki-ui` tokens and dialog rules intact.

Use `overflow-x-clip` (rather than `overflow-x-hidden`) on ancestor wrappers around `position: sticky` bars so sticky positioning continues to track the viewport cleanly.

---

## Adding or Updating a Hook

To keep docs, demos, and source snippets in 100% parity with `kalki-ui-hooks`, update these four places:

1. **Docs metadata** — Add or update the `HookData` entry in `src/data/categories/<category>.ts` (with `name`, `path`, `description`, `usage`, `examples`, `api.parameters`, `api.returns`, `features`, and `tags`). Export new categories from `src/data/hooksData.ts`.
2. **Live demo** — Implement the interactive preview in `src/demos/<category>.tsx` using `kalki-ui` components and the helpers in `src/demos/ui.tsx`.
3. **Register demo** — Map `'<hook-path>': <DemoComponent>` in `src/demos/index.ts`.
4. **Demo source snippet** — Add the matching snippet under `'<hook-path>'` in `src/demos/source.ts`.

Then verify:

```bash
npm run build && npm run lint
```

---

## Deployment

`vercel.json` configures SPA routing by rewriting all paths to `/index.html`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

> **Before deploying standalone on Vercel:** `package.json` currently pins `"kalki-ui-hooks": "^1.0.5"`, while the published `1.0.5` package only exports `state-management` and `utility`. Publish `kalki-ui-hooks@1.1.0` (which exports all 62 hooks) to npm and bump `kalki-ui-hooks` in `package.json` to `^1.1.0` so remote builds without the sibling monorepo directory succeed.

---

## Troubleshooting

### `does not provide an export named 'Stepper'` (or another `kalki-ui` component)

After upgrading `kalki-ui`, Vite may serve a stale pre-bundled cache from `node_modules/.vite/deps/`. Stop the dev server, remove the cache, and restart:

```powershell
Remove-Item -Recurse -Force node_modules\.vite
npm run dev -- --force
```

Then hard-refresh the browser (`Ctrl+Shift+R`).

---

## Ecosystem

- **[kalki-ui](https://kalki-ui.vercel.app/)** — UI component library powering these docs
- **[kalki-ui-hooks](https://github.com/RaviTejaLadi/kalki-ui-hooks)** — Source repository for the hooks package
- **Author:** [Ravi Teja Ladi](https://ravitejaladi.vercel.app/)

## License

MIT © [Kalki UI](https://github.com/RaviTejaLadi/kalki-ui-hooks-docs)
