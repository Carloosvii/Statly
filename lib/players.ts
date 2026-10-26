// Jugadores de ejemplo para el demo. Nombres y números salen de la narración de
// la transmisión; edad, estatura, peso y estadísticas son DATOS DE EJEMPLO y deben
// reemplazarse por la captura real antes de publicar.

import { getTeam } from "./teams";

export type Position = "QB" | "RB" | "WR";

export type GameLogRow = {
  week: number;
  opponentId: string;
  home: boolean;
  result: string;
  line: string;
};

export type Player = {
  id: string;
  number: number;
  name: string;
  teamId: string;
  position: Position;
  age: number;
  heightM: number;
  weightKg: number;
  /** Año de elegibilidad en la Liga Mayor (1 a 5). */
  year: number;
  passYards: number;
  rushYards: number;
  recYards: number;
  touchdowns: number;
  games: number;
  /** Estadísticas de la temporada en el orden en que se muestran. */
  season: { label: string; value: string }[];
  gamelog: GameLogRow[];
};

export const PLAYERS: Player[] = [
  {
    id: "leonardo-garza-3",
    number: 3,
    name: "Leonardo Garza",
    teamId: "pcu",
    position: "QB",
    age: 22,
    heightM: 1.85,
    weightKg: 88,
    year: 4,
    passYards: 1284,
    rushYards: 96,
    recYards: 0,
    touchdowns: 11,
    games: 7,
    season: [
      { label: "Completos", value: "104/171" },
      { label: "% completos", value: "60.8" },
      { label: "Yds pase", value: "1,284" },
      { label: "TD pase", value: "10" },
      { label: "Intercepciones", value: "4" },
      { label: "Yds tierra", value: "96" },
    ],
    gamelog: [
      { week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "16/27 · 201 yds · 1 TD" },
      { week: 6, opponentId: "udl", home: false, result: "G 21–17", line: "18/29 · 236 yds · 2 TD" },
      { week: 5, opponentId: "bur", home: true, result: "G 28–14", line: "15/22 · 198 yds · 2 TD" },
      { week: 4, opponentId: "pue", home: false, result: "P 13–20", line: "14/28 · 154 yds · 1 INT" },
    ],
  },
  {
    id: "emilio-sanchez-10",
    number: 10,
    name: "Emilio Sánchez",
    teamId: "agb",
    position: "QB",
    age: 21,
    heightM: 1.82,
    weightKg: 84,
    year: 3,
    passYards: 1102,
    rushYards: 143,
    recYards: 0,
    touchdowns: 8,
    games: 7,
    season: [
      { label: "Completos", value: "91/160" },
      { label: "% completos", value: "56.9" },
      { label: "Yds pase", value: "1,102" },
      { label: "TD pase", value: "7" },
      { label: "Intercepciones", value: "6" },
      { label: "Yds tierra", value: "143" },
    ],
    gamelog: [
      { week: 7, opponentId: "pcu", home: false, result: "P 6–24", line: "11/24 · 118 yds · 2 INT" },
      { week: 6, opponentId: "bur", home: true, result: "G 17–10", line: "15/23 · 187 yds · 1 TD" },
      { week: 5, opponentId: "anc", home: false, result: "G 27–21", line: "17/26 · 220 yds · 2 TD" },
    ],
  },
  {
    id: "max-delgadillo-17",
    number: 17,
    name: "Max Delgadillo",
    teamId: "agb",
    position: "QB",
    age: 20,
    heightM: 1.88,
    weightKg: 86,
    year: 2,
    passYards: 486,
    rushYards: 22,
    recYards: 0,
    touchdowns: 3,
    games: 4,
    season: [
      { label: "Completos", value: "38/66" },
      { label: "% completos", value: "57.6" },
      { label: "Yds pase", value: "486" },
      { label: "TD pase", value: "3" },
      { label: "Intercepciones", value: "2" },
      { label: "Yds tierra", value: "22" },
    ],
    gamelog: [{ week: 7, opponentId: "pcu", home: false, result: "P 6–24", line: "9/15 · 96 yds" }],
  },
  {
    id: "santillan-35",
    number: 35,
    name: "Santillán",
    teamId: "pcu",
    position: "RB",
    age: 21,
    heightM: 1.78,
    weightKg: 90,
    year: 3,
    passYards: 0,
    rushYards: 612,
    recYards: 118,
    touchdowns: 8,
    games: 7,
    season: [
      { label: "Acarreos", value: "121" },
      { label: "Yds tierra", value: "612" },
      { label: "Yds/acarreo", value: "5.1" },
      { label: "TD tierra", value: "7" },
      { label: "Recepciones", value: "14" },
      { label: "Yds recepción", value: "118" },
    ],
    gamelog: [
      { week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "19 acarreos · 104 yds · 1 TD" },
      { week: 6, opponentId: "udl", home: false, result: "G 21–17", line: "17 acarreos · 88 yds · 1 TD" },
    ],
  },
  {
    id: "manlio-fabio-hernandez-44",
    number: 44,
    name: "Manlio Fabio Hernández",
    teamId: "pcu",
    position: "RB",
    age: 22,
    heightM: 1.76,
    weightKg: 92,
    year: 4,
    passYards: 0,
    rushYards: 455,
    recYards: 41,
    touchdowns: 4,
    games: 7,
    season: [
      { label: "Acarreos", value: "98" },
      { label: "Yds tierra", value: "455" },
      { label: "Yds/acarreo", value: "4.6" },
      { label: "TD tierra", value: "4" },
      { label: "Recepciones", value: "6" },
      { label: "Yds recepción", value: "41" },
    ],
    gamelog: [{ week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "12 acarreos · 61 yds" }],
  },
  {
    id: "leo-palacios-21",
    number: 21,
    name: "Leo Palacios",
    teamId: "agb",
    position: "RB",
    age: 20,
    heightM: 1.74,
    weightKg: 85,
    year: 2,
    passYards: 0,
    rushYards: 318,
    recYards: 52,
    touchdowns: 2,
    games: 6,
    season: [
      { label: "Acarreos", value: "77" },
      { label: "Yds tierra", value: "318" },
      { label: "Yds/acarreo", value: "4.1" },
      { label: "TD tierra", value: "2" },
      { label: "Recepciones", value: "8" },
      { label: "Yds recepción", value: "52" },
    ],
    gamelog: [{ week: 7, opponentId: "pcu", home: false, result: "P 6–24", line: "11 acarreos · 39 yds" }],
  },
  {
    id: "julio-cesar-hernandez-5",
    number: 5,
    name: "Julio César Hernández",
    teamId: "pcu",
    position: "WR",
    age: 21,
    heightM: 1.8,
    weightKg: 79,
    year: 3,
    passYards: 0,
    rushYards: 0,
    recYards: 498,
    touchdowns: 4,
    games: 7,
    season: [
      { label: "Recepciones", value: "34" },
      { label: "Yds recepción", value: "498" },
      { label: "Yds/recepción", value: "14.6" },
      { label: "TD recepción", value: "4" },
      { label: "Más larga", value: "52" },
      { label: "Partidos", value: "7" },
    ],
    gamelog: [
      { week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "6 rec · 81 yds" },
      { week: 6, opponentId: "udl", home: false, result: "G 21–17", line: "5 rec · 74 yds · 1 TD" },
    ],
  },
  {
    id: "santiago-reyes-83",
    number: 83,
    name: "Santiago Reyes",
    teamId: "pcu",
    position: "WR",
    age: 20,
    heightM: 1.83,
    weightKg: 81,
    year: 2,
    passYards: 0,
    rushYards: 0,
    recYards: 351,
    touchdowns: 3,
    games: 7,
    season: [
      { label: "Recepciones", value: "27" },
      { label: "Yds recepción", value: "351" },
      { label: "Yds/recepción", value: "13.0" },
      { label: "TD recepción", value: "3" },
      { label: "Más larga", value: "41" },
      { label: "Partidos", value: "7" },
    ],
    gamelog: [{ week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "4 rec · 47 yds" }],
  },
  {
    id: "granados-84",
    number: 84,
    name: "Granados",
    teamId: "pcu",
    position: "WR",
    age: 22,
    heightM: 1.79,
    weightKg: 80,
    year: 4,
    passYards: 0,
    rushYards: 0,
    recYards: 297,
    touchdowns: 2,
    games: 7,
    season: [
      { label: "Recepciones", value: "25" },
      { label: "Yds recepción", value: "297" },
      { label: "Yds/recepción", value: "11.9" },
      { label: "TD recepción", value: "2" },
      { label: "Más larga", value: "33" },
      { label: "Partidos", value: "7" },
    ],
    gamelog: [{ week: 7, opponentId: "agb", home: true, result: "G 24–6", line: "5 rec · 52 yds" }],
  },
];

const PLAYERS_BY_ID = new Map(PLAYERS.map((p) => [p.id, p]));

export function getPlayer(id: string): Player | undefined {
  return PLAYERS_BY_ID.get(id);
}

const totalYards = (p: Player) => p.passYards + p.rushYards + p.recYards;

/** Lugar del jugador entre los de su posición y en yardas totales de toda la liga. */
export function getRankings(player: Player) {
  const byPosition = PLAYERS.filter((p) => p.position === player.position).sort((a, b) => totalYards(b) - totalYards(a));
  const overall = [...PLAYERS].sort((a, b) => totalYards(b) - totalYards(a));
  return {
    position: byPosition.indexOf(player) + 1,
    overall: overall.indexOf(player) + 1,
    yardsPerGame: Math.round(totalYards(player) / player.games),
    touchdowns: player.touchdowns,
  };
}

export const YEAR_LABELS = ["", "1er año", "2.º año", "3er año", "4.º año", "5.º año"];

export function playerSchool(player: Player) {
  return getTeam(player.teamId).school;
}
