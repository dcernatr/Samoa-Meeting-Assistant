import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Meeting Note Schema
export const meetingNotes = pgTable("meeting_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  templateType: text("template_type").notNull(),
  transcription: text("transcription").notNull(),
  summary: text("summary"),
  keyPoints: text("key_points").array(),
  actionItems: text("action_items").array(),
  cornellCues: text("cornell_cues"),
  cornellNotes: text("cornell_notes"),
  cornellSummary: text("cornell_summary"),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`),
  duration: integer("duration"),
  audioUrl: text("audio_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertMeetingNoteSchema = createInsertSchema(meetingNotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertMeetingNote = z.infer<typeof insertMeetingNoteSchema>;
export type MeetingNote = typeof meetingNotes.$inferSelect;

// Template Types
export const templateTypes = [
  "general",
  "sales-call",
  "one-on-one",
  "standup",
  "interview",
  "discovery-call",
  "sprint-planning",
] as const;

export type TemplateType = typeof templateTypes[number];

// Template Information
export interface Template {
  id: TemplateType;
  name: string;
  description: string;
  icon: string;
}

export const templates: Template[] = [
  {
    id: "general",
    name: "General",
    description: "Notas generales para cualquier tipo de reunión",
    icon: "FileText",
  },
  {
    id: "sales-call",
    name: "Llamada de Ventas",
    description: "Captura puntos de dolor, presupuesto y objeciones",
    icon: "TrendingUp",
  },
  {
    id: "one-on-one",
    name: "1-a-1",
    description: "Reuniones individuales con miembros del equipo",
    icon: "Users",
  },
  {
    id: "standup",
    name: "Standup de Equipo",
    description: "Actualizaciones diarias y bloqueadores",
    icon: "Coffee",
  },
  {
    id: "interview",
    name: "Entrevista de Investigación",
    description: "Investigación de usuarios y descubrimiento",
    icon: "Search",
  },
  {
    id: "discovery-call",
    name: "Descubrimiento de Clientes",
    description: "Primera llamada con clientes potenciales",
    icon: "Lightbulb",
  },
  {
    id: "sprint-planning",
    name: "Planificación de Sprint",
    description: "Planificación de tareas y estimación",
    icon: "Calendar",
  },
];

// Recording State
export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  currentTranscription: string;
}
