import fs from "node:fs";
import path from "node:path";

/** Ordner mit den Tagebuch-Einträgen (Dateiname: JJJJMMTT.md, z. B. 20261210.md) */
const TAGEBUCH_ORDNER = path.join(process.cwd(), "tagebuch");

/** Erster Tag des 7-Tage-Tagebuchs */
const START = { jahr: 2026, monat: 12, tag: 10 };
// ACHTUNG: absichtlicher Fehler zum Testen des CI-Workflows!
// "sieben" ist ein Text, aber ANZAHL_TAGE muss eine Zahl sein.
const ANZAHL_TAGE: number = "sieben";

export type Tag = {
  /** JJJJMMTT, wird auch als URL verwendet: /tag/20261210 */
  datum: string;
  /** Laufende Nummer ab dem Starttag (Tag 1, Tag 2, ...) */
  nummer: number;
  /** Gibt es bereits eine .md-Datei für diesen Tag? */
  vorhanden: boolean;
};

function zuDatum(datum: string): Date {
  const jahr = Number(datum.slice(0, 4));
  const monat = Number(datum.slice(4, 6));
  const tag = Number(datum.slice(6, 8));
  return new Date(Date.UTC(jahr, monat - 1, tag));
}

function zuString(d: Date): string {
  const j = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const t = String(d.getUTCDate()).padStart(2, "0");
  return `${j}${m}${t}`;
}

const START_DATUM = new Date(Date.UTC(START.jahr, START.monat - 1, START.tag));

function tagNummer(datum: string): number {
  const diff = zuDatum(datum).getTime() - START_DATUM.getTime();
  return Math.round(diff / 86_400_000) + 1;
}

/** Datumsnamen aller vorhandenen .md-Dateien, sortiert */
export function vorhandeneEintraege(): string[] {
  if (!fs.existsSync(TAGEBUCH_ORDNER)) return [];
  return fs
    .readdirSync(TAGEBUCH_ORDNER)
    .filter((datei) => /^\d{8}\.md$/.test(datei))
    .map((datei) => datei.replace(/\.md$/, ""))
    .sort();
}

/**
 * Alle Tage für das Verzeichnis: die 7 Tage ab dem Starttag
 * plus eventuelle weitere Einträge, die darüber hinausgehen.
 */
export function alleTage(): Tag[] {
  const eintraege = new Set(vorhandeneEintraege());
  const daten = new Set<string>(eintraege);
  for (let i = 0; i < ANZAHL_TAGE; i++) {
    const d = new Date(START_DATUM);
    d.setUTCDate(d.getUTCDate() + i);
    daten.add(zuString(d));
  }
  return [...daten].sort().map((datum) => ({
    datum,
    nummer: tagNummer(datum),
    vorhanden: eintraege.has(datum),
  }));
}

export function formatiereDatum(datum: string, lang = true): string {
  return zuDatum(datum).toLocaleDateString("de-DE", {
    timeZone: "UTC",
    weekday: lang ? "long" : undefined,
    day: "2-digit",
    month: lang ? "long" : "2-digit",
    year: "numeric",
  });
}

export type Eintrag = {
  datum: string;
  nummer: number;
  inhalt: string;
  vorheriger: string | null;
  naechster: string | null;
};

export function leseEintrag(datum: string): Eintrag | null {
  if (!/^\d{8}$/.test(datum)) return null;
  const datei = path.join(TAGEBUCH_ORDNER, `${datum}.md`);
  if (!fs.existsSync(datei)) return null;

  // Die erste Überschrift (z. B. "# 2026-12-10") wird entfernt,
  // weil das Datum bereits schön formatiert im Seitenkopf steht.
  const inhalt = fs
    .readFileSync(datei, "utf8")
    .replace(/^﻿?\s*#\s+[^\n]*\n/, "");

  const eintraege = vorhandeneEintraege();
  const index = eintraege.indexOf(datum);
  return {
    datum,
    nummer: tagNummer(datum),
    inhalt,
    vorheriger: index > 0 ? eintraege[index - 1] : null,
    naechster: index < eintraege.length - 1 ? eintraege[index + 1] : null,
  };
}
