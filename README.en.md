# @russian-flags/amur-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Amur Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Амурской_области) contains 10 cities. The package includes 10 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage



The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Belogorsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Belogorsk_(Amur_oblast).svg>) | <img src="./assets/belogorsk/index.svg" width="120" alt="Belogorsk"> | 548 bytes | `belogorsk` |
| [Blagoveshchensk](<https://commons.wikimedia.org/wiki/File:Flag_of_Blagoveshchensk.svg>) | <img src="./assets/blagoveshchensk/index.svg" width="120" alt="Blagoveshchensk"> | 1.27 KB | `blagoveshchensk` |
| [Zavitinsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Zavitinsky_rayon_(Amur_oblast).png>) | <img src="./assets/zavitinsk/index.svg" width="120" alt="Zavitinsk"> | 1.97 KB | `zavitinsk` |
| [Zeya](<https://commons.wikimedia.org/wiki/File:Flag_of_Zeya.svg>) | <img src="./assets/zeya/index.svg" width="120" alt="Zeya"> | 426 bytes | `zeya` |
| [Raychikhinsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Raychikhinsk_(Amur_oblast).svg>) | <img src="./assets/raychikhinsk/index.svg" width="120" alt="Raychikhinsk"> | 641 bytes | `raychikhinsk` |
| [Svobodny](<https://commons.wikimedia.org/wiki/File:Flag_of_Svobodny_(Amur_oblast).svg>) | <img src="./assets/svobodny/index.svg" width="120" alt="Svobodny"> | 283 bytes | `svobodny` |
| [Skovorodino](<https://commons.wikimedia.org/wiki/File:Flag_of_Skovorodinsky_rayon_(Amur_oblast).png>) | <img src="./assets/skovorodino/index.svg" width="120" alt="Skovorodino"> | 14.73 KB | `skovorodino` |
| [Tynda](<https://commons.wikimedia.org/wiki/File:Flag_of_Tynda_(Amur_oblast).png>) | <img src="./assets/tynda/index.svg" width="120" alt="Tynda"> | 833 bytes | `tynda` |
| [Tsiolkovsky](<https://commons.wikimedia.org/wiki/File:Флаг_Циолковского.png>) | <img src="./assets/tsiolkovsky/index.svg" width="120" alt="Tsiolkovsky"> | 636 bytes | `tsiolkovsky` |
| [Shimanovsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Shimanovsk.png>) | <img src="./assets/shimanovsk/index.svg" width="120" alt="Shimanovsk"> | 1.41 KB | `shimanovsk` |

## Features

- Metadata and SVG flags for 10 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/amur-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/amur-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/amur-oblast";

console.log(settlements[0]);
// {
//   "slug": "belogorsk",
//   "code": "BELOGORSK",
//   "nameRu": "Белогорск",
//   "nameEn": "Belogorsk",
//   "flagAlt": "Флаг муниципального образования город Белогорск",
//   "aliases": []
// }

const image = await loadFlag("belogorsk", {
  alt: "Flag of Belogorsk",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/amur-oblast/flags/belogorsk";
import svgUrl from "@russian-flags/amur-oblast/svg/belogorsk";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/amur-oblast/flags/belogorsk.svg";
import svgUrl from "@russian-flags/amur-oblast/svg/belogorsk.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/amur-oblast@0.1.0/dist/flags/belogorsk.svg" alt="Flag of Belogorsk" />
```

## City Lookup

Most functions accept:

- slug: `"shimanovsk"`;
- code: `"SHIMANOVSK"`;
- Russian name: `"Шимановск"`;
- English name: `"Shimanovsk"`;
- alias: `"Shimanovsk"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/amur-oblast";

console.log(settlements.length); // 10
console.log(settlementSlugs.includes("belogorsk")); // true

console.log(resolveSettlementSlug("BELOGORSK")); // "belogorsk"
console.log(resolveSettlementSlug("Белогорск")); // "belogorsk"
console.log(resolveSettlementSlug("SHIMANOVSK")); // "shimanovsk"
console.log(resolveSettlementSlug("Shimanovsk")); // "shimanovsk"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/amur-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("belogorsk");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/amur-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/amur-oblast>
- Issues: <https://github.com/russian-flags/amur-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
