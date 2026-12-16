"use client";

import { useEffect, useRef, useState } from "react";
import type { Corto } from "@/lib/cortos";
import styles from "./FilmPlayer.module.css";

type FilmPlayerProps = {
  film: Corto;
  poster?: string;
  playLabel: string;
  /** Si es true, el corto se reproduce en silencio y en bucle hasta que se pide el sonido. */
  loop?: boolean;
};

/**
 * Un corto en 16:9. Con «loop» se ve en silencio como una imagen en movimiento;
 * el botón lo pone desde el principio con sonido y controles.
 */
export function FilmPlayer({ film, poster, playLabel, loop = false }: FilmPlayerProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [withSound, setWithSound] = useState(false);

  // Al cambiar de corto, vuelve al estado silencioso.
  useEffect(() => setWithSound(false), [film.id]);

  useEffect(() => {
    const el = video.current;
    if (!el || !loop || withSound) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    el.play().catch(() => {});
  }, [loop, withSound, film.id]);

  const play = () => {
    const el = video.current;
    if (!el) return;
    setWithSound(true);
    el.muted = false;
    el.loop = false;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  return (
    <div className={styles.player}>
      <div className={styles.frame}>
        {film.src ? (
          <video
            key={film.id}
            ref={video}
            className={styles.video}
            src={film.src}
            poster={poster}
            muted={!withSound}
            loop={loop && !withSound}
            playsInline
            preload="metadata"
            controls={withSound}
          />
        ) : (
          <div className={styles.video} />
        )}
      </div>
      {film.src && !withSound ? (
        <button type="button" className={styles.play} onClick={play}>
          {playLabel}
        </button>
      ) : null}
    </div>
  );
}
