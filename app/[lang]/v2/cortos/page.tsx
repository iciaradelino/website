import type { Metadata } from "next";
import { FilmPlayer } from "@/components/v2/FilmPlayer";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { getCortos } from "@/lib/cortos";
import { getDictionary, type Lang } from "@/lib/i18n";
import { FILMS_READY, getCopy } from "@/lib/v2/copy";
import styles from "@/components/v2/Films.module.css";

type PageProps = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { meta } = getDictionary((await params).lang);
  return { title: `${meta.cortosTitle} · ${meta.siteTitle}`, description: meta.cortosDescription };
}

export default async function V2Films({ params }: PageProps) {
  const { lang } = await params;
  const t = getCopy(lang);
  const films = getCortos(lang);

  return (
    <>
      <Header />
      <main>
        {FILMS_READY ? (
          <section className={styles.screen}>
            <header className={styles.head}>
              <h1 className={styles.h1}>{t.films.heading}</h1>
              <p className={styles.line}>{t.films.line}</p>
            </header>
            {films.map((film) => (
              <article key={film.id} className={styles.film}>
                <FilmPlayer film={film} poster={`/v2/${film.slug}.jpg`} playLabel={t.films.play} />
                <div className={styles.info}>
                  <h2 className={styles.title}>{film.title}</h2>
                  <p className={styles.meta}>
                    {film.year}, {film.duration}
                  </p>
                  {film.synopsis ? <p className={styles.synopsis}>{film.synopsis}</p> : null}
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className={`${styles.screen} ${styles.soon}`}>
            <h1 className={styles.h1}>{t.films.heading}</h1>
            <p className={styles.soonText}>{t.films.soon}</p>
          </section>
        )}
      </main>
      <Footer lang={lang} />
    </>
  );
}
