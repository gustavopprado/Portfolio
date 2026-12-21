import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gustavo do Prado — Desenvolvedor Full Stack",
  description:
    "Desenvolvo aplicações web que substituem planilhas e processos manuais, integradas a ERP e às ferramentas do Google.",
  openGraph: {
    title: "Gustavo do Prado — Desenvolvedor Full Stack",
    description: "Aplicações web do levantamento ao deploy. Curitiba, PR.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
