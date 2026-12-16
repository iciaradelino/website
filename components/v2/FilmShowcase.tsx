"use client";

import Link from "next/link";
import { useState } from "react";
import type { Corto } from "@/lib/cortos";
import { FilmPlayer } from "./FilmPlayer";
import ui from "./ui.module.css";
import styles from "./Landing.module.css";

type FilmShowcaseProps = {
  films: Corto[];
  heading: string;
  line: string;
  allLabel: string;
  allHref: string;
  playLabel: string;
};

/** Sección de cortos de la portada: la lista a la izquierda elige el corto que se ve a la derecha. */
export function FilmShowcase({ films, heading, line, allLabel, allHref, playLabel }: FilmShowcaseProps) {
  const [current, setCurrent] = useState(films.find((f) => f.featured) ?? films[0]);
  if (!current) return null;

  return (
    <div className={ui.grid}>
      <div className={ui.head}>
        <h2 className={ui.h2}>{heading}</h2>
        <p className={`${ui.line} ${styles.screenMuted}`}>{line}</p>
        <ul className={styles.filmList}>
          {films.map((film) => (
            <li key={film.id}>
              <button
                type="button"
                className={`${styles.filmItem} ${film.id === current.id ? styles.filmItemOn : ""}`}
                aria-pressed={film.id === current.id}
                onClick={() => setCurrent(film)}
              >
                <span className={styles.filmTitle}>{film.title}</span>
                <span className={styles.filmMeta}>
                  {film.year}, {film.duration}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Link href={allHref} className={ui.textLink}>
          {allLabel}
        </Link>
      </div>
      <div className={`${ui.body} ${styles.filmStage}`}>
        <FilmPlayer film={current} poster={`/v2/${current.slug}.jpg`} playLabel={playLabel} loop />
        <p className={styles.filmCaption}>
          {current.title}, {current.year}, {current.duration}
        </p>
      </div>
    </div>
  );
}
