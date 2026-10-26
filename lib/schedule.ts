// Calendario de EJEMPLO de 10 semanas para el demo de picks: todos contra todos
// con el método del círculo y marcadores fijos para las semanas ya jugadas.

import { TEAMS } from "./teams";

export const TOTAL_WEEKS = 10;
/** Semana en curso: las anteriores ya se jugaron y quedan cerradas. */
export const CURRENT_WEEK = 8;

export type Side = "away" | "home";

export type Game = {
  id: string;
  week: number;
  awayId: string;
  homeId: string;
  kickoff: string;
  final: boolean;
  awayScore?: number;
  homeScore?: number;
};

const KICKOFFS = ["Vie 19:00", "Sáb 12:00", "Sáb 12:00", "Sáb 16:00", "Sáb 18:00", "Dom 12:00", "Dom 16:00"];

// Pseudoaleatorio determinista: el mismo partido siempre da el mismo marcador.
function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const POSSIBLE_SCORES = [0, 3, 6, 7, 10, 13, 14, 17, 20, 21, 24, 27, 28, 31, 35];

function buildSchedule(): Game[] {
  const ids = TEAMS.map((t) => t.id);
  const fixed = ids[0];
  let rotating = ids.slice(1);
  const games: Game[] = [];

  for (let week = 1; week <= TOTAL_WEEKS; week++) {
    const round = [fixed, ...rotating];
    const half = round.length / 2;
    for (let i = 0; i < half; i++) {
      const a = round[i];
      const b = round[round.length - 1 - i];
      // Alterna la localía para que nadie juegue siempre en casa.
      const [awayId, homeId] = (week + i) % 2 === 0 ? [a, b] : [b, a];
      const game: Game = {
        id: `s${week}-${awayId}-${homeId}`,
        week,
        awayId,
        homeId,
        kickoff: KICKOFFS[i % KICKOFFS.length],
        final: week < CURRENT_WEEK,
      };
      if (game.final) {
        const rand = seeded(game.id);
        game.awayScore = POSSIBLE_SCORES[Math.floor(rand() * POSSIBLE_SCORES.length)];
        game.homeScore = POSSIBLE_SCORES[Math.floor(rand() * POSSIBLE_SCORES.length)];
        if (game.awayScore === game.homeScore) game.homeScore += 3;
      }
      games.push(game);
    }
    rotating = [rotating[rotating.length - 1], ...rotating.slice(0, -1)];
  }
  return games;
}

export const SCHEDULE = buildSchedule();

export function getWeekGames(week: number): Game[] {
  return SCHEDULE.filter((g) => g.week === week);
}

export function winnerOf(game: Game): Side | undefined {
  if (!game.final || game.awayScore === undefined || game.homeScore === undefined) return undefined;
  return game.awayScore > game.homeScore ? "away" : "home";
}
