# Hyperin — Documentação

Site de documentação do [Hyperin](https://www.npmjs.com/package/hyperin) (v0.4.1),
microframework web para Node.js ≥ 20.11 em TypeScript/JavaScript — inspirado na
estrutura das docs do Node.js/Express: landing, guia, referência da API, busca,
tema claro/escuro e exemplos copiáveis.

- Framework: [github.com/luas10c/hyperin](https://github.com/luas10c/hyperin)
- Pacote: [npmjs.com/package/hyperin](https://www.npmjs.com/package/hyperin)

## Páginas

- `/` — landing (hero, quick start, recursos, índice da documentação)
- `/guia/comecando` · `/guia/rotas` · `/guia/middleware` · `/guia/request-response` · `/guia/validacao`
- `/guia/middlewares-embutidos` · `/guia/openapi-scalar` · `/guia/websockets` · `/guia/logger` · `/guia/producao`
- `/referencia/api` — referência completa

## Desenvolvimento

```bash
npm install
npm run dev     # astro dev
npm run build   # astro build (estático)
npm run check   # astro check
npm run lint
npm test
```

Versão e links ficam em `src/data/site.ts`; a navegação da documentação em
`src/data/docs.ts`. Layout das páginas de doc: `src/layouts/docs.astro`.

## Logo, favicon e OG

Arquivos finais:

- Logo (ícone + wordmark): `src/assets/logo.svg`, renderizada por
  `src/components/logo.astro`. O SVG é branco fixo; `globals.css` sobrescreve
  o `fill` das paths para `currentColor`, acompanhando o tema claro/escuro.
- Favicon / apple-touch-icon: `public/icon.png` (2048×2048), referenciado em
  `src/layouts/main.astro`.
- Imagem OG/Twitter: `public/og.jpeg` (2400×1260).

Prompts usados na geração (referência para regenerar/derivar variações):

### Prompt da logo (header / README / redes sociais)

```text
Create a minimalist developer-tool logo for a fast Node.js web microframework
called "Hyperin". Concept: a bold geometric letter "H" merged with a lightning
bolt, suggesting speed and routing. Flat vector style, dark background
(#080808), vibrant midnight-violet gradient (#8b5cf6 → #6d28d9), generous
negative space, no text besides a clean wordmark "hyperin" in lowercase
geometric sans-serif next to the icon. Crisp edges, no gradients noise, no
3D, no shadow heavy, suitable for a website header at 36px and for GitHub
README. Square 1024x1024, icon centered, transparent or dark background.
```

### Prompt do favicon / app icon

```text
Create a favicon/app-icon version of the Hyperin logo: a rounded square
(20% radius) filled with a midnight-violet gradient (#8b5cf6 → #6d28d9),
with a single bold white geometric "H" whose crossbar is a lightning bolt,
centered, high contrast, legible at 16x16 pixels. Flat vector, no text,
no details smaller than 10% of the canvas. Export 1024x1024 PNG; it will be
downscaled to 16/32/180px favicons and apple-touch-icon.
```

### Prompt da imagem OG (preview ao compartilhar o link)

```text
Create a 1200x630 social preview image for the Hyperin documentation site.
Dark background (#080808). Left side: huge bold lowercase wordmark "hyperin"
with the lightning-H icon, subtitle "The fastest microframework for Node.js"
in muted gray. Right side: a minimal dark code editor card showing a tiny
TypeScript snippet: import { hyperin } from 'hyperin' / app.get('/',
() => ({ message: 'Hello World' })). Midnight violet (#8b5cf6)
accents, lots of negative space, flat modern dev-tool aesthetic,
high contrast, no people, no watermarks.
```

Para trocar as imagens: substitua os arquivos acima mantendo os mesmos
caminhos/nomes — nenhum outro ajuste é necessário.
