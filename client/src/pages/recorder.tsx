import { useState, useEffect, useRef } from "react";
import { WaveformVisualizer } from "@/components/waveform-visualizer";
import { RecordingControls } from "@/components/recording-controls";
import { TemplateSelector } from "@/components/template-selector";
import { type TemplateType } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";

export default function Recorder() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("general");
  const [title, setTitle] = useState("");
  const [transcription, setTranscription] = useState("");
  const [audioStream, setAudioStream] = useState<MediaStream>();
  const [isProcessing, setIsProcessing] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder>();
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout>();
  const recognitionRef = useRef<any>();

  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, isPaused]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setAudioStream(stream);

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);

      // Start Web Speech API for real-time transcription
      if ('webkitSpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'es-ES';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          if (finalTranscript) {
            setTranscription((prev) => prev + finalTranscript);
          }
        };

        recognition.start();
        recognitionRef.current = recognition;
      }

      toast({
        title: "Grabación iniciada",
        description: "La transcripción en tiempo real está activa",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo acceder al micrófono",
        variant: "destructive",
      });
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "paused") {
      mediaRecorderRef.current.resume();
      setIsPaused(false);

      if ('webkitSpeechRecognition' in window && recognitionRef.current) {
        recognitionRef.current.start();
      }
    }
  };

  const stopRecording = async () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);

      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }

      if (audioStream) {
        audioStream.getTracks().forEach((track) => track.stop());
      }

      // Wait for all data to be collected
      await new Promise((resolve) => {
        if (mediaRecorderRef.current) {
          mediaRecorderRef.current.onstop = resolve;
        }
      });
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast({
        title: "Error",
        description: "Por favor ingresa un título para la nota",
        variant: "destructive",
      });
      return;
    }

    if (!transcription.trim()) {
      toast({
        title: "Error",
        description: "No hay transcripción disponible para guardar",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Create audio blob if available
      let audioBlob: Blob | null = null;
      if (audioChunksRef.current.length > 0) {
        audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      }

      // Send to backend for processing
      const formData = new FormData();
      formData.append("title", title);
      formData.append("templateType", selectedTemplate);
      formData.append("transcription", transcription);
      formData.append("duration", duration.toString());
      
      if (audioBlob) {
        formData.append("audio", audioBlob, "recording.webm");
      }

      const response = await fetch("/api/notes", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to save note");
      }

      const savedNote = await response.json();

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });

      toast({
        title: "Nota guardada",
        description: "Tu nota ha sido procesada y guardada correctamente",
      });

      // Navigate to the saved note
      setLocation(`/notes/${savedNote.id}`);
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo guardar la nota. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Nueva Grabación</h1>
        <p className="text-muted-foreground">
          Graba tu reunión y obtén transcripciones y resúmenes automáticos
        </p>
      </div>

      <WaveformVisualizer isRecording={isRecording && !isPaused} audioStream={audioStream} />

      <RecordingControls
        isRecording={isRecording}
        isPaused={isPaused}
        duration={duration}
        onStart={startRecording}
        onPause={pauseRecording}
        onResume={resumeRecording}
        onStop={stopRecording}
      />

      <TemplateSelector
        selectedTemplate={selectedTemplate}
        onTemplateSelect={setSelectedTemplate}
      />

      <Card className="p-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Título de la Reunión</Label>
          <Input
            id="title"
            placeholder="Ej: Reunión con el equipo de ventas"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-testid="input-title"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="transcription">Transcripción en Tiempo Real</Label>
          <Textarea
            id="transcription"
            placeholder="La transcripción aparecerá aquí mientras grabas..."
            value={transcription}
            onChange={(e) => setTranscription(e.target.value)}
            className="min-h-[200px] font-mono text-sm"
            data-testid="textarea-transcription"
          />
          <p className="text-xs text-muted-foreground">
            Puedes editar la transcripción manualmente si es necesario
          </p>
        </div>

        <Button
          onClick={handleSave}
          disabled={isProcessing || !title.trim() || !transcription.trim()}
          className="w-full"
          data-testid="button-save"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Procesando con IA...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Guardar y Generar Resumen
            </>
          )}
        </Button>
      </Card>
    </div>
  );
}
