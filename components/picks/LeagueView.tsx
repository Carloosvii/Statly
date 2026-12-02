"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { League } from "@/lib/leagues";
import { CURRENT_WEEK, SCHEDULE, TOTAL_WEEKS, getWeekGames, winnerOf, type Side } from "@/lib/schedule";
import { findLeague, joinLeague, saveWeekPicks, usePicksStore, type WeekPicks } from "@/lib/picks-store";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "../TeamBadge";
import { ArrowRight, Check, Copy, Cross, Lock } from "../Icons";
import ui from "../ui.module.css";
import styles from "./LeagueView.module.css";

const membersFormat = new Intl.NumberFormat("es-MX");
const WEEKS = Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1);

/** Aciertos del usuario en las semanas ya jugadas. */
function myPoints(saved: Record<string, WeekPicks> | undefined) {
  if (!saved) return { points: 0, played: 0 };
  let points = 0;
  let played = 0;
  for (const game of SCHEDULE) {
    const pick = saved[game.week]?.picks[game.id];
    const winner = winnerOf(game);
    if (!pick || !winner) continue;
    played++;
    if (pick === winner) points++;
  }
  return { points, played };
}

/** Dirección de la página de una liga. */
export function leagueHref(id: string) {
  return `/picks/liga?id=${encodeURIComponent(id)}`;
}

export function LeagueView() {
  const leagueId = useSearchParams().get("id") ?? "";
  const store = usePicksStore();
  const [tab, setTab] = useState<"picks" | "tabla">("picks");
  const [week, setWeek] = useState(CURRENT_WEEK);

  if (!store.loaded) return <main className={`${ui.container} ${styles.page}`} aria-busy="true" />;

  const league = findLeague(store, leagueId);
  if (!league) {
    return (
      <main className={`${ui.container} ${styles.page}`}>
        <div className={styles.notFound}>
          <h1 className={styles.notFoundTitle}>No encontramos esta liga</h1>
          <p className={ui.lede}>Puede que el enlace esté mal o que la liga se haya creado en otro dispositivo.</p>
          <Link href="/picks" className={ui.pillDark}>
            Ver ligas
          </Link>
        </div>
      </main>
    );
  }

  const joined = store.joinedIds.includes(league.id);
  const saved = store.picks[league.id];

  return (
    <main className={`${ui.container} ${styles.page}`}>
      <Link href="/picks" className={styles.back}>
        <span className={styles.backIcon}>
          <ArrowRight />
        </span>
        Mis ligas
      </Link>

      <header className={styles.head}>
        <div className={styles.headInfo}>
          <span className={styles.visibility}>
            {league.visibility === "privada" && <Lock />}
            {league.visibility === "privada" ? "Liga privada" : "Liga pública"} ·{" "}
            {membersFormat.format(league.members)} {league.members === 1 ? "miembro" : "miembros"}
          </span>
          <h1 className={styles.title}>{league.name}</h1>
        </div>
        <InviteCode code={league.code} />
      </header>

      {!joined && (
        <div className={styles.joinBanner}>
          <p>Todavía no estás en esta liga. Únete para guardar tus picks y aparecer en la tabla.</p>
          <button type="button" className={ui.pillDark} onClick={() => joinLeague(league.id)}>
            Unirme a la liga
          </button>
        </div>
      )}

      <div className={styles.tabs} role="tablist" aria-label="Secciones de la liga">
        {(
          [
            ["picks", "Mis picks"],
            ["tabla", "Tabla"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={styles.tab}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "picks" ? (
        <>
          <WeekChips week={week} onChange={setWeek} saved={saved} />
          <WeekPicker
            key={`${league.id}-${week}-${saved?.[week]?.savedAt ?? "nuevo"}`}
            league={league}
            week={week}
            saved={saved?.[week]}
            joined={joined}
          />
        </>
      ) : (
        <Standings league={league} me={myPoints(saved)} />
      )}
    </main>
  );
}

function InviteCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin permiso para el portapapeles: el código sigue visible para copiarlo a mano.
    }
  }

  return (
    <div className={styles.invite}>
      <span className={styles.inviteLabel}>Código para invitar</span>
      <button type="button" className={styles.inviteCode} onClick={copy} aria-label={`Copiar código ${code}`}>
        {code}
        <span className={styles.inviteCopy}>{copied ? <Check size={16} /> : <Copy />}</span>
      </button>
      <span className={styles.inviteHint} aria-live="polite">
        {copied ? "Copiado" : "Toca para copiar"}
      </span>
    </div>
  );
}

function WeekChips({
  week,
  onChange,
  saved,
}: {
  week: number;
  onChange: (week: number) => void;
  saved: Record<string, WeekPicks> | undefined;
}) {
  return (
    <div className={styles.weeks} role="group" aria-label="Semana">
      {WEEKS.map((w) => {
        const state = w < CURRENT_WEEK ? "cerrada" : saved?.[w] ? "guardada" : "abierta";
        return (
          <button
            key={w}
            type="button"
            aria-pressed={w === week}
            className={styles.week}
            data-state={state}
            onClick={() => onChange(w)}
          >
            <span className={styles.weekLabel}>Sem</span>
            <span className={styles.weekNumber}>{w}</span>
            {w === CURRENT_WEEK && <span className={styles.weekNow}>Actual</span>}
          </button>
        );
      })}
    </div>
  );
}

function WeekPicker({
  league,
  week,
  saved,
  joined,
}: {
  league: League;
  week: number;
  saved: WeekPicks | undefined;
  joined: boolean;
}) {
  const games = getWeekGames(week);
  const closed = week < CURRENT_WEEK;
  const [draft, setDraft] = useState<Record<string, Side>>(saved?.picks ?? {});
  const [message, setMessage] = useState<{ tone: "ok" | "warn"; text: string } | null>(
    saved ? { tone: "ok", text: "Picks guardados. Puedes cambiarlos hasta la patada inicial de cada partido." } : null,
  );

  const made = Object.keys(draft).length;
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved?.picks ?? {});

  function choose(gameId: string, side: Side) {
    setDraft((current) => ({ ...current, [gameId]: side }));
    setMessage(null);
  }

  function save() {
    if (made === 0) {
      setMessage({ tone: "warn", text: "Elige al menos un ganador antes de guardar." });
      return;
    }
    if (!joined) joinLeague(league.id);
    saveWeekPicks(league.id, week, draft);
  }

  const hits = closed ? games.filter((g) => saved?.picks[g.id] && saved.picks[g.id] === winnerOf(g)).length : 0;
  const pickedClosed = closed ? games.filter((g) => saved?.picks[g.id]).length : 0;

  return (
    <section className={styles.picker} aria-label={`Semana ${week}`}>
      <div className={styles.pickerHead}>
        <h2 className={styles.pickerTitle}>Semana {week}</h2>
        <p className={styles.pickerStatus}>
          {closed
            ? pickedClosed > 0
              ? `Semana cerrada · acertaste ${hits} de ${pickedClosed}`
              : "Semana cerrada · no hiciste picks"
            : "Elige al ganador de cada partido. Se cierra con la patada inicial."}
        </p>
      </div>

      <ul className={styles.games}>
        {games.map((game) => {
          const winner = winnerOf(game);
          const pick = closed ? saved?.picks[game.id] : draft[game.id];
          return (
            <li key={game.id} className={styles.game}>
              <div className={styles.gameMeta}>
                <span>{closed ? "Final" : game.kickoff}</span>
                {closed && (
                  <span className={styles.result} data-state={!pick ? "none" : pick === winner ? "hit" : "miss"}>
                    {!pick ? "Sin pick" : pick === winner ? "Acertaste" : "Fallaste"}
                    {pick && (pick === winner ? <Check size={14} /> : <Cross size={14} />)}
                  </span>
                )}
              </div>
              <div className={styles.options} role="group" aria-label="Elige al ganador">
                {(["away", "home"] as const).map((side) => {
                  const team = getTeam(side === "away" ? game.awayId : game.homeId);
                  const score = side === "away" ? game.awayScore : game.homeScore;
                  const isPick = pick === side;
                  return (
                    <button
                      key={side}
                      type="button"
                      className={styles.option}
                      aria-pressed={isPick}
                      data-closed={closed}
                      data-winner={closed && winner === side}
                      disabled={closed}
                      onClick={() => choose(game.id, side)}
                    >
                      <TeamBadge team={team} size={36} />
                      <span className={styles.optionName}>
                        {team.name}
                        <span className={styles.optionSide}>{side === "away" ? "Visitante" : "Local"}</span>
                      </span>
                      {closed ? <span className={styles.score}>{score}</span> : isPick && <Check />}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      {!closed && (
        <div className={styles.saveBar}>
          <div className={styles.saveInfo}>
            <span className={styles.saveCount}>
              {made} de {games.length}
            </span>
            <span className={styles.saveState}>{dirty ? "Cambios sin guardar" : saved ? "Todo guardado" : "Sin guardar"}</span>
          </div>
          <button type="button" className={`${ui.pillBlue} ${styles.saveButton}`} onClick={save}>
            {joined ? `Guardar semana ${week}` : "Unirme y guardar"}
          </button>
        </div>
      )}
      {message && !dirty && (
        <p role="status" className={message.tone === "ok" ? styles.ok : styles.warn}>
          {message.text}
        </p>
      )}
    </section>
  );
}

function Standings({ league, me }: { league: League; me: { points: number; played: number } }) {
  const rows = [...league.rivals.map((r) => ({ ...r, isMe: false })), { name: "Tú", points: me.points, isMe: true }].sort(
    (a, b) => b.points - a.points,
  );

  return (
    <section className={styles.standings} aria-label="Tabla de posiciones">
      <ol className={styles.table}>
        {rows.map((row, index) => (
          <li key={row.name} className={row.isMe ? `${styles.row} ${styles.me}` : styles.row}>
            <span className={styles.pos}>{index + 1}</span>
            <span className={styles.player}>{row.name}</span>
            <span className={styles.points}>
              {row.points}
              <span>pts</span>
            </span>
          </li>
        ))}
      </ol>
      {league.rivals.length === 0 && (
        <p className={styles.inviteNote}>
          Aún estás solo en esta liga. Comparte el código <strong>{league.code}</strong> para que tus amigos se unan.
        </p>
      )}
      <p className={styles.rules}>Cada acierto vale 1 punto. Los picks se bloquean al empezar cada partido.</p>
    </section>
  );
}
