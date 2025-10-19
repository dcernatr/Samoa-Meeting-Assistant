import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { transcribeAudio, generateSummary } from "./openai";
import multer from "multer";
import path from "path";
import fs from "fs";
import { insertMeetingNoteSchema } from "@shared/schema";

const upload = multer({ dest: "uploads/" });

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all meeting notes
  app.get("/api/notes", async (req, res) => {
    try {
      const notes = await storage.getAllMeetingNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });

  // Get a single meeting note
  app.get("/api/notes/:id", async (req, res) => {
    try {
      const note = await storage.getMeetingNote(req.params.id);
      if (!note) {
        return res.status(404).json({ error: "Note not found" });
      }
      res.json(note);
    } catch (error) {
      console.error("Error fetching note:", error);
      res.status(500).json({ error: "Failed to fetch note" });
    }
  });

  // Create a new meeting note with AI processing
  app.post("/api/notes", upload.single("audio"), async (req, res) => {
    try {
      const { title, templateType, transcription, duration } = req.body;

      // Validate required fields (transcription can come from either form field or audio file)
      if (!title || !templateType) {
        return res.status(400).json({ error: "Missing required fields: title and templateType are required" });
      }

      let finalTranscription = transcription || "";
      let finalDuration = parseInt(duration) || 0;

      // If audio file is provided, use Whisper for transcription
      if (req.file) {
        try {
          const audioPath = req.file.path;
          const whisperResult = await transcribeAudio(audioPath);
          
          // Use Whisper transcription (prefer it over web speech if both exist)
          if (whisperResult.text && whisperResult.text.trim()) {
            finalTranscription = whisperResult.text;
          }
          
          if (whisperResult.duration > 0) {
            finalDuration = Math.round(whisperResult.duration);
          }

          // Clean up uploaded file
          fs.unlinkSync(audioPath);
        } catch (error) {
          console.error("Error processing audio with Whisper:", error);
          // Continue with the provided transcription if Whisper fails
          if (!finalTranscription) {
            return res.status(500).json({ error: "Failed to transcribe audio and no transcription provided" });
          }
        }
      }

      // Ensure we have a transcription from either source
      if (!finalTranscription || !finalTranscription.trim()) {
        return res.status(400).json({ error: "No transcription available: provide either a transcription or audio file" });
      }

      // Generate AI summary
      const summary = await generateSummary(finalTranscription, templateType);

      // Create the note
      const noteData = {
        title,
        templateType,
        transcription: finalTranscription,
        summary: `${summary.cornellSummary}`,
        keyPoints: summary.keyPoints,
        actionItems: summary.actionItems,
        cornellCues: summary.cornellCues,
        cornellNotes: summary.cornellNotes,
        cornellSummary: summary.cornellSummary,
        tags: summary.tags,
        duration: finalDuration,
        audioUrl: null,
      };

      const savedNote = await storage.createMeetingNote(noteData);
      res.status(201).json(savedNote);
    } catch (error) {
      console.error("Error creating note:", error);
      res.status(500).json({ error: "Failed to create note" });
    }
  });

  // Update a meeting note
  app.patch("/api/notes/:id", async (req, res) => {
    try {
      // Validate update data with Zod schema (partial)
      const validation = insertMeetingNoteSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid update data", 
          details: validation.error.issues 
        });
      }

      const updatedNote = await storage.updateMeetingNote(req.params.id, validation.data);
      
      if (!updatedNote) {
        return res.status(404).json({ error: "Note not found" });
      }

      res.json(updatedNote);
    } catch (error) {
      console.error("Error updating note:", error);
      res.status(500).json({ error: "Failed to update note" });
    }
  });

  // Delete a meeting note
  app.delete("/api/notes/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteMeetingNote(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Note not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ error: "Failed to delete note" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
