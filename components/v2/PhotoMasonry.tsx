"use client";

import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { useDictionary } from "@/lib/useLang";
import { FadeIn } from "./FadeIn";
import { usePhotoViewer } from "./PhotoViewer";
import styles from "./PhotoMasonry.module.css";

/** Reparte las fotos en columnas, cada una en la más corta, sin recortarlas. */
function distribute(photos: Photo[], count: number) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] as Photo[] }));
  for (const photo of photos) {
    const shortest = columns.reduce((min, col) => (col.height < min.height ? col : min));
    shortest.items.push(photo);
    shortest.height += photo.height / photo.width;
  }
  return columns.map((col) => col.items);
}

/** Todas las fotos, sin textos: tres columnas en pantallas anchas y dos en el móvil. */
export function PhotoMasonry({ photos }: { photos: Photo[] }) {
  const enlargeLabel = useDictionary().photos.enlarge;
  const viewable = photos.filter((photo) => photo.src);
  const { open, viewer } = usePhotoViewer(viewable);

  const layout = (count: number, className: string) => (
    <div className={`${styles.grid} ${className}`}>
      {distribute(viewable, count).map((column, i) => (
        <ul key={i} className={styles.column}>
          {column.map((photo) => (
            <li key={photo.id}>
              <button
                type="button"
                className={styles.zoom}
                onClick={(event) => open(viewable.indexOf(photo), event.currentTarget)}
                aria-label={enlargeLabel(photo.alt)}
              >
                <FadeIn>
                  <Image
                    src={photo.src!}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes={count === 3 ? "33vw" : "50vw"}
                    className={styles.photo}
                  />
                </FadeIn>
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <>
      {layout(3, styles.wide)}
      {layout(2, styles.narrow)}
      {viewer}
    </>
  );
}
