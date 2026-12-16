"use client";

import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { WaveViewer } from "@/components/WaveViewer";
import type { Photo } from "@/lib/photos";
import styles from "./PhotoViewer.module.css";

/**
 * La misma vista ampliada que la web original: en pantallas anchas, la foto
 * grande a la derecha y el resto en una tira vertical a la izquierda que ondula
 * al desplazarse; en el móvil, el visor a pantalla completa.
 */
export function usePhotoViewer(photos: Photo[]) {
  const [wave, setWave] = useState<{ index: number; origin: DOMRect } | null>(null);
  const [single, setSingle] = useState<number | null>(null);

  const open = (index: number, from: HTMLElement) => {
    if (index < 0) return;
    if (window.matchMedia("(min-width: 720px)").matches) {
      setWave({ index, origin: from.getBoundingClientRect() });
    } else {
      setSingle(index);
    }
  };

  const viewer = (
    <div className={styles.viewer}>
      <Lightbox photos={photos} index={single} onChange={setSingle} />
      <WaveViewer
        photos={photos}
        index={wave?.index ?? null}
        origin={wave?.origin}
        onClose={() => setWave(null)}
      />
    </div>
  );

  return { open, viewer };
}
