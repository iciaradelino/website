"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import type { Photo } from "@/lib/photos";
import styles from "./HeroCarousel.module.css";

/** Cuánto se queda cada foto en el centro. */
const INTERVAL_MS = 5000;

/**
 * Carrusel automático de la portada: una foto en el centro y, a cada lado, la
 * anterior y la siguiente, más pequeñas y medio transparentes. Sin controles.
 */
export function HeroCarousel({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = photos.length;

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % n), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, n]);

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className={styles.stage}>
        <div className={styles.track}>
        {photos.map((photo, i) => {
          // Distancia al centro, de -n/2 a n/2: -1 es la anterior y 1 la siguiente.
          const d = ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          const place = d === 0 ? styles.current : Math.abs(d) === 1 ? styles.side : styles.away;
          return (
            <div
              key={photo.id}
              className={`${styles.slide} ${place}`}
              style={{ "--d": Math.max(-2, Math.min(2, d)) } as CSSProperties}
              aria-hidden={d !== 0}
            >
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={d === 0 ? photo.alt : ""}
                  fill
                  sizes="(min-width: 761px) 30vw, 75vw"
                  className={styles.image}
                  priority={Math.abs(d) <= 1}
                />
              ) : null}
            </div>
          );
        })}
        </div>
      </div>
      <div className={styles.progress} aria-hidden>
        {photos.map((photo, i) => (
          <span key={photo.id} className={styles.bar}>
            <span
              key={i === active ? `on-${active}` : "off"}
              className={`${styles.fill} ${i === active ? styles.running : ""} ${i < active ? styles.done : ""} ${paused ? styles.paused : ""}`}
              style={{ animationDuration: `${INTERVAL_MS}ms` }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
