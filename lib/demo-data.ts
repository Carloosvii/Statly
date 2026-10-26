// Datos de ejemplo para el demo del home. Se reemplazan por Supabase en la siguiente fase.

import { PLAYERS, type Player } from "./players";

export type LeaderCategory = "pase" | "tierra" | "recepcion";

export const LEADER_CATEGORIES: { id: LeaderCategory; label: string; stat: keyof Player }[] = [
  { id: "pase", label: "Pase", stat: "passYards" },
  { id: "tierra", label: "Tierra", stat: "rushYards" },
  { id: "recepcion", label: "Recepción", stat: "recYards" },
];

/** Los tres mejores jugadores de una categoría, de mayor a menor. */
export function getLeaders(category: LeaderCategory, limit = 3) {
  const stat = LEADER_CATEGORIES.find((c) => c.id === category)!.stat;
  return [...PLAYERS]
    .filter((p) => (p[stat] as number) > 0)
    .sort((a, b) => (b[stat] as number) - (a[stat] as number))
    .slice(0, limit)
    .map((player) => ({ player, yards: player[stat] as number }));
}

export type BoardEntry = { name: string; accuracy: number; points: number; isMe?: boolean };

export const FRIENDS_BOARD: BoardEntry[] = [
  { name: "Majo", accuracy: 78, points: 31 },
  { name: "Tú", accuracy: 73, points: 29, isMe: true },
  { name: "Beto", accuracy: 66, points: 26 },
  { name: "El Profe", accuracy: 55, points: 22 },
];
