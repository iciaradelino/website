"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import type { Photo } from "@/lib/photos";
import { useDictionary } from "@/lib/useLang";
import { usePhotoViewer } from "./PhotoViewer";
import styles from "./PhotoShowcase.module.css";

/** Fotos visibles a la vez en la fila: seis en pantallas anchas, tres en el móvil. */
function usePerView() {
  const [perView, setPerView] = useState(6);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setPerView(query.matches ? 3 : 6);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return perView;
}

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path
        d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Sección de fotografías de la portada: la foto elegida en grande y, debajo,
 * una fila que se desliza con las flechas. Al pulsar la grande se abre la
 * vista ampliada con todas las fotos.
 */
export function PhotoShowcase({ photos, all }: { photos: Photo[]; all: Photo[] }) {
  const t = useDictionary().photos;
  const perView = usePerView();
  const n = photos.length;
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const { open, viewer } = usePhotoViewer(all);

  const first = Math.min(start, Math.max(0, n - perView));

  const select = (to: number) => {
    const next = (to + n) % n;
    if (next === active) return;
    setPrevious(active);
    setActive(next);
    // La fila se desliza lo justo para que la elegida se vea.
    setStart((s) => {
      const from = Math.min(s, Math.max(0, n - perView));
      if (next < from) return next;
      if (next >= from + perView) return next - perView + 1;
      return from;
    });
  };

  const photo = photos[active];
  const ratio = (p: Photo) => `${p.width} / ${p.height}`;

  return (
    <div className={styles.showcase}>
      <button
        type="button"
        className={styles.big}
        style={{ aspectRatio: ratio(photo) }}
        onClick={(event) => open(all.indexOf(photo), event.currentTarget)}
        aria-label={t.enlarge(photo.alt)}
      >
        {previous !== null ? (
          <Image
            key={`was-${photos[previous].id}`}
            src={photos[previous].src!}
            alt=""
            fill
            sizes="(min-width: 761px) 60vw, 100vw"
            className={styles.image}
          />
        ) : null}
        <Image
          key={photo.id}
          src={photo.src!}
          alt=""
          fill
          sizes="(min-width: 761px) 60vw, 100vw"
          className={`${styles.image} ${previous !== null ? styles.enter : ""}`}
        />
      </button>

      <div className={styles.nav}>
        <button type="button" className={styles.arrow} onClick={() => select(active - 1)} aria-label={t.previous}>
          <Chevron back />
        </button>
        <button type="button" className={styles.arrow} onClick={() => select(active + 1)} aria-label={t.next}>
          <Chevron />
        </button>
      </div>

      <div className={styles.window}>
        <ul className={styles.track} style={{ "--first": first, "--per": perView } as CSSProperties}>
          {photos.map((item, i) => {
            const visible = i >= first && i < first + perView;
            return (
              <li key={item.id} className={styles.item} style={{ aspectRatio: ratio(item) }}>
                <button
                  type="button"
                  className={`${styles.thumb} ${i === active ? styles.current : ""}`}
                  onClick={() => select(i)}
                  aria-label={item.alt}
                  aria-pressed={i === active}
                  tabIndex={visible ? 0 : -1}
                >
                  <Image src={item.src!} alt="" fill sizes="(min-width: 761px) 15vw, 33vw" className={styles.image} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {viewer}
    </div>
  );
}
