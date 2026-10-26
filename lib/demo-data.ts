// Datos de ejemplo para el demo del home. Se reemplazan por Supabase en la siguiente fase.

export type LeaderCategory = "pase" | "tierra" | "recepcion";

export type Leader = {
  number: string;
  name: string;
  teamId: string;
  yards: number;
};

export const LEADER_CATEGORIES: { id: LeaderCategory; label: string; unit: string }[] = [
  { id: "pase", label: "Pase", unit: "Yardas por pase" },
  { id: "tierra", label: "Tierra", unit: "Yardas por tierra" },
  { id: "recepcion", label: "Recepción", unit: "Yardas por recepción" },
];

export const LEADERS: Record<LeaderCategory, Leader[]> = {
  pase: [
    { number: "#3", name: "Leonardo Garza", teamId: "pcu", yards: 1284 },
    { number: "#10", name: "Emilio Sánchez", teamId: "agb", yards: 1102 },
    { number: "#17", name: "Max Delgadillo", teamId: "agb", yards: 486 },
  ],
  tierra: [
    { number: "#35", name: "Santillán", teamId: "pcu", yards: 612 },
    { number: "#44", name: "Manlio Fabio Hernández", teamId: "pcu", yards: 455 },
    { number: "#21", name: "Leo Palacios", teamId: "agb", yards: 318 },
  ],
  recepcion: [
    { number: "#5", name: "Julio César Hernández", teamId: "pcu", yards: 498 },
    { number: "#83", name: "Santiago Reyes", teamId: "pcu", yards: 351 },
    { number: "#84", name: "Granados", teamId: "pcu", yards: 297 },
  ],
};

export type Game = {
  id: string;
  awayId: string;
  homeId: string;
  kickoff: string;
  tag: string;
};

export const WEEK_GAMES: { week: number; games: Game[] } = {
  week: 8,
  games: [
    { id: "g1", awayId: "bur", homeId: "pcu", kickoff: "Vie 19:00", tag: "Clásico" },
    { id: "g2", awayId: "mty", homeId: "tig", kickoff: "Sáb 12:00", tag: "Duelo de invictos" },
    { id: "g3", awayId: "pue", homeId: "udl", kickoff: "Sáb 18:00", tag: "Grupo Pares" },
  ],
};

export type BoardEntry = { name: string; accuracy: number; points: number; isMe?: boolean };

export const FRIENDS_BOARD: { group: string; entries: BoardEntry[] } = {
  group: "Los del Olímpico",
  entries: [
    { name: "Majo", accuracy: 78, points: 31 },
    { name: "Tú", accuracy: 73, points: 29, isMe: true },
    { name: "Beto", accuracy: 66, points: 26 },
    { name: "El Profe", accuracy: 55, points: 22 },
  ],
};
