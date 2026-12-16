import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { storyExcerpt, type Story } from "@/lib/stories";
import { v2Path } from "@/lib/v2/copy";
import styles from "./StoryBands.module.css";

/**
 * La foto de Gonzalo que acompaña a cada historia (la misma que en la web
 * actual) y el punto de la foto que debe quedar a la vista al recortarla.
 */
const backgrounds: Record<string, { src: string; position?: string }> = {
  "aquel-prado-en-el-que-vivimos": { src: "/fotos/hierba.jpg" },
  "arenas-sin-playa": { src: "/fotos/playa.jpg", position: "center 70%" },
  algas: { src: "/fotos/palmeras-reflejo.jpg" },
  "el-limite-de-un-poeta": { src: "/fotos/roca.jpg" },
  "la-incertidumbre-del-calor": { src: "/fotos/desierto.jpg", position: "center 60%" },
  "el-frio-del-filo": { src: "/fotos/eclipse.jpg", position: "center 45%" },
  "la-luz-esta-al-principio-del-tunel": { src: "/fotos/tunel.jpg" },
  "en-el-pasillo-de-mi-casa": { src: "/fotos/eclipse-horizonte.jpg", position: "center 65%" },
  "el-teatro": { src: "/fotos/barca-fuego.jpg" },
  goldie: { src: "/fotos/eclipse-horizonte-vertical.jpg", position: "center 55%" },
  "dont-ever-change": { src: "/fotos/llanura-tormenta.jpg" },
  "two-beautiful-bodies": { src: "/fotos/arcoiris-lago.jpg", position: "center 80%" },
};

/** Cuanto más larga la frase, más pequeña la letra. */
function sizeClass(excerpt: string) {
  return excerpt.length < 60 ? styles.large : excerpt.length < 130 ? styles.medium : styles.small;
}

/** Cada historia, una franja a todo el ancho con su foto de fondo y su primera frase encima. */
export function StoryBands({ stories, lang }: { stories: Story[]; lang: Lang }) {
  return (
    <ol className={styles.list}>
      {stories.map((story, index) => {
        const background = backgrounds[story.slug];
        const excerpt = storyExcerpt(story);
        return (
          <li key={story.id} className={index % 2 ? styles.right : undefined}>
            <Link href={v2Path(lang, `/historias/${story.slug}`)} className={styles.band}>
              {background ? (
                <Image
                  src={background.src}
                  alt=""
                  fill
                  sizes="100vw"
                  className={styles.photo}
                  style={{ objectPosition: background.position ?? "center" }}
                />
              ) : null}
              <span className={styles.content}>
                <span className={`${styles.excerpt} ${sizeClass(excerpt)}`} lang={story.lang}>
                  “{excerpt}”
                </span>
                <span className={styles.title} lang={story.lang}>
                  {story.title}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
