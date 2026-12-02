"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { POPULAR_LEAGUES, type League } from "@/lib/leagues";
import { CURRENT_WEEK, getWeekGames } from "@/lib/schedule";
import {
  createLeague,
  findLeague,
  findLeagueByCode,
  joinLeague,
  usePicksStore,
} from "@/lib/picks-store";
import { ArrowRight, Lock } from "../Icons";
import { leagueHref } from "./LeagueView";
import ui from "../ui.module.css";
import styles from "./PicksHub.module.css";

const membersFormat = new Intl.NumberFormat("es-MX");
const GAMES_THIS_WEEK = getWeekGames(CURRENT_WEEK).length;

export function PicksHub() {
  const store = usePicksStore();
  const router = useRouter();
  const myLeagues = store.joinedIds.map((id) => findLeague(store, id)).filter((l): l is League => !!l);

  function enter(league: League) {
    joinLeague(league.id);
    router.push(leagueHref(league.id));
  }

  return (
    <main className={`${ui.container} ${styles.page}`}>
      <header className={styles.head}>
        <h1 className={styles.title}>
          Picks<span>.</span>
        </h1>
        <p className={ui.lede}>
          Elige al ganador de cada partido de la Liga Mayor, semana a semana, y compite en ligas con tus amigos o con
          toda la comunidad.
        </p>
      </header>

      <section aria-labelledby="mis-ligas" className={styles.section}>
        <h2 id="mis-ligas" className={styles.sectionTitle}>
          Tus ligas
        </h2>
        {!store.loaded ? (
          <div className={styles.placeholder} />
        ) : myLeagues.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Empieza tu primera liga</p>
            <p className={styles.emptyText}>Crea una con tus amigos o únete a una de las populares para guardar tus picks.</p>
          </div>
        ) : (
          <ul className={styles.myGrid}>
            {myLeagues.map((league) => {
              const saved = store.picks[league.id]?.[CURRENT_WEEK];
              const count = saved ? Object.keys(saved.picks).length : 0;
              return (
                <li key={league.id}>
                  <Link href={leagueHref(league.id)} className={styles.myCard}>
                    <span className={styles.myName}>{league.name}</span>
                    <span className={styles.myMeta}>
                      {league.visibility === "privada" ? "Privada" : "Pública"} ·{" "}
                      {membersFormat.format(league.members)} {league.members === 1 ? "miembro" : "miembros"}
                    </span>
                    <span className={count === GAMES_THIS_WEEK ? styles.statusDone : styles.statusPending}>
                      Semana {CURRENT_WEEK}: {count} de {GAMES_THIS_WEEK} picks
                    </span>
                    <span className={styles.myArrow}>
                      <ArrowRight />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className={styles.forms}>
        <CreateLeagueForm onCreated={(league) => router.push(leagueHref(league.id))} />
        <JoinByCodeForm onFound={enter} />
      </div>

      <section aria-labelledby="populares" className={styles.section}>
        <h2 id="populares" className={styles.sectionTitle}>
          Ligas populares
        </h2>
        <ul className={styles.popular}>
          {POPULAR_LEAGUES.map((league) => {
            const joined = store.joinedIds.includes(league.id);
            return (
              <li key={league.id} className={styles.popularRow}>
                <div className={styles.popularInfo}>
                  <span className={styles.popularName}>{league.name}</span>
                  <span className={styles.popularDesc}>{league.description}</span>
                </div>
                <span className={styles.popularMembers}>
                  {membersFormat.format(league.members)}
                  <span>miembros</span>
                </span>
                {joined ? (
                  <Link href={leagueHref(league.id)} className={ui.pillOutline}>
                    Abrir
                  </Link>
                ) : (
                  <button type="button" className={ui.pillDark} onClick={() => enter(league)}>
                    Unirme
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function CreateLeagueForm({ onCreated }: { onCreated: (league: League) => void }) {
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState<League["visibility"]>("privada");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 3) {
      setError("Escribe un nombre de al menos 3 letras.");
      return;
    }
    onCreated(createLeague(name, visibility));
  }

  return (
    <form className={styles.formCard} onSubmit={submit} noValidate>
      <h2 className={styles.formTitle}>Crear una liga</h2>
      <label className={styles.field}>
        <span className={styles.label}>Nombre</span>
        <input
          className={styles.input}
          value={name}
          maxLength={40}
          placeholder="Los del Olímpico"
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          aria-invalid={!!error}
          aria-describedby={error ? "create-error" : undefined}
        />
      </label>
      {error && (
        <p id="create-error" className={styles.error}>
          {error}
        </p>
      )}
      <fieldset className={styles.segmented}>
        <legend className={styles.label}>¿Quién puede entrar?</legend>
        {(
          [
            ["privada", "Sólo con código"],
            ["publica", "Cualquiera"],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={styles.segment} data-checked={visibility === value}>
            <input
              type="radio"
              name="visibility"
              value={value}
              checked={visibility === value}
              onChange={() => setVisibility(value)}
            />
            {value === "privada" && <Lock />}
            {label}
          </label>
        ))}
      </fieldset>
      <button type="submit" className={`${ui.pillBlue} ${styles.submit}`}>
        Crear liga
      </button>
    </form>
  );
}

function JoinByCodeForm({ onFound }: { onFound: (league: League) => void }) {
  const store = usePicksStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!code.trim()) {
      setError("Escribe el código que te compartieron.");
      return;
    }
    const league = findLeagueByCode(store, code);
    if (!league) {
      setError("No encontramos una liga con ese código. Revísalo e intenta de nuevo.");
      return;
    }
    onFound(league);
  }

  return (
    <form className={styles.formCard} onSubmit={submit} noValidate>
      <h2 className={styles.formTitle}>Unirse con código</h2>
      <p className={styles.formText}>Si un amigo creó una liga privada, pídele su código de 6 caracteres.</p>
      <label className={styles.field}>
        <span className={styles.label}>Código</span>
        <input
          className={`${styles.input} ${styles.code}`}
          value={code}
          maxLength={8}
          placeholder="LMMX26"
          autoCapitalize="characters"
          onChange={(e) => {
            setCode(e.target.value.toUpperCase());
            setError("");
          }}
          aria-invalid={!!error}
          aria-describedby={error ? "join-error" : undefined}
        />
      </label>
      {error && (
        <p id="join-error" className={styles.error}>
          {error}
        </p>
      )}
      <button type="submit" className={`${ui.pillDark} ${styles.submit}`}>
        Unirme
      </button>
    </form>
  );
}
