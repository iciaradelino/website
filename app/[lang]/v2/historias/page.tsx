import type { Metadata } from "next";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { StoryBands } from "@/components/v2/StoryBands";
import { getDictionary, type Lang } from "@/lib/i18n";
import { getStories } from "@/lib/stories";
import { getCopy } from "@/lib/v2/copy";
import ui from "@/components/v2/ui.module.css";

type PageProps = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { meta } = getDictionary((await params).lang);
  return { title: `${meta.storiesTitle} · ${meta.siteTitle}`, description: meta.storiesDescription };
}

export default async function V2Stories({ params }: PageProps) {
  const { lang } = await params;
  const t = getCopy(lang);
  const stories = getStories(lang);

  return (
    <>
      <Header />
      <main>
        <header className={ui.pageHead}>
          <h1 className={ui.h1}>{t.base.stories.pageTitle}</h1>
          <p className={ui.pageLine}>{t.stories.pageLine(stories.length)}</p>
        </header>
        <StoryBands stories={stories} lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
