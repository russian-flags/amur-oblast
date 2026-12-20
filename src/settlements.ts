import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "belogorsk",
    "code": "BELOGORSK",
    "nameRu": "Белогорск",
    "nameEn": "Belogorsk",
    "aliases": []
  },
  {
    "slug": "blagoveshchensk",
    "code": "BLAGOVESHCHENSK",
    "nameRu": "Благовещенск",
    "nameEn": "Blagoveshchensk",
    "aliases": []
  },
  {
    "slug": "zavitinsk",
    "code": "ZAVITINSK",
    "nameRu": "Завитинск",
    "nameEn": "Zavitinsk",
    "aliases": []
  },
  {
    "slug": "zeya",
    "code": "ZEYA",
    "nameRu": "Зея",
    "nameEn": "Zeya",
    "aliases": []
  },
  {
    "slug": "raychikhinsk",
    "code": "RAYCHIKHINSK",
    "nameRu": "Райчихинск",
    "nameEn": "Raychikhinsk",
    "aliases": []
  },
  {
    "slug": "svobodny",
    "code": "SVOBODNY",
    "nameRu": "Свободный",
    "nameEn": "Svobodny",
    "aliases": []
  },
  {
    "slug": "skovorodino",
    "code": "SKOVORODINO",
    "nameRu": "Сковородино",
    "nameEn": "Skovorodino",
    "aliases": []
  },
  {
    "slug": "tynda",
    "code": "TYNDA",
    "nameRu": "Тында",
    "nameEn": "Tynda",
    "aliases": []
  },
  {
    "slug": "tsiolkovsky",
    "code": "TSIOLKOVSKY",
    "nameRu": "Циолковский",
    "nameEn": "Tsiolkovsky",
    "aliases": []
  },
  {
    "slug": "shimanovsk",
    "code": "SHIMANOVSK",
    "nameRu": "Шимановск",
    "nameEn": "Shimanovsk",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
