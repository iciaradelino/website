import { getDictionary, type Lang } from "@/lib/i18n";

/**
 * Textos de la versión 2 de la web. Lo que ya existe (sobre mí, títulos de
 * página, minutos de lectura…) se toma del diccionario principal; aquí solo
 * está lo que es nuevo en este diseño.
 */
const es = {
  statement: "La obra seleccionada de Gonzalo, escritor, fotógrafo y cineasta.",
  nav: {
    stories: "Historias",
    photos: "Fotografías",
    films: "Cortos",
    about: "Sobre mí",
    menu: "Menú",
    close: "Cerrar",
  },
  stories: {
    heading: "Historias",
    line: "Relatos y poemas.",
    all: (n: number) => `Las ${n} historias`,
    pageLine: (n: number) => `${n} relatos y poemas, cada uno con su primera frase.`,
    back: "Todas las historias",
    read: "Leer",
  },
  photos: {
    heading: "Fotografías",
    line: "Lugares y momentos que acompañan a las historias.",
    all: (n: number) => `Las ${n} fotografías`,
  },
  films: {
    heading: "Cortos",
    line: "Trabajos recientes para la pantalla.",
    all: "Todos los cortos",
    play: "Ver con sonido",
    pause: "Pausa",
    soon: "Próximamente",
  },
  footer: {
    rights: "© 2026 Gonzalo. Todos los derechos reservados.",
    email: "Correo",
  },
};

export type V2Copy = typeof es;

const en: V2Copy = {
  statement: "The selected work of Gonzalo, writer, photographer and filmmaker.",
  nav: {
    stories: "Stories",
    photos: "Photographs",
    films: "Short films",
    about: "About",
    menu: "Menu",
    close: "Close",
  },
  stories: {
    heading: "Stories",
    line: "Short fiction and poems.",
    all: (n: number) => `All ${n} stories`,
    pageLine: (n: number) => `${n} stories and poems, each listed by its first line.`,
    back: "All stories",
    read: "Read",
  },
  photos: {
    heading: "Photographs",
    line: "Places and moments that accompany the stories.",
    all: (n: number) => `All ${n} photographs`,
  },
  films: {
    heading: "Short films",
    line: "Recent work for the screen.",
    all: "All short films",
    play: "Play with sound",
    pause: "Pause",
    soon: "Coming soon",
  },
  footer: {
    rights: "© 2026 Gonzalo. All rights reserved.",
    email: "Email",
  },
};

const copies: Record<Lang, V2Copy> = { es, en };

export function getCopy(lang: Lang) {
  return { ...copies[lang], base: getDictionary(lang) };
}

/** Ruta dentro de la versión 2: ("en", "/fotos") → "/en/v2/fotos". */
export function v2Path(lang: Lang, path = "") {
  return `/${lang}/v2${path}`;
}

/**
 * Los cortos todavía no se publican: la página de cortos muestra «Próximamente»
 * (como la web actual). Al cambiarlo a `true` aparece la lista completa.
 */
export const FILMS_READY = false;
