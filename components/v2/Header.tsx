"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { LOCALE_COOKIE, locales, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";
import { getCopy, v2Path } from "@/lib/v2/copy";
import styles from "./Header.module.css";

/** Guarda el idioma elegido para que las próximas visitas a "/" lo respeten. */
function rememberLang(lang: Lang) {
  document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function Header() {
  const lang = useLang();
  const t = getCopy(lang);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // La misma página en el otro idioma: solo cambia el primer tramo de la ruta.
  const rest = pathname.slice(`/${lang}`.length);

  const links = [
    { href: v2Path(lang, "/historias"), label: t.nav.stories },
    { href: v2Path(lang, "/fotos"), label: t.nav.photos },
    { href: v2Path(lang, "/cortos"), label: t.nav.films },
    { href: `${v2Path(lang)}#about`, label: t.nav.about },
  ];

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const languages = (
    <div className={styles.lang} role="group" aria-label={t.base.nav.language}>
      {[...locales].reverse().map((code) =>
        code === lang ? (
          <span key={code} className={styles.langCurrent} aria-current="true">
            {code.toUpperCase()}
          </span>
        ) : (
          <Link
            key={code}
            href={`/${code}${rest}`}
            hrefLang={code}
            lang={code}
            className={styles.langOption}
            onClick={() => rememberLang(code)}
            scroll={false}
          >
            {code.toUpperCase()}
          </Link>
        ),
      )}
    </div>
  );

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ""}`}>
      <Link href={v2Path(lang)} className={styles.logo}>
        Yukan
      </Link>

      <div className={styles.desktop}>
        <nav aria-label={t.base.nav.main}>
          <ul className={styles.links}>
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.link} ${active ? styles.active : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {languages}
      </div>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="v2-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? t.nav.close : t.nav.menu}
      </button>

      <div
        id="v2-menu"
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label={t.base.nav.main}>
          <ul className={styles.panelLinks}>
            {links.map((link, i) => (
              <li key={link.href} style={{ "--i": i } as CSSProperties}>
                <Link href={link.href} className={styles.panelLink} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {languages}
      </div>
    </header>
  );
}
