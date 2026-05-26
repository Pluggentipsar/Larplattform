---
name: mock-data
description: Pre-genererad svensk skoldata för Björkskolan med ~290 elever, 15 lärare, 12 klasser, 334 lektioner/vecka, 28 uppgifter, omdömen, meddelanden. Använd när du behöver materialisera data till `data/`, skriva typed accessors i `lib/data.ts`, eller hänvisa till de hårdkodade demo-användarna (Anna, Elias, Margareta).
---

# Mock-data för Lärplattformen

Alla data är **redan genererad** och ligger i `.claude/skills/mock-data/seed/`. Du behöver INTE generera datan — bara kopiera och bygg accessors.

## Steg 1: Materialisera datan

Kopiera in seeden i `data/`:

```bash
mkdir -p data && cp -r .claude/skills/mock-data/seed/* data/
```

(eller använd Bash-tool för det.)

## Filer i `data/`

| Fil                | Antal | Beskrivning |
|---------------------|-------|-------------|
| `subjects.json`     | 18    | Alla skolämnen (kod, namn, färg)              |
| `teachers.json`     | 15    | Lärare på Björkskolan                          |
| `admins.json`       | 1     | Rektorer (Margareta)                           |
| `classes.json`      | 12    | Klasser 4A-9B                                  |
| `students.json`     | ~293  | Elever i alla klasser                         |
| `schedule.json`     | ~334  | Lektioner i en typisk vecka                    |
| `assignments.json`  | 28    | Uppgifter skapade av olika lärare              |
| `submissions.json`  | ~716  | Elevinlämningar (med status, betyg, feedback)  |
| `grades.json`       | ~3960 | Omdömen per elev × ämne                        |
| `conversations.json`| 10    | Meddelandetrådar                               |
| `messages.json`     | ~45   | Meddelanden i trådarna                         |

## Demo-användare (HÅRDKODADE — referera till dessa)

```ts
// Anna Lindqvist (lärare)
{ id: "t-anna", name: "Anna Lindqvist", avatar: "AL", role: "teacher" }
// Anna är mentor för 4B och ämneslärare i MA/NO för 4A, 4B, 5A, 7A

// Elias Bergström (elev)
{ id: "s-elias", name: "Elias Bergström", classId: "7A", avatar: "EB", role: "student" }
// Elias är i 7A. Hans mentor är Fatima Ahmed (t-fatima).
// Hans vårdnadshavare: Karin Bergström + Mikael Bergström

// Margareta Olsson (rektor/admin)
{ id: "a-margareta", name: "Margareta Olsson", title: "Rektor", avatar: "MO", role: "admin" }
```

## TypeScript-typer för datan

Skapa `lib/types.ts`:

```ts
export type Subject = {
  code: string;
  name: string;
  color: string; // tailwind color key like "sky"
};

export type Teacher = {
  id: string;
  name: string;
  subjects: string[];   // subject codes
  roles: ("mentor" | "subject-teacher")[];
  mentorClass?: string; // class id
  classes: string[];    // class ids the teacher teaches
  avatar: string;       // initials
  role: "teacher";
};

export type Admin = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  role: "admin";
};

export type Guardian = {
  name: string;
  phone: string;
  email: string;
};

export type Student = {
  id: string;
  name: string;
  classId: string;
  birthDate: string; // ISO date
  avatar: string;
  guardians: Guardian[];
  gender: "F" | "M";
};

export type SchoolClass = {
  id: string;
  name: string;
  grade: number;
  mentorId: string | null;
  room: string;
  studentCount: number;
};

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri";

export type Lesson = {
  id: string;
  classId: string;
  day: DayKey;
  pass: number;
  start: string; // "HH:mm"
  end: string;
  subject: string; // subject code
  teacherId: string;
  room: string;
};

export type Assignment = {
  id: string;
  title: string;
  description: string;
  classId: string;
  subject: string;
  teacherId: string;
  createdAt: string;
  deadline: string;
  status: "open" | "closed" | "draft";
};

export type Submission = {
  id: string;
  assignmentId: string;
  studentId: string;
  status: "submitted" | "late" | "not-submitted";
  submittedAt?: string;
  graded?: boolean;
  grade?: "A" | "B" | "C" | "D" | "E" | "F" | null;
  feedback?: string | null;
};

export type GradeEntry = {
  studentId: string;
  subject: string;
  grade: "A" | "B" | "C" | "D" | "E" | "F" | "-" | null;
  omdome: string | null; // åk 4-5 i text
  teacherId: string;
  updatedAt: string;
  comment: string;
};

export type Conversation = {
  id: string;
  with: string;
  topic: string;
  role: "teacher" | "student" | "admin";
  lastPreview: string;
  unread: number;
};

export type Message = {
  id: string;
  conversationId: string;
  from: string;
  timestamp: string;
  body: string;
};

export type Role = "teacher" | "student" | "admin";
```

## Typed accessor: `lib/data.ts`

```ts
import subjectsRaw from "@/data/subjects.json";
import teachersRaw from "@/data/teachers.json";
import adminsRaw from "@/data/admins.json";
import classesRaw from "@/data/classes.json";
import studentsRaw from "@/data/students.json";
import scheduleRaw from "@/data/schedule.json";
import assignmentsRaw from "@/data/assignments.json";
import submissionsRaw from "@/data/submissions.json";
import gradesRaw from "@/data/grades.json";
import conversationsRaw from "@/data/conversations.json";
import messagesRaw from "@/data/messages.json";

import type {
  Subject, Teacher, Admin, SchoolClass, Student,
  Lesson, Assignment, Submission, GradeEntry, Conversation, Message,
} from "./types";

export const subjects = subjectsRaw as Subject[];
export const teachers = teachersRaw as Teacher[];
export const admins = adminsRaw as Admin[];
export const classes = classesRaw as SchoolClass[];
export const students = studentsRaw as Student[];
export const schedule = scheduleRaw as Lesson[];
export const assignments = assignmentsRaw as Assignment[];
export const submissions = submissionsRaw as Submission[];
export const grades = gradesRaw as GradeEntry[];
export const conversations = conversationsRaw as Conversation[];
export const messages = messagesRaw as Message[];

// ----- Lookup helpers -----
export const subjectByCode = (code: string) => subjects.find(s => s.code === code);
export const teacherById = (id: string) => teachers.find(t => t.id === id);
export const studentById = (id: string) => students.find(s => s.id === id);
export const classById = (id: string) => classes.find(c => c.id === id);
export const studentsByClass = (classId: string) =>
  students.filter(s => s.classId === classId);
export const lessonsForClass = (classId: string) =>
  schedule.filter(l => l.classId === classId);
export const lessonsForTeacher = (teacherId: string) =>
  schedule.filter(l => l.teacherId === teacherId);
export const assignmentsForTeacher = (teacherId: string) =>
  assignments.filter(a => a.teacherId === teacherId);
export const assignmentsForClass = (classId: string) =>
  assignments.filter(a => a.classId === classId);
export const assignmentsForStudent = (studentId: string) => {
  const student = studentById(studentId);
  if (!student) return [];
  return assignments.filter(a => a.classId === student.classId);
};
export const submissionsForStudent = (studentId: string) =>
  submissions.filter(s => s.studentId === studentId);
export const submissionsForAssignment = (assignmentId: string) =>
  submissions.filter(s => s.assignmentId === assignmentId);
export const gradesForStudent = (studentId: string) =>
  grades.filter(g => g.studentId === studentId);
export const messagesForConversation = (conversationId: string) =>
  messages.filter(m => m.conversationId === conversationId);

// ----- Computed metrics -----
export const teacherClasses = (teacherId: string) => {
  const t = teacherById(teacherId);
  if (!t) return [];
  return classes.filter(c => t.classes.includes(c.id));
};

export const teacherMentorClass = (teacherId: string) => {
  const t = teacherById(teacherId);
  if (!t?.mentorClass) return null;
  return classById(t.mentorClass);
};

export const submissionsToGrade = (teacherId: string) =>
  assignmentsForTeacher(teacherId)
    .flatMap(a => submissionsForAssignment(a.id))
    .filter(s => s.status !== "not-submitted" && !s.graded);

export const activeAssignmentsForTeacher = (teacherId: string) =>
  assignmentsForTeacher(teacherId).filter(a => a.status === "open");
```

## Current user state

Skapa `lib/current-user.ts` med ett enkelt Context-baserat tillstånd:

```ts
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Role } from "./types";

type CurrentUser = {
  id: string;
  role: Role;
};

const DEFAULT: CurrentUser = { id: "t-anna", role: "teacher" };

const CurrentUserContext = createContext<{
  user: CurrentUser;
  setUser: (u: CurrentUser) => void;
}>({ user: DEFAULT, setUser: () => {} });

export function CurrentUserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<CurrentUser>(DEFAULT);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("lp.user") : null;
    if (stored) {
      try { setUserState(JSON.parse(stored)); } catch {}
    }
  }, []);

  const setUser = (u: CurrentUser) => {
    setUserState(u);
    if (typeof window !== "undefined") localStorage.setItem("lp.user", JSON.stringify(u));
  };

  return <CurrentUserContext.Provider value={{ user, setUser }}>{children}</CurrentUserContext.Provider>;
}

export const useCurrentUser = () => useContext(CurrentUserContext);
```

Och wrappa `app/layout.tsx` body i `<CurrentUserProvider>`.

## Notes på data-kvalitet

- **studentCount** på `classes.json` är ungefärlig (mellan 20-28).
- **schedule** har 5-6 lektioner per dag per klass → realistiskt veckoschema.
- **grades** har omdömen i text för åk 4-5, bokstavsbetyg för åk 6-9.
- **submissions** har en mix av "inlämnad / sent / ej inlämnad", med ~70% inlämnade och ~50% av dessa redan bedömda.
- All data är **statisk** — inga mutationer behövs. Vid "skicka uppgift", "rätta", etc → använd toast för bekräftelse men muta inte datan.

## När du behöver räkna något specifikt

T.ex. "närvaroprocent denna vecka" — du har INTE närvarodata. Hårdkoda rimliga värden (94%, 96%, 91%). Allt som inte finns i seed-datan: hårdkoda till rimligt värde direkt i komponenten. Skapa inte fler JSON-filer.
