import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { formatDate, getDictionary, locales, type Lang } from "@/lib/i18n";
import { getStory, isSectionBreak, readingMinutes, storySlugs } from "@/lib/stories";
import { getCopy, v2Path } from "@/lib/v2/copy";
import styles from "@/components/v2/Story.module.css";

type PageProps = { params: Promise<{ lang: Lang; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => storySlugs.map((slug) => ({ lang, slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const { meta } = getDictionary(lang);
  const story = getStory(lang, slug);
  if (!story) return { title: meta.storyFallback };
  return { title: `${story.title} · ${meta.siteTitle}`, description: story.summary };
}

export default async function V2Story({ params }: PageProps) {
  const { lang, slug } = await params;
  const t = getCopy(lang);
  const story = getStory(lang, slug);
  if (!story) notFound();

  return (
    <>
      <Header />
      <main>
        <article className={styles.article} lang={story.lang}>
          <header className={styles.head}>
            <Link href={v2Path(lang, "/historias")} className={styles.back} lang={lang}>
              {t.stories.back}
            </Link>
            <h1 className={styles.title}>{story.title}</h1>
            {story.epigraph ? <p className={styles.epigraph}>{story.epigraph}</p> : null}
            <p className={styles.meta} lang={lang}>
              {story.date ? (
                <>
                  <time dateTime={story.date}>{formatDate(lang, story.date)}</time>,{" "}
                </>
              ) : null}
              {t.base.stories.minRead(readingMinutes(story))}
            </p>
          </header>
          <div className={styles.text}>
            {story.content.map((paragraph, index) =>
              isSectionBreak(paragraph) ? (
                <hr key={index} className={styles.break} />
              ) : (
                <p key={index}>{paragraph}</p>
              ),
            )}
          </div>
          {story.note ? (
            <aside className={styles.note} aria-label={t.base.stories.authorNote} lang={lang}>
              <p className={styles.noteLabel}>{t.base.stories.authorNote}</p>
              <p>{story.note}</p>
            </aside>
          ) : null}
          <Link href={v2Path(lang, "/historias")} className={styles.backEnd} lang={lang}>
            {t.stories.back}
          </Link>
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
