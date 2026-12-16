import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import theme from "@/components/v2/theme.module.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-v2-serif",
  display: "swap",
});

// Versión en pruebas: no aparece en los buscadores ni en el menú de la web actual.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${newsreader.variable} ${theme.root}`}>{children}</div>;
}
