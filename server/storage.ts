import { type MeetingNote, type InsertMeetingNote } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Meeting Notes CRUD
  getMeetingNote(id: string): Promise<MeetingNote | undefined>;
  getAllMeetingNotes(): Promise<MeetingNote[]>;
  createMeetingNote(note: InsertMeetingNote): Promise<MeetingNote>;
  updateMeetingNote(id: string, note: Partial<InsertMeetingNote>): Promise<MeetingNote | undefined>;
  deleteMeetingNote(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private meetingNotes: Map<string, MeetingNote>;

  constructor() {
    this.meetingNotes = new Map();
  }

  async getMeetingNote(id: string): Promise<MeetingNote | undefined> {
    return this.meetingNotes.get(id);
  }

  async getAllMeetingNotes(): Promise<MeetingNote[]> {
    return Array.from(this.meetingNotes.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createMeetingNote(insertNote: InsertMeetingNote): Promise<MeetingNote> {
    const id = randomUUID();
    const now = new Date();
    const note: MeetingNote = {
      ...insertNote,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.meetingNotes.set(id, note);
    return note;
  }

  async updateMeetingNote(
    id: string,
    updates: Partial<InsertMeetingNote>
  ): Promise<MeetingNote | undefined> {
    const existing = this.meetingNotes.get(id);
    if (!existing) return undefined;

    const updated: MeetingNote = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.meetingNotes.set(id, updated);
    return updated;
  }

  async deleteMeetingNote(id: string): Promise<boolean> {
    return this.meetingNotes.delete(id);
  }
}

export const storage = new MemStorage();
