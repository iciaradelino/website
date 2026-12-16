"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./FadeIn.module.css";

/** Las imágenes aparecen una sola vez, sin desplazarse, al entrar en pantalla. */
export function FadeIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${styles.fade} ${shown ? styles.shown : ""} ${className}`}>
      {children}
    </div>
  );
}
