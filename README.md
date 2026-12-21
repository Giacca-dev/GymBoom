# GymBoom

Sito vetrina in italiano per **GymBoom**, una palestra fittizia: landing page one-page con hero a slider, programmi, trainer, testimonianze, FAQ, orari e newsletter. Il progetto nasce come test di generazione di siti con agenti Claude Code.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack, `cacheComponents`) e React 19
- TypeScript in modalità strict
- Tailwind CSS v4 e componenti shadcn/ui basati su [Base UI](https://base-ui.com)
- [motion](https://motion.dev) per le animazioni, Embla Carousel per gli slider
- Three.js con React Three Fiber per la scena 3D
- lucide-react per le icone

## Requisiti

- Node.js 20 o superiore
- npm

## Avvio rapido

```bash
npm install
npm run dev
```

Il sito è disponibile su <http://localhost:3000>.

## Script

| Comando | Descrizione |
|---|---|
| `npm run dev` | Server di sviluppo |
| `npm run build` | Build di produzione |
| `npm run start` | Avvia la build di produzione |
| `npm run lint` | Controllo ESLint |

Prima di considerare un lavoro concluso devono passare `tsc`, `npm run lint` e `npm run build`.

## Struttura

```
src/
├── app/            Pagine (home, privacy, cookie), layout e stili globali
├── components/
│   ├── layout/     Header, footer, navigazione, logo, newsletter
│   ├── sections/   Sezioni della home (Hero, Programs, Trainers, Faq, ...)
│   ├── three/      Scena 3D
│   ├── ui/         Componenti shadcn/ui e primitive di animazione
│   └── legal/      Template delle pagine legali
├── content/        Tutti i testi e i dati del sito, tipizzati (types.ts)
└── lib/            Utility (cn)
docs/               Specifica di design e note di build
.claude/            Agenti e skill usati per generare il sito
```

## Modificare i contenuti

Testi, immagini, programmi, trainer, FAQ e orari stanno in [src/content/](src/content/), un file per sezione, tipizzati in `types.ts`. Le foto sono elencate in `images.ts` (Unsplash tramite `next/image`). Per cambiare il contenuto non serve toccare i componenti.

## Design

Palette scura con accento arancio ("boom"), titoli display maiuscoli, animazioni di reveal. Token e utility personalizzate sono in `src/app/globals.css`; dettagli in [docs/design-spec.md](docs/design-spec.md) e [docs/build-notes.md](docs/build-notes.md).

## Deploy su GitHub Pages

Il deploy è automatico: a ogni push su `main` la GitHub Action [.github/workflows/deploy.yml](.github/workflows/deploy.yml) compila il sito e lo pubblica su <https://giacca-dev.github.io/GymBoom/>.

Impostazione una tantum: nel repository vai su **Settings → Pages** e in **Source** scegli **GitHub Actions**.

Con `GITHUB_PAGES=true` (impostato dalla Action) [next.config.ts](next.config.ts) attiva l'export statico in `out/`, il base path `/GymBoom` e `images.unoptimized`, e disattiva `cacheComponents`, che non è compatibile con `output: "export"`. Per provarlo in locale:

```bash
GITHUB_PAGES=true npm run build   # PowerShell: $env:GITHUB_PAGES="true"; npm run build
```

## Note

- Il sito di riferimento è stato usato solo come ispirazione strutturale: testi, immagini, loghi e codice sono originali.
- Il logo è un wordmark SVG realizzato in `src/components/layout/Logo.tsx`.

## Licenza

Vedi [LICENSE](LICENSE).
