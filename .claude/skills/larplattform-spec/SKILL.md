---
name: larplattform-spec
description: Komplett funktionsspecifikation för Lärplattformen — varje vy, varje komponent, varje interaktion. Använd när du bygger eller ändrar en sida i `app/larare/`, `app/elev/`, `app/admin/`, eller någon delad komponent som visas i en App Shell.
---

# Lärplattformen — funktionsspecifikation

Detta är HUVUDDOKUMENTET. Bygger du en sida, hitta den här och följ specen exakt. Om något inte finns specat: välj i andan av Vklass/Unikum och fortsätt.

## Globala UI-mönster

### App Shell-layout (för alla inloggade vyer)

```
┌────────────┬─────────────────────────────────────────┐
│            │ Header (h-14, sticky)                   │
│            │  [breadcrumb] ........ [sök] [♪] [👤]  │
│  Sidebar   ├─────────────────────────────────────────┤
│  (w-64)    │                                         │
│            │  Main content                           │
│  Nav per   │  (max-w-7xl, p-6 lg:p-8)                │
│  roll      │                                         │
│            │                                         │
└────────────┴─────────────────────────────────────────┘
```

- Sidebar har `bg-sidebar text-sidebar-foreground`, alltså mörk.
- Sidebar innehåller: logo-rad högst upp, sedan nav-grupper, längst ner en "Roll: Lärare ▼" som öppnar roll-switcher.
- Sidebar är `hidden md:flex` på desktop, ersätts av Sheet (hamburgermeny) på mobil.
- Headern har breadcrumb till vänster (skapa från path), sök-input i mitten (cmdk-style men bara visuellt — ingen riktig sökning), notifikations-ikon med röd badge, och avatar-dropdown till höger.

### Navigationsgrupper per roll

**Lärare:**
- Översikt (icon: LayoutDashboard) → `/larare`
- Schema (icon: Calendar) → `/larare/schema`
- Klasser (icon: Users) → `/larare/klasser`
- Uppgifter (icon: ClipboardList) → `/larare/uppgifter`
- Omdömen (icon: GraduationCap) → `/larare/omdomen`
- Planering (icon: BookOpen) → `/larare/planering`
- AI-planera (icon: Sparkles, NY-badge) → `/larare/ai-planera`
- Meddelanden (icon: MessageSquare) → `/larare/meddelanden`

**Elev:**
- Översikt → `/elev`
- Schema → `/elev/schema`
- Läxor → `/elev/laxor`
- Betyg → `/elev/betyg`
- AI-läxhjälp (NY-badge, Sparkles) → `/elev/ai-laxhjalp`
- Meddelanden → `/elev/meddelanden`

**Admin/rektor:**
- Översikt → `/admin`
- Frånvaro → `/admin/franvaro`
- Personal → `/admin/personal`
- Klasser → `/admin/klasser`

### Roll-switcher

Längst ner i sidebaren: en knapp med rollens namn och en chevron. Klick öppnar en dropdown/popover med tre val (Lärare, Elev, Admin) som vid val gör `router.push("/larare" | "/elev" | "/admin")` och uppdaterar `current-user.ts` (zustand-style via React Context provider, eller bara `localStorage` + `useState`). Strunta i hydration-warningar — `suppressHydrationWarning` finns redan i `app/layout.tsx`.

### Sidhuvuden (page-header)

Varje vy börjar med en `<PageHeader>` med:
- Titel (text-2xl font-semibold tracking-tight)
- Beskrivning (text-sm text-muted-foreground)
- Eventuella actions (knappar) till höger

## Login-vy: `/logga-in`

**Layout:** Centerad kort med logotyp överst. Tre stora "kort" som varje representerar en demo-användare:
- "Anna Lindqvist, Lärare 4B, Björkskolan" — knapp "Logga in som Anna"
- "Elias Bergström, Elev 7A, Björkskolan" — knapp "Logga in som Elias"
- "Margareta Olsson, Rektor, Björkskolan" — knapp "Logga in som Margareta"

Varje kort har avatar (initialer), namn, roll, en kort beskrivning. Hover gör att kortet lyfter (shadow + scale). Klick sätter `currentUser` i state och navigerar till respektive dashboard.

Längst ner: en discreet rad "Demo-läge — ingen riktig inloggning. Allt sker lokalt i din webbläsare."

## Lärar-dashboard: `/larare`

Hälsning i hjältesektion: "God morgon, Anna 👋" (men ingen emoji — bara "God morgon, Anna"). Använd `format.ts` för att välja morgon/dag/kväll. Datumrad under: "Måndag 26 maj 2026 · Vecka 22".

**Statistik-grid** (4 kort, `StatCard`-komponent):
- "Lektioner idag": 4 (med ikon Calendar)
- "Aktiva uppgifter": 7 (ClipboardList)
- "Att rätta": 12 (FileCheck)
- "Närvaro denna vecka": 94% (TrendingUp)

**"Nästa lektion"-kort** (stort, span 2):
- Visar nästa lektion ur schemat: "Matematik · 4B · Sal 12 · 10:15-11:00"
- Ämnesnotering: "Lektion 7: Bråk och decimaltal — fortsättning från fredag"
- Knapp "Öppna lektionsplanering"

**"Att rätta"-lista** (höger, span 1):
- 5 senaste inlämningar att rätta. Varje rad: elevnamn, uppgift, "Inlämnad för X dagar sedan", liten "Rätta"-knapp.

**"Senaste aktivitet"** (full bredd):
- En ström av aktiviteter: "Linus Persson lämnade in 'Geometri-uppdraget'", "Föräldra-meddelande från Karin Sundberg", "Nytt omdöme bekräftat för Sofia W."

## Lärar-schema: `/larare/schema`

Veckovy (måndag-fredag, 8:00-16:00).

- Veckonavigering högst upp: `< Föregående · Vecka 22 · Idag · Nästa >`
- Veckogrid med 5 kolumner (Mån-Fre), tidssloter i vänstermargin (varje rad = 15 min).
- Lektioner som blocks. Färg per ämne (se ämnesfärger i swedish-school-domain skill). Varje block visar: ämne, klass, sal, tid.
- Klick på block öppnar en `Sheet` (höger) med detaljer och planeringsnotering.

**Layout-tips:** Använd CSS Grid med `grid-cols-5` för dagar och 1px-rader. Block positioneras med `grid-row-start` + `grid-row-span`. Eller enklare: absolut-positionera blocken i en relativ container. Välj det som ger snyggast resultat.

## Lärar-klasser: `/larare/klasser`

Lista över lärarens klasser (Anna har: 4A, 4B, 5A som ämneslärare i matematik+NO).

Varje klass = kort med:
- Klassnamn ("4B")
- Antal elever
- Lärarens roll i klassen ("Mentor", "Ämneslärare matematik")
- Snabblänkar: "Närvaro", "Omdömen", "Meddela klassen"

Klick på klass → `/larare/klasser/[klassId]`.

### `/larare/klasser/[klassId]`

Tabs: **Elever** (default), **Närvaro**, **Schema**, **Anteckningar**.

- **Elever-tab:** Tabell med kolumner: Namn, Personnummer (maskerad), Vårdnadshavare, Kontakt, Senaste närvaro, Genomsnittligt omdöme.
- **Närvaro-tab:** Grid där rader är elever, kolumner är veckans dagar/pass. Celler är klickbara `AttendanceCell` (närvarande/sen/ogiltig frånvaro/giltig frånvaro). Färgkodning: grön/gul/röd/blå.
- **Schema-tab:** Klassens schema (samma grid som lärar-schemat, men för klassen).
- **Anteckningar-tab:** Lista med klassanteckningar — datum, författare, text. "Lägg till"-knapp.

## Lärar-uppgifter: `/larare/uppgifter`

Lista över alla uppgifter Anna har skapat. Tabell med:
- Titel
- Klass
- Ämne
- Deadline (med röd om passerad och status="öppen")
- Inlämnade / Totalt (med progress-bar)
- Status (badge: "Pågående", "Avslutad", "Utkast")
- Actions: "Öppna"

Filter ovanför: klass-dropdown, ämne-dropdown, status-dropdown, sök.

Knapp uppe till höger: "Ny uppgift".

### `/larare/uppgifter/[id]`

En uppgifts-detaljvy:
- Header: uppgiftens titel, klass, ämne, deadline
- Beskrivning av uppgiften
- Tabs: **Inlämningar** (lista över elever och deras status), **Bedömning** (matris), **Inställningar**

**Inlämningar-tab:** Tabell: Elev, Status (Inlämnad/Ej inlämnad/Sent), Inlämnad datum, Bedömt (ja/nej), "Öppna"-knapp.

## Lärar-omdömen: `/larare/omdomen`

Lista över elever Anna är bedömningsansvarig för. Grupperat per klass. För varje elev: namn, ämnesomdömen som badges (en per ämne med betygsfärg).

Klick på elev → `/larare/omdomen/[elevId]`.

### `/larare/omdomen/[elevId]`

Elevens bedömningsprofil:
- Header med elevnamn, klass, mentor
- Per ämne (kort/sektion): nuvarande omdöme (A-F badge), kunskapskrav-matris (LGR22), kommentar, senast uppdaterat
- "Skapa nytt omdöme"-knapp per ämne

## Lärar-planering: `/larare/planering`

Lärarens egna lektionsplaneringar.

Vänster sidebar (internt i sidan): trädvy av ämne → moment → lektion.
Höger panel: vald lektions detaljer (mål, aktivitet, bedömning, kopplade kunskapskrav från LGR22).

## Lärar-AI-planera: `/larare/ai-planera` ⭐

**Detta är ett av två huvud-AI-features. Det MÅSTE imponera.**

Layout: två kolumner.

**Vänster (1/3 bredd):** Formulär.
- Ämne (Select: Matematik, Svenska, NO, SO, Engelska, …)
- Årskurs (Select: F-9)
- Tema/Område (Input: t.ex. "bråk och decimaltal")
- Lektionslängd (Select: 40, 60, 80 min)
- Antal lektioner (Number: 1, 2, 3…)
- Särskilda hänsyn (Textarea, valfri: "elever med dyslexi", "klassen är van vid laborativt material", etc.)
- Knapp "Generera lektionsplan" (lg, primary)

**Höger (2/3 bredd):** Output.
- När ingen prompt körd: tom-tillstånd med stora ikoner och text "Beskriv lektionen — så genererar AI:n en komplett plan kopplad till LGR22."
- När prompten skickats: streamad text dyker upp tecken-för-tecken (use `useFakeStream`). Output är strukturerad markdown:
  - **Lektionsöversikt** (mål, syfte)
  - **Centralt innehåll (LGR22)** — kopplade punkter
  - **Kunskapskrav** som ska bedömas
  - **Lektionsförlopp** — minut för minut
  - **Material**
  - **Differentiering** (vid behov + utmaning)
  - **Bedömning under lektionen**
- Efter streaming klart: knappar "Spara till planering", "Generera om", "Exportera till PDF" (alla mockade — toast vid klick).

Skripten finns i `data/ai-scripts.json` under `lesson-plans`. Välj script baserat på (ämne + årskurs + tema) — fallback till "default-mattelektion" om kombinationen inte matchar.

## Lärar-meddelanden: `/larare/meddelanden`

Inkorgs-layout (Gmail-aktigt):
- Vänster: lista över konversationer (avatar, namn, ämnesrad, senaste meddelandet, datum).
- Höger: vald konversation. Bubblor (avsändare vänster, jag höger). Inmatningsfält längst ner.

Filter ovanför listan: "Alla", "Vårdnadshavare", "Kollegor", "Elever".

## Elev-dashboard: `/elev`

Hälsning: "Hej Elias!" + dag/datum.

**Nästa lektion-kort:** stort, ämne+klass+sal+tid.

**"Idag"-lista:** dagens lektioner i ordning, med tid och sal.

**"Att göra"-kort** (höger):
- Lista över aktiva läxor med deadline. Färg på deadline-badge (grön >3 dagar kvar, gul 1-3, röd <1 dag).

**Senaste betyg-kort:** ny omdömen senaste veckorna.

**Snabbknappar:** "AI-läxhjälp" (med Sparkles), "Skicka meddelande", "Se schema".

## Elev-schema: `/elev/schema`

Samma veckogrid som lärar-schemat, men för Elias klass (7A).

## Elev-läxor: `/elev/laxor`

Lista över alla aktiva och avslutade läxor. Tabs: **Aktiva** (default), **Inlämnade**, **Alla**.

Varje rad: ämne (med färgad prick), titel, deadline, status-badge.

### `/elev/laxor/[id]`

- Header med titel, ämne, deadline
- Beskrivning (markdown-render)
- "Inlämning"-sektion: textarea + fil-uppladdning (mockad), "Lämna in"-knapp.
- "Status: Inlämnad 25 maj 14:32" om redan inlämnad.

## Elev-betyg: `/elev/betyg`

Lista per ämne. Varje rad: ämne, nuvarande omdöme (stor A-F badge), trend-pil (upp/ner/oförändrad), senaste uppdatering, kommentar (utfälld).

## Elev-AI-läxhjälp: `/elev/ai-laxhjalp` ⭐

**Detta är det andra huvud-AI-feature. Sokratisk läxhjälp, INTE rätta svar.**

Layout: chatt-UI.

**Header:** "AI-läxhjälpen — jag hjälper dig tänka, inte ge svar." Liten info-knapp som öppnar dialog med pedagogiska principerna.

**Förslag-chips (om tom chatt):**
- "Jag förstår inte ekvationer"
- "Hjälp mig med en analys av Pippi Långstrump"
- "Hur räknar jag arean av en triangel?"
- "Vad är fotosyntes?"

**Chatt-yta:** Bubblor.
- Elevens meddelanden höger (bg-primary text-primary-foreground)
- AI:s meddelanden vänster (bg-muted, med liten Sparkles-ikon)
- AI streamar in svar tecken-för-tecken
- AI-svar avslutas ofta med en motfråga, eller ber eleven förklara en mellansteg

**Inmatningsfält** längst ner: Textarea + skicka-knapp + en disclaimer "AI kan ha fel. Diskutera med din lärare vid tveksamhet."

Skripten finns i `data/ai-scripts.json` under `student-chat-flows`. Varje flow är en `array` av AI-turer som svarar på elev-inputs i tur och ordning. Matcha på keywords; default till "default-flow" om inget matchar.

**Important:** När en användare skriver något under tiden AI streamar, queue:a inputet. Visa skickade meddelanden direkt men AI svarar i tur och ordning.

## Elev-meddelanden: `/elev/meddelanden`

Samma layout som lärar-meddelanden men med elevens perspektiv.

## Admin-dashboard: `/admin`

**Statistik-grid (4 kort):**
- Totalt antal elever (462)
- Personal (47)
- Närvaro idag (96%)
- Aktiva incidenter (3)

**"Frånvaro-trend"** (kort med linjediagram, fake — använd inline SVG eller bara en mock-visualisering)

**"Anställda online"** (en lista med personalavatarer)

**"Senaste anmälningar"** (lista över frånvaro-anmälningar idag)

## Admin-frånvaro: `/admin/franvaro`

Tabell med klasser × dagar (denna vecka). Cell: närvaro-procent med färgkodning. Klick på cell → drilldown.

## Admin-personal: `/admin/personal`

Tabell med personal: Namn, Roll, Ämnen, Klass(er), Kontakt, Status (aktiv/sjuk/ledig).

## Admin-klasser: `/admin/klasser`

Lista över alla skolans klasser. Per klass: antal elever, mentor, ämneslärare.

## Komponentmönster

### `<PageHeader>`

```tsx
<PageHeader 
  title="Uppgifter" 
  description="Hantera och bedöm uppgifter för dina klasser"
  actions={<Button>Ny uppgift</Button>}
/>
```

### `<StatCard>`

```tsx
<StatCard 
  label="Lektioner idag" 
  value="4" 
  icon={Calendar}
  trend="+2 från igår"
  trendDir="up"
/>
```

### `<GradePill>`

Färgad badge med betyg A-F. Färger:
- A: emerald
- B: teal
- C: sky
- D: amber
- E: orange
- F: rose

### `<UserAvatar>`

Avatar med initialer baserade på namn. Bakgrundsfärg deterministisk från namnet (hash → välj från 6 färger).

### `<FakeStream>`

Visar text som streamas tecken-för-tecken. Props: `text: string`, `speed?: number` (ms/char, default 12), `onDone?: () => void`. Använder `useFakeStream` hook.

## Tillgänglighet (WCAG 2.1 AA)

- Alla interaktiva element är keyboard-nåbara
- Alla form-fält har `<Label>` kopplade
- Färgkontrast — texten ska vara läsbar; muted-foreground är acceptabel för sekundär text
- ARIA-labels på ikonknappar
- Använd `<button>` för knappar, `<a>` för länkar
