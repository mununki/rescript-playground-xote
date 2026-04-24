# ReScript Playground

A small browser playground for ReScript, built with ReScript, Xote, and Vite.

The app loads a vendored js_of_ocaml compiler bundle in the browser. Type ReScript
source on the left, then inspect compiler output tabs for parsetree, typedtree,
lambda, lam, and JavaScript.

Playground state is shareable through URL query parameters. Source code is encoded
in `code`; compiler settings use parameters such as `version` and `module`. If
`version` is absent, the app uses the latest stable vendored compiler, `v12.2.0`.
Oversized shared code is ignored: `code` is capped at 300KB encoded and 200KB
decoded source.

## Development

```sh
pnpm install
pnpm run dev
```

Open the Vite URL shown in the terminal.

## Build

```sh
pnpm run build
pnpm run preview
```

The production build is written to `dist/`.

## Compiler Bundles

Compiler bundles are stored under `public/playground-bundles`:

```txt
public/playground-bundles/v12.2.0/
public/playground-bundles/v13.0.0-alpha.3/
```

Each version has its own `compiler.js`, compiler builtins, and library metadata.
When a version is selected in the UI, the app loads that versioned bundle path.
