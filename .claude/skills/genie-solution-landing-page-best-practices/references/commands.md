<!-- @mp-sentinel-generated generatorVersion=2.0.0 sourceIndexSchema=1.3 sourceIndexHash=5bba5ae645e32cbd agent=claude projectName=genie-solution-landing-page -->
## Project Profile: react-next

### Commands

Package manager: `npm`

```sh
npm run build  # next build --webpack
npm run dev  # next dev --webpack
npm run lint  # eslint
npm run start  # next start
```

### Module Ownership

Top-level directories and their responsibilities:

- `src/` - 31 source file(s)
- `(root)/` - 3 source file(s)

### Import Conventions

- **Runtime:** Node >= 20, ESM (`"type": "module"` in package.json).
- Internal imports **must** include the `.js` extension (NodeNext / ESM).
- Use `import type` for type-only imports (`verbatimModuleSyntax`).
- Built-in modules must use the `node:` prefix (e.g., `node:fs`, `node:path`).
- **Avoid `any`** - if unavoidable, isolate with a comment explaining why.
- Respect all strict `tsconfig.json` flags (`noUncheckedIndexedAccess`, `noImplicitReturns`, etc.).
- Respect `tsconfig.json` path aliases - do not bypass with relative traversals.

### Review Pitfalls

- **Server/Client boundary** - avoid server-only imports in client components; use `'use server'` / `'use client'` split.
- **Data fetching colocation** - keep data fetching close to consuming component; avoid prop-drill across >2 layers.
- **No direct DOM mutations** - use refs and effects, never `document.querySelector` outside isolated helpers.
- **Image optimization** - prefer `next/image` over `<img>`.
- **Bundle size vigilance** - new deps in page components can bloat route chunks; audit with `next bundle-analyzer`.