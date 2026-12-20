import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "belogorsk": () => import("./loaders/belogorsk.js") as Promise<FlagModule>,
  "blagoveshchensk": () => import("./loaders/blagoveshchensk.js") as Promise<FlagModule>,
  "zavitinsk": () => import("./loaders/zavitinsk.js") as Promise<FlagModule>,
  "zeya": () => import("./loaders/zeya.js") as Promise<FlagModule>,
  "raychikhinsk": () => import("./loaders/raychikhinsk.js") as Promise<FlagModule>,
  "svobodny": () => import("./loaders/svobodny.js") as Promise<FlagModule>,
  "skovorodino": () => import("./loaders/skovorodino.js") as Promise<FlagModule>,
  "tynda": () => import("./loaders/tynda.js") as Promise<FlagModule>,
  "tsiolkovsky": () => import("./loaders/tsiolkovsky.js") as Promise<FlagModule>,
  "shimanovsk": () => import("./loaders/shimanovsk.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
