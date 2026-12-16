"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./StoryAccordion.module.css";

export type AccordionStory = {
  id: string;
  href: string;
  lang?: string;
  title: string;
  summary: string;
  excerpt: string;
  minutes: number;
  minRead: string;
};

/**
 * Historias de la portada: cada fila se abre para mostrar su primera frase y
 * un enlace para leerla, y se cierra al pulsarla de nuevo. Se abre una cada vez.
 */
export function StoryAccordion({ stories, readLabel }: { stories: AccordionStory[]; readLabel: string }) {
  const [open, setOpen] = useState<string | null>(stories[0]?.id ?? null);

  return (
    <ul className={styles.list}>
      {stories.map((story) => {
        const isOpen = open === story.id;
        const panelId = `story-panel-${story.id}`;
        return (
          <li key={story.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.row}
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
              <div className={styles.panelInner} inert={!isOpen}>
                <Link href={story.href} className={styles.firstLine} lang={story.lang}>
                  {story.excerpt}
                </Link>
                <p className={styles.meta}>
                  <span>{story.minRead}</span>
                  <Link href={story.href} className={styles.read}>
                    {readLabel}
                  </Link>
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
