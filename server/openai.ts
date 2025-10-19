import OpenAI from "openai";
import fs from "fs";

// Reference: Using the javascript_openai blueprint
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface SummaryResult {
  keyPoints: string[];
  actionItems: string[];
  cornellCues: string;
  cornellNotes: string;
  cornellSummary: string;
  tags: string[];
}

export async function transcribeAudio(audioFilePath: string): Promise<{ text: string; duration: number }> {
  try {
    const audioReadStream = fs.createReadStream(audioFilePath);

    const transcription = await openai.audio.transcriptions.create({
      file: audioReadStream,
      model: "whisper-1",
    });

    return {
      text: transcription.text,
      duration: transcription.duration || 0,
    };
  } catch (error) {
    console.error("Error transcribing audio:", error);
    throw new Error("Failed to transcribe audio");
  }
}

export async function generateSummary(
  transcription: string,
  templateType: string
): Promise<SummaryResult> {
  try {
    const templatePrompts: Record<string, string> = {
      "sales-call": "Esta es una llamada de ventas. Enfócate en: puntos de dolor del prospecto, presupuesto discutido, objeciones planteadas, próximos pasos y oportunidades.",
      "one-on-one": "Esta es una reunión 1-a-1. Enfócate en: feedback intercambiado, objetivos personales, bloqueadores actuales, desarrollo profesional y acciones de seguimiento.",
      "standup": "Este es un standup de equipo. Enfócate en: progreso desde ayer, plan de hoy, bloqueadores y dependencias del equipo.",
      "interview": "Esta es una entrevista de investigación. Enfócate en: insights del usuario, problemas identificados, necesidades expresadas y oportunidades descubiertas.",
      "discovery-call": "Esta es una llamada de descubrimiento de clientes. Enfócate en: contexto del cliente, requisitos identificados, limitaciones y oportunidades de negocio.",
      "sprint-planning": "Esta es una planificación de sprint. Enfócate en: tareas identificadas, estimaciones, asignaciones y objetivos del sprint.",
      "general": "Esta es una reunión general. Identifica los puntos principales, decisiones tomadas y acciones requeridas.",
    };

    const contextPrompt = templatePrompts[templateType] || templatePrompts["general"];

    const systemPrompt = `Eres un asistente experto en tomar notas de reuniones. ${contextPrompt}

Analiza la siguiente transcripción y genera un resumen estructurado en formato JSON con:
1. keyPoints: Array de 3-7 puntos clave principales (frases completas)
2. actionItems: Array de elementos de acción específicos y accionables
3. cornellCues: Preguntas clave y palabras importantes (formato de texto, una por línea)
4. cornellNotes: Notas detalladas organizadas (formato de texto con párrafos)
5. cornellSummary: Resumen conciso de la reunión (2-3 oraciones)
6. tags: Array de 3-5 etiquetas relevantes (una palabra cada una, como "ventas", "producto", "técnico", etc.)

Responde SOLO con JSON válido en español.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: `Transcripción de la reunión:\n\n${transcription}`,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    return {
      keyPoints: result.keyPoints || [],
      actionItems: result.actionItems || [],
      cornellCues: result.cornellCues || "",
      cornellNotes: result.cornellNotes || "",
      cornellSummary: result.cornellSummary || "",
      tags: result.tags || [],
    };
  } catch (error) {
    console.error("Error generating summary:", error);
    throw new Error("Failed to generate summary");
  }
}
