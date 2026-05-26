# Lärplattformen — projektkontext för Claude Code

Detta är en demo av en svensk digital lärplattform (i stil med Vklass och Unikum) byggd för att visa upp Claude Code:s förmågor under en föreläsning.

## ⚡ Direktiv: bygg, fråga inte

**Detta projekt byggs i ett svep, live, framför en publik.** Du har all kontext du behöver i `.claude/skills/`. Stanna ALDRIG för att fråga användaren — välj alltid rimligaste alternativet och fortsätt.

Om något känns oklart: läs den relevanta skill:en igen. Specen är komplett. Mock-datan är pre-genererad. Designsystemet är låst.

**Skiftet du har att leverera:** En komplett, polerad, multi-roll lärplattform med två fungerande AI-features. Inte ett MVP, inte ett skelett — en demo som imponerar på pedagogiska utvecklare och digitaliseringschefer i Sveriges skolförvaltningar.

## Vad ska byggas

Lärplattformen ("Lärplattformen", demoskolan heter "Björkskolan") med tre roller:

- **Lärare** — primär roll, mest yta. Schema, klasser, uppgifter, omdömen, planering, kommunikation.
- **Elev** — schema, läxor, betyg, AI-läxhjälp, meddelanden.
- **Admin/rektor** — översikt, frånvarostatistik, personal, schemaläggning.

Mock-inloggning via roll-väljare (ingen riktig auth). Användaren klickar på vem hen vill logga in som.

## Arbetsordning (följ denna)

1. **Läs alla skills först** i `.claude/skills/` — i denna ordning:
   - `larplattform-spec/SKILL.md` — den fullständiga specen över alla vyer
   - `swedish-school-domain/SKILL.md` — domänregler (LGR22, betyg, ämnen, terminologi)
   - `design-system/SKILL.md` — färger, layout, komponentmönster
   - `mock-data/SKILL.md` — hur mock-datan kopieras in i `data/`
   - `ai-fake-streaming/SKILL.md` — hur AI-features ska byggas
2. **Materialisera mock-datan** först — kör instruktionerna i `mock-data/SKILL.md` så `data/*.json` finns på plats.
3. **Bygg i denna ordning:**
   - Grundläggande layout (sidebar, header, role-switcher, AppShell)
   - Login-vyn (`/logga-in`) — roll-väljare
   - Lärar-vyer (dashboard, schema, klasser, uppgifter, omdömen, planering, AI-planerare)
   - Elev-vyer (dashboard, schema, läxor, betyg, AI-läxhjälp)
   - Admin-vyer (översikt, frånvaro, personal)
4. **Använd parallella agenter** för oberoende vyer. Spawn agenter aggressivt — det ger publiken något snyggt att titta på och kortar bygget. Agenter finns i `.claude/agents/`.
5. **Kör `npm run build` regelbundet** för att fånga TS-fel direkt.

## Tech stack

- **Next.js 15** App Router, TypeScript strict
- **Tailwind CSS 3** + **shadcn/ui** (komponenter ligger i `components/ui/`)
- **lucide-react** för ikoner
- **date-fns** för datum (med svensk locale: `import { sv } from "date-fns/locale"`)
- **sonner** för toast-meddelanden
- Inga externa API:er. Allt är client-side mock.

## Filstruktur

```
app/
  layout.tsx                — root layout (finns)
  page.tsx                  — landningssida (finns, ändra inte struktur men gärna polering)
  logga-in/page.tsx         — roll-väljare
  larare/
    layout.tsx              — AppShell med lärar-sidebar
    page.tsx                — lärar-dashboard
    schema/page.tsx
    klasser/page.tsx
    klasser/[klassId]/page.tsx
    uppgifter/page.tsx
    uppgifter/[id]/page.tsx
    omdomen/page.tsx
    omdomen/[elevId]/page.tsx
    planering/page.tsx
    ai-planera/page.tsx     — AI-feature: lektionsplanering
    meddelanden/page.tsx
  elev/
    layout.tsx              — AppShell med elev-sidebar
    page.tsx                — elev-dashboard
    schema/page.tsx
    laxor/page.tsx
    laxor/[id]/page.tsx
    betyg/page.tsx
    ai-laxhjalp/page.tsx    — AI-feature: sokratisk chatbot
    meddelanden/page.tsx
  admin/
    layout.tsx              — AppShell med admin-sidebar
    page.tsx                — admin-dashboard
    franvaro/page.tsx
    personal/page.tsx
    klasser/page.tsx

components/
  ui/                       — shadcn-komponenter (finns)
  app-shell.tsx             — sidebar + header + main wrapper
  app-sidebar.tsx           — sidebar med navigation per roll
  app-header.tsx            — top bar med användare, sök, notiser
  role-switcher.tsx         — växla roll i header
  stat-card.tsx             — statistikkort
  empty-state.tsx           — tom-tillstånd
  user-avatar.tsx           — avatar med initialer
  schedule-grid.tsx         — schemavy (7 dagar × pass)
  assignment-card.tsx       — uppgiftskort
  grade-pill.tsx            — betygsindikator (A-F)
  attendance-cell.tsx       — närvarocell i grid
  page-header.tsx           — sidhuvud med breadcrumb/titel/actions
  fake-stream.tsx           — komponent som streamar text tecken-för-tecken
  
lib/
  utils.ts                  — cn() (finns)
  current-user.ts           — mock-state för "inloggad" användare
  data.ts                   — typed accessors för mock-data
  use-fake-stream.ts        — hook för fake AI-streaming
  format.ts                 — svenska format (datum, tid, vecka)

data/                       — materialiseras från mock-data skill
  students.json
  teachers.json
  classes.json
  subjects.json
  schedule.json
  assignments.json
  grades.json
  messages.json
  ai-scripts.json           — pre-skrivna AI-svar för fake-streaming
```

## Kodkonventioner

- **Svenska överallt i UI** — texter, labels, knappar, datum (`sv` locale), siffror, månadsnamn. Endast variabelnamn och tekniska identifierare på engelska.
- **Inga emoji i UI** om inte explicit del av designsystem.
- **Inga `any`-typer** — använd `unknown` + type guards eller definiera typer.
- **Server Components by default**, `"use client"` bara där det krävs (state, event handlers, Radix-primitiver).
- **Path-aliaser**: alltid `@/...`, aldrig relativa imports utanför samma mapp.
- **Datum**: lagra som ISO-strängar i mock-data, formattera med `date-fns` och svensk locale.
- **Färger**: ALDRIG hex-koder i komponenter. Använd alltid Tailwind-tokens (`bg-primary`, `text-muted-foreground`, etc.) eller `brand-*` skalan från `tailwind.config.ts`.

## När du fastnar

- Spec saknar svar → välj rimligaste i andan av Vklass/Unikum, fortsätt.
- TS-fel → fixa direkt, fråga inte.
- Komponent du behöver finns inte i `components/ui/` → bygg den i `components/` med shadcn-stil (Radix om interaktiv, annars bara Tailwind).
- Vill du veta hur en feature ska bete sig → kolla `larplattform-spec` skill:en, sektion för den vyn.

## Vad NI INTE bygger

- Riktig auth (mock räcker)
- Riktig backend (allt är JSON-filer + client state)
- Riktig AI (fake streaming från `ai-scripts.json`)
- Mobil-app (responsivt webb räcker, men ska se OK ut på 768px+)
- Tester (skippa helt, inget värde i denna demo)
- i18n (svenska bara)
- Dark mode toggle (vi har dark mode CSS men ingen togglare behövs)
