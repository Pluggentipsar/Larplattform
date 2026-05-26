---
name: design-system
description: Designsystemet för Lärplattformen — färgtokens, typografi, spacing, komponentmönster, layout-principer. Använd när du bygger eller stylar UI för att hålla utseendet konsistent och polerat.
---

# Designsystem för Lärplattformen

## Designprinciper

1. **Rent och fokuserat** — UI:t ska kännas som en arbetsmiljö, inte ett konsumentprodukt. Mindre dekor, mer information.
2. **Pedagogiskt vänligt** — varma accenter (sky/brand-blå), inga aggressiva röda eller skarpa neoner.
3. **Svenskt och seriöst** — Inter som typsnitt, korrekt svensk typografi (24h-tid, datum med månadsnamn), inga emoji-ikoner i UI.
4. **Tillgängligt** — kontrastförhållande ≥ 4.5:1 för text, ≥ 3:1 för stora text och UI-element.
5. **Konsistent** — använd alltid samma komponenter för samma syfte. Inte tre olika kortstilar.

## Färger (från `tailwind.config.ts`)

Använd **alltid** dessa tokens — aldrig hex-koder i komponenter:

### Semantiska tokens

| Token              | Användning                              |
|--------------------|-----------------------------------------|
| `bg-background`    | Sidans bakgrund                          |
| `bg-card`          | Kort, paneler                           |
| `bg-muted`         | Sekundär bakgrund (toolbar, tab-bar)    |
| `bg-accent`        | Hover-bakgrund för navigation, framhävda info-rutor |
| `bg-primary`       | CTA-knappar, aktiva nav-element         |
| `bg-secondary`     | Sekundära knappar                       |
| `bg-destructive`   | Farliga actions, allvarliga fel         |
| `text-foreground`  | Primär text                             |
| `text-muted-foreground` | Sekundär text (beskrivningar, metadata) |
| `text-primary`     | Länkar, accentuerad text                |
| `border-border`    | Standard kantlinjer                     |

### Sidebar-tokens (mörk sidebar)

| Token                          | Användning                          |
|--------------------------------|--------------------------------------|
| `bg-sidebar`                   | Sidebars bakgrund                    |
| `text-sidebar-foreground`      | Text i sidebar                       |
| `bg-sidebar-accent`            | Hover/aktiv nav-item                 |
| `text-sidebar-accent-foreground`| Text på hover/aktiv                  |
| `border-sidebar-border`        | Separator i sidebar                  |

### Brand-skalan (sky-blå)

`brand-50` till `brand-950`. Använd `brand-500/600` för logotypelement, gradients i hjältesektion, och accent-element. Primary tokens använder en sky-baserad färg redan.

### Status-färger (för ämnen, statusar)

Se `swedish-school-domain` skill:en för ämnesfärger. För övriga status:

- **Närvarande / OK / Godkänd**: emerald (bg-emerald-100 text-emerald-800)
- **Sen / Varning**: amber (bg-amber-100 text-amber-800)
- **Frånvarande ogiltigt / Fel**: rose (bg-rose-100 text-rose-800)
- **Frånvarande giltigt / Info**: sky (bg-sky-100 text-sky-800)
- **Neutral**: slate (bg-slate-100 text-slate-700)

### Betygsfärger (GradePill)

| Betyg | Klasser                                        |
|-------|------------------------------------------------|
| A     | bg-emerald-500 text-white                      |
| B     | bg-teal-500 text-white                         |
| C     | bg-sky-500 text-white                          |
| D     | bg-amber-500 text-white                        |
| E     | bg-orange-500 text-white                       |
| F     | bg-rose-500 text-white                         |
| –     | bg-slate-200 text-slate-700                    |

## Typografi

- **Typsnitt**: Inter (laddas via `next/font/google` i `app/layout.tsx`)
- **CSS-variabel**: `--font-sans`
- **Tailwind-klass**: `font-sans` (default i body)

### Skala

| Användning            | Klasser                                     |
|------------------------|----------------------------------------------|
| Sidtitel (H1)          | `text-2xl font-semibold tracking-tight` eller `text-3xl` för hero |
| Sektionsrubrik (H2)    | `text-xl font-semibold tracking-tight`      |
| Korttitel (H3)         | `text-base font-semibold`                   |
| Brödtext               | `text-sm` (eller `text-base` på lugna ytor) |
| Sekundär/hjälptext     | `text-sm text-muted-foreground`             |
| Etiketter, metadata    | `text-xs font-medium uppercase tracking-wider text-muted-foreground` |
| Numerisk display       | `text-3xl font-semibold tabular-nums`       |

Använd `tabular-nums` på siffror i tabeller och stat-kort så de inte hoppar.

## Spacing & layout

- **Container**: `max-w-7xl mx-auto px-6 lg:px-8` i sid-innehåll (utöver det som AppShell ger).
- **Vertikal spacing mellan sektioner**: `space-y-6` eller `space-y-8`.
- **Grid-gap för stat-kort**: `gap-4` eller `gap-6`.
- **Inom kort**: `space-y-4` mellan element. Padding `p-6` på `<Card>`.

## Komponentmönster

### `<Card>` med titel + content

```tsx
<Card>
  <CardHeader>
    <CardTitle>Nästa lektion</CardTitle>
    <CardDescription>Måndag 26 maj · pass 3</CardDescription>
  </CardHeader>
  <CardContent>
    {/* innehåll */}
  </CardContent>
</Card>
```

### `<StatCard>` — bygg så här

```tsx
<Card>
  <CardContent className="pt-6">
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Lektioner idag</p>
        <p className="text-3xl font-semibold tabular-nums">4</p>
        <p className="text-xs text-emerald-600">+2 från igår</p>
      </div>
      <div className="rounded-lg bg-accent p-2 text-accent-foreground">
        <Calendar className="size-5" />
      </div>
    </div>
  </CardContent>
</Card>
```

### Tabeller

- Använd `<Table>` från `components/ui/table.tsx`.
- Headers ska vara `uppercase tracking-wider text-xs text-muted-foreground`.
- Rader: hover `bg-muted/50`.
- Använd `Badge`-komponenter för status-celler.

### Sidebar-design

```
bg-sidebar text-sidebar-foreground
- Logo-rad: h-14, border-b border-sidebar-border, padding-x-4
- Nav-grupper med en muted gruppetikett (text-xs uppercase text-sidebar-foreground/60)
- Nav-items: 
  - default: text-sidebar-foreground/80
  - hover: bg-sidebar-accent text-sidebar-accent-foreground
  - active: bg-sidebar-primary text-sidebar-primary-foreground
- Roll-switcher längst ner: en knapp med rollens namn och chevron, separator ovanför
```

### Knappar

- Primär CTA: `<Button>` (default variant)
- Sekundär: `<Button variant="outline">`
- Destructive: `<Button variant="destructive">`
- "Ghost" för nav-items eller toolbar: `<Button variant="ghost">`
- Storlek default = h-9. Stora hero-CTA: `size="lg"`. Ikon-knappar: `size="icon"`.

### "Empty state"

När en tabell/lista är tom:

```tsx
<EmptyState 
  icon={Inbox}
  title="Inga uppgifter ännu"
  description="Skapa din första uppgift för att börja."
  action={<Button>Ny uppgift</Button>}
/>
```

## Animation

- Använd `transition-colors` på hover.
- Använd `transition-all duration-200` för kort som lyfts vid hover.
- Inga onödiga animationer — håll det subtilt.

## Mobile-responsiveness

Krav: ska se OK ut på 768px+. Mobil är inte primärt mål men ska inte vara trasigt.

- Sidebar → hamburger (Sheet från höger eller vänster).
- Tabeller: tillåt horizontal scroll (`overflow-x-auto`).
- Statistik-grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`.

## Don'ts

- ❌ Använd inga gradient-text effekter (det är 2018).
- ❌ Inga glassmorphism / blur-aktiga effekter (förvirrande för förvaltningsfolk).
- ❌ Inga aggressiva röda toner som bg utöver `destructive` knapp.
- ❌ Inga emoji i UI (ikoner via lucide-react istället).
- ❌ Inga `box-shadow` med stora blurs — håll dig till `shadow-sm`, `shadow`, `shadow-md`.
- ❌ Inga animationer på +500ms.

## Do's

- ✅ Använd whitespace generöst — det ger en "lugn" och seriös känsla.
- ✅ Använd `border-b border-border` för att separera sektioner inom kort.
- ✅ Använd avatar med initialer (genererad bakgrundsfärg från namn) överallt en användare nämns.
- ✅ Använd `<Badge>` med subtila bg-färger för status.
- ✅ Använd `tabular-nums` på all numerisk display för stabil layout.
- ✅ Använd skeleton-loaders i loading-states (även om vi har all data synkront).
