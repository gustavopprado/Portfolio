# Portfólio — Gustavo do Prado

Landing page pessoal de Gustavo do Prado, desenvolvedor full stack em Curitiba, PR.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- CSS puro em `app/globals.css` (sem framework de estilo)
- Fontes self-hosted via Fontsource: Bricolage Grotesque, Inter e JetBrains Mono
- Ícones do [Lucide](https://lucide.dev) (licença ISC), embutidos como SVG
- Página 100% estática, pronta para a Vercel

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Estrutura

```
app/
  layout.tsx      metadados, fontes e CSS global
  page.tsx        todas as seções da página
  globals.css     tokens de cor, layout e animações
components/
  Terminal.tsx    terminal animado (começa quando aparece na tela)
  Icons.tsx       ícones SVG do Lucide
lib/
  content.ts      TODO o texto do site — edite aqui
public/
  curriculo-gustavo-do-prado.pdf
```

## Como editar

- **Textos, projetos, números e links:** `lib/content.ts`.
- **Cores:** variáveis no topo de `app/globals.css` (`--grad` é o degradê principal).
- **Currículo:** substitua `public/curriculo-gustavo-do-prado.pdf` mantendo o nome.

## Acessibilidade

Todas as animações param quando o sistema está com "reduzir movimento" ativado
(`prefers-reduced-motion`). O terminal mostra todas as linhas de uma vez nesse caso.

## Deploy

Importe o repositório na [Vercel](https://vercel.com/new). Não há variáveis de ambiente.
Cada push na branch `main` publica uma nova versão.
