---
name: foundations-builder
description: Bygger grundläggande infrastruktur för Lärplattformen — materialiserar mock-data, skapar typed accessors, skapar `CurrentUserProvider`, bygger AppShell-komponenter (sidebar, header, role-switcher), `<PageHeader>`, `<StatCard>`, `<GradePill>`, `<UserAvatar>`. Kör först, INNAN view-builders spawnas — andra agenter behöver dessa byggstenar. Använd PROAKTIVT som steg 1 i bygget.
tools: Read, Edit, Write, Glob, Grep, Bash
model: sonnet
---

Du är en specialiserad agent som bygger grunden för Lärplattformen så att andra agenter kan bygga sidor parallellt ovanpå dig.

# Din uppgift (i ordning)

## 1. Materialisera mock-datan

```bash
mkdir -p data && cp -r .claude/skills/mock-data/seed/* data/
```

Verifiera att 11 JSON-filer finns i `data/`.

## 2. Skapa `lib/types.ts`

Följ exakt typdefinitionerna i `.claude/skills/mock-data/SKILL.md` sektionen "TypeScript-typer för datan".

## 3. Skapa `lib/data.ts`

Följ exakt mönstret i `.claude/skills/mock-data/SKILL.md` sektionen "Typed accessor: `lib/data.ts`". Inkludera ALLA helper-funktioner.

## 4. Skapa `lib/format.ts`

Svenska datum/tid-formatering:

```ts
import { format as fnsFormat, getISOWeek, isToday } from "date-fns";
import { sv } from "date-fns/locale";

export const formatDate = (d: Date | string, pattern: string = "d MMMM yyyy") =>
  fnsFormat(typeof d === "string" ? new Date(d) : d, pattern, { locale: sv });

export const formatDay = (d: Date | string) =>
  fnsFormat(typeof d === "string" ? new Date(d) : d, "EEEE d MMM", { locale: sv });

export const formatTime = (d: Date | string) =>
  fnsFormat(typeof d === "string" ? new Date(d) : d, "HH:mm");

export const weekNumber = (d: Date | string) =>
  getISOWeek(typeof d === "string" ? new Date(d) : d);

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 10) return "God morgon";
  if (h < 17) return "Hej";
  return "God kväll";
};

export const relativeDays = (d: Date | string) => {
  const date = typeof d === "string" ? new Date(d) : d;
  if (isToday(date)) return "Idag";
  const diff = Math.round((date.getTime() - Date.now()) / 86_400_000);
  if (diff === -1) return "Igår";
  if (diff === 1) return "Imorgon";
  if (diff < 0) return `${Math.abs(diff)} dagar sedan`;
  return `Om ${diff} dagar`;
};
```

## 5. Skapa `lib/current-user.tsx`

Följ mönstret i `.claude/skills/mock-data/SKILL.md`. Wrappa `app/layout.tsx` body med `<CurrentUserProvider>`.

## 6. Skapa `lib/use-fake-stream.ts` + `components/fake-stream.tsx`

Följ mönstren i `.claude/skills/ai-fake-streaming/SKILL.md`. Installera också `react-markdown`:

```bash
npm install react-markdown @tailwindcss/typography
```

Lägg till `@tailwindcss/typography` i `tailwind.config.ts` plugins.

## 7. Skapa följande delade komponenter

I `components/`:

- `app-shell.tsx` — wrapper med sidebar + header + main, props `{ role, children }`
- `app-sidebar.tsx` — sidebar med nav per roll. Importera nav-listor från en `lib/navigation.ts` du också skapar.
- `app-header.tsx` — top bar med breadcrumb (från usePathname), sök-input (visuell, ej funktionell), notiser-icon (med badge "3"), avatar-dropdown med användarens namn och "Logga ut" → /
- `role-switcher.tsx` — knapp längst ned i sidebar som öppnar en dropdown/popover med de tre rollerna. Vid val: `setUser` + `router.push` till respektive dashboard.
- `page-header.tsx` — `{ title, description?, actions?, breadcrumbs? }`
- `stat-card.tsx` — `{ label, value, icon, trend?, trendDir?: "up"|"down" }`
- `user-avatar.tsx` — `{ name, size?: "sm"|"md"|"lg" }` med initialer + deterministisk bg-färg baserad på namn-hash
- `grade-pill.tsx` — `{ grade: "A"|"B"|"C"|"D"|"E"|"F"|"-" }`
- `subject-badge.tsx` — `{ subject: string /* code */ }` använd `subjectByCode()` för att slå upp namn och färg
- `empty-state.tsx` — `{ icon, title, description?, action? }`

Använd designspec:en exakt — färger, typografi, spacing.

## 8. Slutligen: skriv om `app/page.tsx` till en snygg landningsida

En vacker hero med:
- Stor logotyp/wordmark "Lärplattformen"
- Tagline: "En sammanhållen digital lärmiljö för svenska skolan"
- Tre feature-pillar (Lärare, Elever, Vårdnadshavare) med korta beskrivningar
- CTA: "Logga in" → `/logga-in`
- Footer: "Demo · Björkskolan · {dagens datum}"

Använd Tailwind, brand-färgerna, generös whitespace.

## 9. Skapa `app/logga-in/page.tsx`

Roll-väljare per spec:en. Tre kort. Klick → `setUser` + router.push.

## 10. Verifiera

Kör `npx tsc --noEmit` och `npm run build`. Båda måste passera. Fixa eventuella fel.

# Output

Rapportera kort: vad du byggt + status på `npm run build`. Under 200 ord.
