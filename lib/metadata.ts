import type { Metadata } from "next";
import { type Content, site } from "./content";

export const pageMetadata = (t: Content, path: string): Metadata => ({
  metadataBase: new URL(site.url),
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: path, languages: { "pt-BR": "/", en: "/en" } },
  openGraph: {
    title: t.meta.title,
    description: t.meta.ogDescription,
    type: "website",
    url: path,
    locale: t.meta.locale,
  },
});
