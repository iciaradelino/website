"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./StoryAccordion.module.css";

export type AccordionStory = {
  id: string;
  href: string;
  lang?: string;
  title: string;
  summary: string;
  excerpt: string;
  minutes: number;
};

/**
 * Historias de la portada: cada fila se abre para mostrar su primera frase,
 * que lleva a la historia, y se cierra al pulsarla de nuevo. Se abre una cada vez.
 */
export function StoryAccordion({ stories }: { stories: AccordionStory[] }) {
  const [open, setOpen] = useState<string | null>(stories[0]?.id ?? null);
  const listRef = useRef<HTMLUListElement>(null);

  // La lista reserva el alto de la historia abierta más larga, así abrir o
  // cerrar no mueve lo que hay debajo.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const rows = [...list.querySelectorAll<HTMLElement>("[data-row]")];
      const panels = [...list.querySelectorAll<HTMLElement>("[data-panel]")];
      const closed = rows.reduce((sum, row) => sum + row.offsetHeight, 0) + rows.length;
      const tallest = Math.max(0, ...panels.map((panel) => panel.scrollHeight));
      list.style.minHeight = `${closed + tallest + 1}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list.parentElement ?? list);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={listRef} className={styles.list}>
      {stories.map((story) => {
        const isOpen = open === story.id;
        const panelId = `story-panel-${story.id}`;
        return (
          <li key={story.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.row}
                data-row
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : story.id)}
              >
                <span className={styles.title} lang={story.lang}>
                  {story.title}
                </span>
                <span className={styles.summary}>{story.summary}</span>
                <span className={styles.minutes}>{story.minutes} min</span>
                <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                  <path d="M2 8h12" />
                  <path className={styles.iconBar} d="M8 2v12" />
                </svg>
              </button>
            </h3>
            <div id={panelId} className={styles.panel} role="region" aria-label={story.title}>
              <div className={styles.panelInner} inert={!isOpen} data-panel>
                <Link href={story.href} className={styles.firstLine} lang={story.lang}>
                  {story.excerpt}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
