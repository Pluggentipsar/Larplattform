---
name: ai-fake-streaming
description: Hur AI-features (lektionsplanering, sokratisk chatbot) implementeras som fake/scripted streaming. Använd när du bygger `app/larare/ai-planera/page.tsx`, `app/elev/ai-laxhjalp/page.tsx`, hooket `useFakeStream`, eller komponenten `<FakeStream>`.
---

# Fake AI-streaming

AI-features körs helt offline. Vi förskriver svar i `data/ai-scripts.json` och streamar dem tecken-för-tecken så det ser ut som en riktig LLM.

## Steg 1: Materialisera AI-skripten

Kopiera `.claude/skills/ai-fake-streaming/ai-scripts.json` till `data/ai-scripts.json` när du materialiserar mock-datan.

## `useFakeStream` hook (skapa i `lib/use-fake-stream.ts`)

```ts
"use client";

import { useEffect, useRef, useState } from "react";

type UseFakeStreamOptions = {
  text: string | null;
  speed?: number;        // ms per "chunk"
  chunkSize?: number;    // chars per tick
  onDone?: () => void;
};

export function useFakeStream({ text, speed = 14, chunkSize = 3, onDone }: UseFakeStreamOptions) {
  const [output, setOutput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!text) {
      setOutput("");
      setStreaming(false);
      indexRef.current = 0;
      return;
    }
    setOutput("");
    setStreaming(true);
    indexRef.current = 0;
    timerRef.current = setInterval(() => {
      indexRef.current = Math.min(indexRef.current + chunkSize, text.length);
      setOutput(text.slice(0, indexRef.current));
      if (indexRef.current >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setStreaming(false);
        onDone?.();
      }
    }, speed);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return { output, streaming };
}
```

## `<FakeStream>` komponent (skapa i `components/fake-stream.tsx`)

Visar text som streamas, med en blinkande cursor under tiden.

```tsx
"use client";

import { useFakeStream } from "@/lib/use-fake-stream";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

type Props = {
  text: string;
  speed?: number;
  className?: string;
  onDone?: () => void;
};

export function FakeStream({ text, speed = 12, className, onDone }: Props) {
  const { output, streaming } = useFakeStream({ text, speed, chunkSize: 3, onDone });

  return (
    <div className={cn("prose prose-sm max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-lg prose-h2:mt-6 prose-h3:text-base prose-h3:mt-4 prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground", className)}>
      <ReactMarkdown>{output}</ReactMarkdown>
      {streaming && <span className="stream-cursor inline-block" />}
    </div>
  );
}
```

**Notera:** `react-markdown` är INTE installerat. Du har två val:
1. Installera det: `npm install react-markdown`
2. Skriv en enklare renderer som hanterar `## headings`, `**bold**`, `- bullets` manuellt.

**Rekommendation:** Installera `react-markdown` — det ser proffsigt ut i AI-svaren.

## Lektionsplanerar-features

Sida: `app/larare/ai-planera/page.tsx`.

**Logik:**

1. Användaren fyller i formulär.
2. Vid "Generera lektionsplan": välj script baserat på `(subject, grade, theme)`. Matcha keywords i `theme` (t.ex. "bråk" → matchar "lesson-bråk"). Fallback: `lesson-default-{subject}` eller `lesson-default`.
3. Visa output med `<FakeStream>`.
4. Efter streaming klart: visa action-knappar.

**Skript-struktur i `ai-scripts.json`:**

```json
{
  "lesson-plans": {
    "lesson-brak-ak6": "## Lektionsöversikt\n...",
    "lesson-default-mat": "## Lektionsöversikt\n...",
    "lesson-default": "## Lektionsöversikt\n..."
  }
}
```

**Matchnings-logik:**

```ts
function pickLessonScript(subject: string, grade: number, theme: string): string {
  const t = theme.toLowerCase();
  const lookup = aiScripts["lesson-plans"];
  // Try specific matches
  if (subject === "MA" && t.includes("bråk")) return lookup["lesson-brak-ak6"];
  if (subject === "MA" && (t.includes("ekvation") || t.includes("algebra"))) return lookup["lesson-ekvationer-ak7"];
  if (subject === "SV" && t.includes("argument")) return lookup["lesson-argumenterande-sv"];
  if (subject === "NO" && t.includes("fotosyntes")) return lookup["lesson-fotosyntes"];
  // Fallback by subject
  if (lookup[`lesson-default-${subject.toLowerCase()}`]) return lookup[`lesson-default-${subject.toLowerCase()}`];
  return lookup["lesson-default"];
}
```

## Sokratisk chatbot

Sida: `app/elev/ai-laxhjalp/page.tsx`.

**Logik:** En chatt med multi-turn flow. Varje "flow" är en lista av AI-svar i förbestämd ordning. När eleven skriver något:

1. Om det är första meddelandet — matcha på keywords för att välja flow.
2. Om vi är mitt i en flow — välj nästa svar i listan.
3. Vid slut av flow — fall tillbaka till ett "Vad mer kan jag hjälpa till med?"-svar.

**Skript-struktur:**

```json
{
  "chat-flows": {
    "flow-ekvationer": [
      "Bra fråga! Innan jag hjälper dig...",
      "Precis så! Och vad tror du händer om...",
      "Stämmer! Du har förstått principen."
    ],
    "flow-pippi": [...],
    "flow-default": ["..."]
  }
}
```

**Matchnings-logik:**

```ts
function pickChatFlow(firstMessage: string): string[] {
  const t = firstMessage.toLowerCase();
  if (t.includes("ekvation") || t.includes("x =") || t.includes("lös")) return aiScripts["chat-flows"]["flow-ekvationer"];
  if (t.includes("pippi") || t.includes("astrid") || t.includes("recension")) return aiScripts["chat-flows"]["flow-pippi"];
  if (t.includes("fotosyntes") || t.includes("växt")) return aiScripts["chat-flows"]["flow-fotosyntes"];
  if (t.includes("triangel") || t.includes("area")) return aiScripts["chat-flows"]["flow-triangelarea"];
  return aiScripts["chat-flows"]["flow-default"];
}
```

**State-modell för chat:**

```ts
type ChatMessage = {
  id: string;
  role: "user" | "ai";
  text: string;
};

const [messages, setMessages] = useState<ChatMessage[]>([]);
const [streamingMessage, setStreamingMessage] = useState<string | null>(null);
const [flow, setFlow] = useState<string[]>([]);
const [flowIndex, setFlowIndex] = useState(0);
```

När användaren skickar:

```ts
function handleSend(text: string) {
  const userMsg = { id: nanoid(), role: "user", text };
  setMessages(prev => [...prev, userMsg]);
  
  let aiText: string;
  if (flow.length === 0) {
    const newFlow = pickChatFlow(text);
    setFlow(newFlow);
    aiText = newFlow[0];
    setFlowIndex(1);
  } else if (flowIndex < flow.length) {
    aiText = flow[flowIndex];
    setFlowIndex(flowIndex + 1);
  } else {
    aiText = "Det var en bra fråga! Vill du fortsätta med något annat ämne, eller utveckla det vi pratade om?";
  }
  
  setStreamingMessage(aiText);
}

// När streaming klart:
function handleStreamDone() {
  if (!streamingMessage) return;
  setMessages(prev => [...prev, { id: nanoid(), role: "ai", text: streamingMessage }]);
  setStreamingMessage(null);
}
```

## UX-detaljer som höjer wow-faktorn

- **Streaming-hastighet**: 12-14 ms per chunk om 3 tecken känns optimalt. Snabbare → ser fake ut. Långsammare → tråkigt.
- **Blinkande cursor** under streaming (`stream-cursor` utility-klass finns i `globals.css`).
- **Prevent submit** medan streaming pågår — disable knappen.
- **Auto-scroll** chattens viewport till botten när nytt meddelande dyker upp.
- **"AI tänker..."-indikator** mellan användarens meddelande och första streaming-chunken — kort fördröjning på 600-1000ms innan output börjar (gör det mer trovärdigt).
- **Markdown-stöd** är viktigt för lektionsplaner (rubriker, listor, fetstil).
