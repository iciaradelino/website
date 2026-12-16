import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { getCopy, v2Path } from "@/lib/v2/copy";
import styles from "./Footer.module.css";

const EMAIL = "yukan.photography@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/gonzalo-gallego-hernandez-574a1638a/";

/** Pie de la versión 2: marca, navegación y contacto, con el bosque a plumilla debajo. */
export function Footer({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const f = t.base.footer;

  const nav = [
    { href: v2Path(lang, "/historias"), label: t.nav.stories },
    { href: v2Path(lang, "/fotos"), label: t.nav.photos },
    { href: v2Path(lang, "/cortos"), label: t.nav.films },
    { href: `${v2Path(lang)}#about`, label: t.nav.about },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <p className={styles.logo}>Yukan</p>
          <p className={styles.tagline}>{t.base.meta.siteDescription}.</p>
          <div className={styles.small}>
            <p>{t.footer.rights}</p>
            <p>
              {f.madeBy}{" "}
              <a href="https://iciaradelino.vercel.app" target="_blank" rel="noreferrer">
                Iciar Adeliño
              </a>
            </p>
          </div>
        </div>
        <nav className={styles.group} aria-label={f.navLabel}>
          <p className={styles.label}>{f.navigation}</p>
          <ul className={styles.links}>
            {nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.group}>
          <p className={styles.label}>{f.contact}</p>
          <ul className={styles.links}>
            <li>
              <a href={`mailto:${EMAIL}`} className={styles.link}>
                {t.footer.email}
              </a>
            </li>
            <li>
              <a href={LINKEDIN} className={styles.link} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <a href={`mailto:${EMAIL}`} className={styles.address}>
            {EMAIL}
          </a>
        </div>
      </div>
      <div className={styles.forest} aria-hidden />
    </footer>
  );
}
