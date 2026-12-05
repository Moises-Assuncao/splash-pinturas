# Splash Pinturas

Site de uma página feito com **Next.js (App Router) + TypeScript**, exportado como site estático (rápido no celular e barato de hospedar).

## Rodar no computador
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # gera o site pronto na pasta /out
```

## Onde mudar cada coisa
| O que | Onde |
|---|---|
| Todos os **"campo a inserir"** (garantia, obras entregues, depoimentos, SP, Instagram, e-mail, CNPJ, dias de atendimento) | Procure por `<Ph />` em `app/page.tsx` e `components/Hero.tsx`, e por `reviews` em `lib/site.ts` |
| WhatsApp, endereço, horário, domínio | `lib/site.ts` |
| Textos dos serviços e tipos de tinta | `lib/site.ts` |
| **Fotos do portfólio** | Coloque o arquivo (.webp, até 1600 px) em `public/portfolio/` e preencha o `src` em `portfolio` (`lib/site.ts`), ex.: `src: "/portfolio/obra-1.webp"` |
| Foto de "Como funciona" | `processPhoto` em `lib/site.ts` |
| Cores | `colors` em `lib/site.ts` e as variáveis no topo de `app/globals.css` |
| Logo | `public/logo.webp` (troque pelo SVG ou PNG transparente quando o cliente enviar) |

## Antes de publicar
1. Defina o domínio: crie `.env.production` com `NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br` (usado no sitemap, no SEO e no compartilhamento).
2. Troque o bloco de mapa em `app/page.tsx` por um `<iframe>` do Google Maps (Compartilhar > Incorporar mapa).
3. Publique em **Vercel, Netlify ou Cloudflare Pages** (comando `npm run build`, pasta de saída `out`).
4. Crie o **Google Meu Negócio** só com o endereço de Manaus e cadastre o site no **Google Search Console** enviando `/sitemap.xml`.

O formulário de orçamento não usa servidor: monta a mensagem e abre o WhatsApp da empresa.
