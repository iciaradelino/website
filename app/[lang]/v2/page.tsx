import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/v2/FadeIn";
import { FilmShowcase } from "@/components/v2/FilmShowcase";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { HeroCarousel } from "@/components/v2/HeroCarousel";
import { getCortos } from "@/lib/cortos";
import type { Lang } from "@/lib/i18n";
import { getPhotos, type Photo } from "@/lib/photos";
import { getStories, readingMinutes, storyExcerpt } from "@/lib/stories";
import { getCopy, v2Path } from "@/lib/v2/copy";
import ui from "@/components/v2/ui.module.css";
import styles from "@/components/v2/Landing.module.css";

type PageProps = { params: Promise<{ lang: Lang }> };

/** Fotos del carrusel de la portada (todas verticales, 3:4). */
const CAROUSEL = [
  "doble-arcoiris",
  "eclipse-horizonte-vertical",
  "islote-atardecer",
  "flores-rojas-medina",
  "escaleras",
  "anciano-palmeras",
];

/**
 * Fotos de la sección de fotografías: un mosaico a la derecha (una grande y dos
 * pequeñas) y una fila de cinco debajo, a todo el ancho.
 */
const PHOTO_MOSAIC = ["senal-mar", "calle-de-noche", "rebano-ovejas"];
const PHOTO_ROW = ["duna", "gasolinera-abandonada", "skater", "puerto-noche", "carretera-atardecer"];

/** Las historias que se listan bajo la destacada (la destacada es la primera). */
const LISTED_STORIES = ["el-limite-de-un-poeta", "algas", "la-incertidumbre-del-calor"];

const byFile = (photos: Photo[], name: string) =>
  photos.find((photo) => photo.src === `/fotos/${name}.jpg`);

export default async function V2Home({ params }: PageProps) {
  const { lang } = await params;
  const t = getCopy(lang);
  const stories = getStories(lang);
  const photos = getPhotos(lang);
  const films = getCortos(lang);

  const carousel = CAROUSEL.map((name) => byFile(photos, name)).filter((p): p is Photo => !!p);
  const mosaic = PHOTO_MOSAIC.map((name) => byFile(photos, name)).filter((p): p is Photo => !!p);
  const photoRow = PHOTO_ROW.map((name) => byFile(photos, name)).filter((p): p is Photo => !!p);
  const featured = stories[0];
  const listed = LISTED_STORIES.map((slug) => stories.find((s) => s.slug === slug)).filter(
    (s): s is (typeof stories)[number] => !!s,
  );
  const storyHref = (slug: string) => v2Path(lang, `/historias/${slug}`);

  const index = [
    { href: "#stories", label: t.nav.stories, count: stories.length },
    { href: "#photographs", label: t.nav.photos, count: photos.length },
    { href: "#films", label: t.nav.films, count: films.length },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Portada: la frase, el índice de las tres disciplinas y el carrusel. */}
        <section className={styles.hero}>
          <div className={styles.heroLeft}>
            <h1 className={styles.statement}>{t.statement}</h1>
            <ul className={styles.index}>
              {index.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.indexLink}>
                    <span className={styles.indexWord}>{item.label}</span>
                    <span className={styles.indexCount}>{item.count}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.heroRight}>
            <HeroCarousel photos={carousel} />
          </div>
        </section>

        {/* Historias */}
        <section id="stories" className={`${styles.section} ${styles.stories} ${styles.divided}`}>
          <div className={ui.grid}>
            <div className={ui.head}>
              <h2 className={ui.h2}>{t.stories.heading}</h2>
              <p className={ui.line}>{t.stories.line}</p>
              <Link href={v2Path(lang, "/historias")} className={ui.textLink}>
                {t.stories.all(stories.length)}
              </Link>
            </div>
            <div className={ui.body}>
              {featured ? (
                <Link href={storyHref(featured.slug)} className={styles.featured}>
                  <p className={styles.firstLine} lang={featured.lang}>
                    {storyExcerpt(featured)}
                  </p>
                  <p className={styles.featuredTitle} lang={featured.lang}>
                    {featured.title}
                  </p>
                  <p className={styles.featuredSummary}>{featured.summary}</p>
                  <p className={styles.minutes}>{t.base.stories.minRead(readingMinutes(featured))}</p>
                </Link>
              ) : null}
              <ul className={styles.storyList}>
                {listed.map((story) => (
                  <li key={story.id}>
                    <Link href={storyHref(story.slug)} className={styles.storyRow}>
                      <span className={styles.storyTitle} lang={story.lang}>
                        {story.title}
                      </span>
                      <span className={styles.storySummary}>{story.summary}</span>
                      <span className={styles.storyMinutes}>{readingMinutes(story)} min</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.grass} aria-hidden />
        </section>

        {/* Fotografías */}
        <section id="photographs" className={`${styles.section} ${styles.photos} ${styles.divided}`}>
          <div className={ui.grid}>
            <div className={ui.head}>
              <h2 className={ui.h2}>{t.photos.heading}</h2>
              <p className={ui.line}>{t.photos.line}</p>
              <Link href={v2Path(lang, "/fotos")} className={ui.textLink}>
                {t.photos.all(photos.length)}
              </Link>
            </div>
            <ul className={`${ui.body} ${styles.mosaic}`}>
              {mosaic.map((photo, i) => (
                <li key={photo.id} className={i === 0 ? styles.mosaicBig : undefined}>
                  <Link href={v2Path(lang, "/fotos")} aria-label={photo.alt} className={styles.photoLink}>
                    <FadeIn className={styles.photoBox}>
                      <Image
                        src={photo.src!}
                        alt=""
                        fill
                        sizes={i === 0 ? "(min-width: 761px) 40vw, 100vw" : "(min-width: 761px) 20vw, 50vw"}
                        className={styles.cover}
                      />
                    </FadeIn>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={styles.photoRow}>
              {photoRow.map((photo) => (
                <li key={photo.id}>
                  <Link href={v2Path(lang, "/fotos")} aria-label={photo.alt} className={styles.photoLink}>
                    <FadeIn className={styles.photoBox}>
                      <Image src={photo.src!} alt="" fill sizes="(min-width: 761px) 20vw, 50vw" className={styles.cover} />
                    </FadeIn>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cortos, sobre negro en los dos esquemas de color */}
        <section id="films" className={`${styles.section} ${styles.films}`}>
          <FilmShowcase
            films={films}
            heading={t.films.heading}
            line={t.films.line}
            allLabel={t.films.all}
            allHref={v2Path(lang, "/cortos")}
            playLabel={t.films.play}
          />
        </section>

        {/* Sobre mí */}
        <section id="about" className={`${styles.section} ${styles.about}`}>
          <div className={ui.grid}>
            <FadeIn className={styles.aboutPhoto}>
              <Image src="/sobre-mi.jpg" alt={t.base.about.photoAlt} fill sizes="(min-width: 761px) 45vw, 100vw" className={styles.cover} />
            </FadeIn>
            <div className={styles.aboutText}>
              <p className={styles.kicker}>{t.base.about.kicker}</p>
              <h2 className={styles.hello}>{t.base.about.hello}</h2>
              <p className={styles.lead}>
                {t.base.about.leadStart} {t.base.about.leadEm}.
              </p>
              {t.base.about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 20)} className={styles.aboutBody}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
