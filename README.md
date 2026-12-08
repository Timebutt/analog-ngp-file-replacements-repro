# Analog NGP: a `fileReplacements` target outside the tsconfig program is type-checked without that tsconfig

Minimal reproduction for `@analogjs/vite-plugin-angular` with `compilation: 'ngp'` and `typeChecker: 'tsrs'`.

```sh
pnpm install
pnpm build          # compilation: 'ngp'   → fails with TS2307 / TS2339 in environment.prod.ts
pnpm build:ngtsc    # compilation: 'ngtsc' → builds
```

- `tsconfig.json` follows the Nx layout: `files: []`, `include: []`, `references` to `tsconfig.app.json`.
- `tsconfig.app.json` (the one passed to Analog) has `files: ["src/main.ts"]` and `include: ["src/**/*.d.ts"]`: `environment.prod.ts` is not in the program.
- `fileReplacements` swaps `src/environments/environment.ts` for `src/environments/environment.prod.ts` in production.
- `environment.prod.ts` imports `@acme/env` (a `paths` alias from `tsconfig.base.json`) and reads `window.__env` (declared in `src/globals.d.ts`).

Adding `src/environments/environment.prod.ts` to `include` in `tsconfig.app.json` makes the NGP build pass.
