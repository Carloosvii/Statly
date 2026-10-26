"use client";

// Estado de picks del demo guardado en el navegador (localStorage). Cuando exista
// el backend, estas funciones se reemplazan por llamadas a Supabase con la misma forma.

import { useSyncExternalStore } from "react";
import { POPULAR_LEAGUES, type League } from "./leagues";
import type { Side } from "./schedule";

export type WeekPicks = { picks: Record<string, Side>; savedAt: string };

type StoreState = {
  loaded: boolean;
  createdLeagues: League[];
  joinedIds: string[];
  /** picks[leagueId][semana] */
  picks: Record<string, Record<string, WeekPicks>>;
};

const STORAGE_KEY = "statly:picks:v1";
const EMPTY: StoreState = { loaded: false, createdLeagues: [], joinedIds: [], picks: {} };

let state: StoreState = EMPTY;
const listeners = new Set<() => void>();

function read(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...EMPTY, ...JSON.parse(raw), loaded: true };
  } catch {
    // Almacenamiento bloqueado o dañado: se empieza de cero.
  }
  return { ...EMPTY, loaded: true };
}

function write(next: StoreState) {
  state = next;
  try {
    const { loaded: _loaded, ...persisted } = next;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Sin almacenamiento el demo sigue funcionando mientras la página esté abierta.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (!state.loaded) state = read();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  if (!state.loaded) state = read();
  return state;
}

export function usePicksStore(): StoreState {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function allLeagues(s: StoreState): League[] {
  return [...s.createdLeagues, ...POPULAR_LEAGUES];
}

export function findLeague(s: StoreState, id: string): League | undefined {
  return allLeagues(s).find((l) => l.id === id);
}

export function findLeagueByCode(s: StoreState, code: string): League | undefined {
  const wanted = code.trim().toUpperCase();
  return allLeagues(s).find((l) => l.code === wanted);
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

function randomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}

export function createLeague(name: string, visibility: League["visibility"]): League {
  const current = getSnapshot();
  const code = randomCode();
  const league: League = {
    id: `${slugify(name) || "liga"}-${code.toLowerCase()}`,
    name: name.trim(),
    description: visibility === "privada" ? "Liga privada: entra quien tenga el código." : "Liga pública creada por ti.",
    visibility,
    code,
    members: 1,
    rivals: [],
    createdByMe: true,
  };
  write({
    ...current,
    createdLeagues: [league, ...current.createdLeagues],
    joinedIds: [league.id, ...current.joinedIds],
  });
  return league;
}

export function joinLeague(id: string) {
  const current = getSnapshot();
  if (current.joinedIds.includes(id)) return;
  write({ ...current, joinedIds: [id, ...current.joinedIds] });
}

export function saveWeekPicks(leagueId: string, week: number, picks: Record<string, Side>) {
  const current = getSnapshot();
  const league = current.picks[leagueId] ?? {};
  write({
    ...current,
    picks: { ...current.picks, [leagueId]: { ...league, [week]: { picks, savedAt: new Date().toISOString() } } },
  });
}
