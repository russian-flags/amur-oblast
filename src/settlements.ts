import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "belogorsk",
    "code": "BELOGORSK",
    "nameRu": "Белогорск",
    "nameEn": "Belogorsk",
    "flagAlt": "Флаг муниципального образования город Белогорск",
    "aliases": []
  },
  {
    "slug": "blagoveshchensk",
    "code": "BLAGOVESHCHENSK",
    "nameRu": "Благовещенск",
    "nameEn": "Blagoveshchensk",
    "flagAlt": "Флаг · Благовещенск",
    "aliases": []
  },
  {
    "slug": "zavitinsk",
    "code": "ZAVITINSK",
    "nameRu": "Завитинск",
    "nameEn": "Zavitinsk",
    "flagAlt": "Флаг Завитинского муниципального округа",
    "aliases": []
  },
  {
    "slug": "zeya",
    "code": "ZEYA",
    "nameRu": "Зея",
    "nameEn": "Zeya",
    "flagAlt": "Флаг муниципального образования город Зея",
    "aliases": []
  },
  {
    "slug": "raychikhinsk",
    "code": "RAYCHIKHINSK",
    "nameRu": "Райчихинск",
    "nameEn": "Raychikhinsk",
    "flagAlt": "Флаг городского округа города Райчихинска",
    "aliases": []
  },
  {
    "slug": "svobodny",
    "code": "SVOBODNY",
    "nameRu": "Свободный",
    "nameEn": "Svobodny",
    "flagAlt": "Флаг городского округа «Город Свободный»",
    "aliases": []
  },
  {
    "slug": "skovorodino",
    "code": "SKOVORODINO",
    "nameRu": "Сковородино",
    "nameEn": "Skovorodino",
    "flagAlt": "Флаг муниципального образования Сковородинский район",
    "aliases": []
  },
  {
    "slug": "tynda",
    "code": "TYNDA",
    "nameRu": "Тында",
    "nameEn": "Tynda",
    "flagAlt": "Флаг муниципального образования города Тынды",
    "aliases": []
  },
  {
    "slug": "tsiolkovsky",
    "code": "TSIOLKOVSKY",
    "nameRu": "Циолковский",
    "nameEn": "Tsiolkovsky",
    "flagAlt": "Флаг · Циолковский",
    "aliases": []
  },
  {
    "slug": "shimanovsk",
    "code": "SHIMANOVSK",
    "nameRu": "Шимановск",
    "nameEn": "Shimanovsk",
    "flagAlt": "Флаг муниципального образования город Шимановск",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
