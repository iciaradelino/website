import type { Metadata } from "next";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { PhotoMasonry } from "@/components/v2/PhotoMasonry";
import { getDictionary, type Lang } from "@/lib/i18n";
import { getPhotos } from "@/lib/photos";
import { getCopy } from "@/lib/v2/copy";
import ui from "@/components/v2/ui.module.css";

type PageProps = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { meta } = getDictionary((await params).lang);
  return { title: `${meta.photosTitle} · ${meta.siteTitle}`, description: meta.photosDescription };
}

export default async function V2Photos({ params }: PageProps) {
  const { lang } = await params;
  const t = getCopy(lang);

  return (
    <>
      <Header />
      <main>
        <header className={ui.pageHead}>
          <h1 className={ui.h1}>{t.photos.heading}</h1>
          <p className={ui.pageLine}>{t.photos.line}</p>
        </header>
        <PhotoMasonry photos={getPhotos(lang)} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
