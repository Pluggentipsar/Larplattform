---
name: swedish-school-domain
description: Domänkunskap om svensk grundskola — LGR22, betygsskala A-F, ämnen, terminer, terminologi, ämnesfärger, personnummer-format. Använd när du skriver mock-data, AI-skript, kunskapskrav, omdömen, eller behöver svensk skolnomenklatur.
---

# Svensk skola — domän

## Skolsystemet (grundskola)

- **Förskoleklass (F)** — 6 år
- **Lågstadiet** — åk 1, 2, 3
- **Mellanstadiet** — åk 4, 5, 6 ← **demoskolans fokus är åk 4-9**
- **Högstadiet** — åk 7, 8, 9

Demoskolan **Björkskolan** är en F-9 grundskola i Stockholms län. Cirka 460 elever, 47 personal.

## Läroplan: LGR22

LGR22 (Läroplan för grundskolan 2022) trädde i kraft hösten 2022. Den ersatte LGR11. Strukturen:
- **Syfte** — varför ämnet finns
- **Centralt innehåll** — vad ska behandlas (uppdelat per stadium)
- **Kunskapskrav / betygskriterier** — vad krävs för respektive betyg

Använd korrekt LGR22-formuleringar i AI-skript. Exempel-formulering: "Eleven kan visa grundläggande kunskaper om bråk och decimaltal samt om sambanden mellan dem och kan använda dessa för att lösa rutinuppgifter."

## Betygsskala

Betyg ges från årskurs 6 och uppåt. Skalan är **A, B, C, D, E, F** där A är högst och F är icke-godkänt. F = "inte uppnått kunskapskraven". I åk 4-5 ges *omdömen* (skriftliga bedömningar) men inga bokstavsbetyg.

Streck (–) = "underlag saknas".

## Terminer

- **Höstterminen (HT)**: ca v.33 till v.51 (mid-aug till mid-dec)
- **Vårterminen (VT)**: ca v.2 till v.24 (mitten januari till mitten juni)
- Betyg/omdömen sätts i slutet av varje termin.

För demot: vi sitter i slutet av VT26. Datum: måndag 26 maj 2026. Vecka 22. Sista skoldag är fredag 12 juni.

## Ämnen i grundskolan (åk 4-9)

| Kort | Namn               | Färg (Tailwind class) |
|------|--------------------|------------------------|
| MA   | Matematik          | bg-sky-100 text-sky-800 |
| SV   | Svenska            | bg-amber-100 text-amber-800 |
| EN   | Engelska           | bg-rose-100 text-rose-800 |
| NO   | NO (Biologi/Fysik/Kemi) | bg-emerald-100 text-emerald-800 |
| BI   | Biologi            | bg-emerald-100 text-emerald-800 |
| FY   | Fysik              | bg-violet-100 text-violet-800 |
| KE   | Kemi               | bg-fuchsia-100 text-fuchsia-800 |
| SO   | SO (Hi/Ge/Re/Sh)   | bg-orange-100 text-orange-800 |
| HI   | Historia           | bg-orange-100 text-orange-800 |
| GE   | Geografi           | bg-lime-100 text-lime-800 |
| RE   | Religion           | bg-slate-100 text-slate-800 |
| SH   | Samhällskunskap    | bg-stone-100 text-stone-800 |
| BD   | Bild               | bg-pink-100 text-pink-800 |
| MU   | Musik              | bg-purple-100 text-purple-800 |
| ID   | Idrott och hälsa   | bg-teal-100 text-teal-800 |
| SL   | Slöjd              | bg-yellow-100 text-yellow-800 |
| HK   | Hem- och konsumentkunskap | bg-red-100 text-red-800 |
| TK   | Teknik             | bg-indigo-100 text-indigo-800 |

För åk 4-5 är NO och SO ofta sammanhållna ämnen. På högstadiet delas de upp.

## Skoldagar

Lektionspass är vanligtvis 40, 60 eller 80 minuter.
Skoldag börjar oftast 08:10 och slutar 14:30-15:30. Raster: kort rast efter varje pass (10 min) + lunchrast (30-45 min).

Typisk passindelning (justerbar per skola):
- 08:10-08:50 (pass 1)
- 09:00-09:40 (pass 2)
- 09:50-10:30 (pass 3, alt. 09:55-10:35)
- 10:40-11:20 (pass 4)
- Lunch
- 12:10-12:50 (pass 5)
- 13:00-13:40 (pass 6)
- 13:50-14:30 (pass 7)

## Roller i skolan

- **Lärare** — undervisar i ett eller flera ämnen
- **Mentor** / **klassföreståndare** — primär kontaktperson för en klass elever
- **Speciallärare** / **specialpedagog** — extra stöd
- **Studie- och yrkesvägledare** (SYV)
- **Kurator**
- **Skolsköterska**
- **Rektor** — chef
- **Biträdande rektor** / "bitr"
- **Skolledare** = rektor + bitr
- **Vaktmästare**, **lokalvårdare**

## Klassbeteckningar

Vanlig konvention: årskurs + bokstav. T.ex. "4A", "7B", "9C". Storlek: vanligen 20-28 elever.

## Personnummer

Format: `ÅÅMMDD-NNNK` (10 siffror med bindestreck) eller `ÅÅÅÅMMDD-NNNK` (12 siffror). Sista siffran är kontrollsiffra (Luhn).

**I demo-data: använd ALDRIG riktiga eller verkliga-utseende personnummer.** Maska alla personnummer i UI som `2014-MM-DD` eller `XX-XXX1` etc. För mock-data, använd `2014-03-15` format (bara födelsedatum, inga 4 sista).

## Frånvaroregistrering

- **Närvarande** (Närvarande / Anmäld)
- **Sen ankomst** (Sent)
- **Ogiltig frånvaro** (Skolk)
- **Giltig frånvaro** (Sjuk, Ledig, Beviljad)

Föräldrar/vårdnadshavare anmäler frånvaro innan dagens start. Skolan registrerar oanmäld frånvaro under dagen.

## Vårdnadshavare

På svenska: "vårdnadshavare" (inte "förälder" som juridisk term, även om man kan säga "förälder" informellt). En elev kan ha 1-2 vårdnadshavare. I demot: ha både situationer representerade.

## Föräldramöte / utvecklingssamtal

- **Utvecklingssamtal**: minst 1 gång per termin, elev + vårdnadshavare + mentor. Diskuterar elevens utveckling, IUP.
- **Föräldramöte**: hela klassens vårdnadshavare bjuds in, vanligen 1-2 ggr/läsår.

## IUP (Individuell utvecklingsplan)

För åk 1-5: skriftlig IUP en gång per läsår. Omdöme i alla ämnen + framåtsyftande planering. För åk 6-9: betyg i terminen istället, men omdöme i åk 4-5 fortfarande kvar.

## Skolspråk — använd dessa termer

| Använd          | Använd INTE        |
|------------------|---------------------|
| närvaro          | "närvaroregistrering" (för krångligt) |
| omdöme           | "bedömning" (omdöme är mer korrekt för betygsliknande) |
| bedömning        | (ok som verb: "bedöma") |
| inlämning        | "submission" |
| uppgift          | "task", "assignment" |
| läxa             | "homework" |
| lektion          | "lesson" |
| undervisning     | "teaching" |
| läroplan         | "curriculum" |
| ämnesplan        | "subject plan" |
| moment           | (del av kurs) |
| arbetsområde     | |
| pedagogisk planering | "lesson plan" |
| utvecklingssamtal | |
| sambedömning     | |
| extra anpassningar | (lättnader för elev som behöver det) |
| särskilt stöd    | (formellt åtgärdsprogram) |
| åtgärdsprogram   | |
| kunskapskrav     | (det heter "betygskriterier" i LGR22 strikt sett, men "kunskapskrav" används också) |
| betygskriterier  | (LGR22-term) |
| centralt innehåll | (LGR22-term) |

## Svensk-design-tips

- Använd "du" konsekvent (inte "ni"), även i officiella texter.
- Datum: "26 maj 2026" eller "Mån 26 maj". Inte "5/26/26" eller "26/5".
- Tid: 24-timmars: "14:30". Aldrig "2:30 PM".
- Veckonummer används aktivt: "Vecka 22".
- Siffror: tusentalsavgränsare är blanksteg ("1 234"), decimaltecken är komma ("3,14").

## Exempel-namn (för mock-data)

Klassiska svenska skolnamn (Anna, Erik, Sofia, Linus, Elias…) blandat med modernare och fler ursprung (Aisha, Yusuf, Wilma, Mohammed, Hugo, Astrid, Adrian, Linnea, Noor, Theo, Mira, Vidar, Maja, Aram, Felicia, Liam, Stella, Hampus, Saga, Karim, Iris, Anton, Selma, Omar, Klara).

Efternamn: Andersson, Johansson, Karlsson, Nilsson, Eriksson, Larsson, Olsson, Persson, Svensson, Bergström, Lindqvist, Sundberg, Wallin, Sjöberg, Hellström, Ahmed, El-Sayed, Khan, Patel, Yilmaz, Petersson, Berg, Holm, Lindgren, Lund.
