"use client";

import { useEffect } from "react";

// Mantém o atributo lang do <html> certo ao trocar de idioma (leitores de tela e tradutor do navegador usam).
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}
