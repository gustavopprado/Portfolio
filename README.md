# Portfólio — Gustavo do Prado

Landing page pessoal de Gustavo do Prado, desenvolvedor full stack em Curitiba, PR.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- CSS puro em `app/globals.css` (sem framework de estilo)
- Fontes self-hosted via Fontsource: Bricolage Grotesque, Inter e JetBrains Mono
- Ícones do [Lucide](https://lucide.dev) (licença ISC), embutidos como SVG
- Português em `/` e inglês em `/en`
- Páginas 100% estáticas, prontas para a Vercel

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Estrutura

```
app/
  layout.tsx      fontes e CSS global
  page.tsx        página em português (/)
  en/page.tsx     página em inglês (/en)
  globals.css     tokens de cor, layout e animações
components/
  HomePage.tsx    todas as seções da página, usada pelos dois idiomas
  ResumeMenu.tsx  botão do currículo com as opções de idioma
  HtmlLang.tsx    atualiza o idioma do <html> na troca
  Terminal.tsx    terminal animado (começa quando aparece na tela)
  Icons.tsx       ícones SVG do Lucide
lib/
  content.ts      textos em português e dados comuns
  content.en.ts   textos em inglês
  metadata.ts     título, descrição e links entre idiomas
public/
  curriculo-gustavo-do-prado.pdf   currículo em português
  resume-gustavo-do-prado.pdf      currículo em inglês
```

## Como editar

- **Textos, projetos e números:** `lib/content.ts` e, em inglês, `lib/content.en.ts`. Mude nos dois.
- **Links e contatos:** `site`, no topo de `lib/content.ts`.
- **Cores:** variáveis no topo de `app/globals.css` (`--grad` é o degradê principal).
- **Currículo:** substitua os PDFs em `public/` mantendo os nomes.

## Acessibilidade

Todas as animações param quando o sistema está com "reduzir movimento" ativado
(`prefers-reduced-motion`). O terminal mostra todas as linhas de uma vez nesse caso.

## Deploy

Importe o repositório na [Vercel](https://vercel.com/new). Não há variáveis de ambiente.
Cada push na branch `main` publica uma nova versão.
