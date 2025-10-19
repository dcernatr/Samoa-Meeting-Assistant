import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { type MeetingNote } from "@shared/schema";
import { Download, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  note: MeetingNote;
}

export function ExportDialog({ open, onOpenChange, note }: ExportDialogProps) {
  const [format, setFormat] = useState<"text" | "markdown">("markdown");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateExportContent = (): string => {
    if (format === "markdown") {
      return `# ${note.title}

**Fecha:** ${new Date(note.createdAt).toLocaleString("es")}
**Tipo:** ${note.templateType}
**Duración:** ${note.duration ? `${Math.floor(note.duration / 60)}:${(note.duration % 60).toString().padStart(2, "0")}` : "N/A"}

## Transcripción

${note.transcription || "No disponible"}

## Puntos Clave

${note.keyPoints?.map((point, i) => `${i + 1}. ${point}`).join("\n") || "No disponible"}

## Elementos de Acción

${note.actionItems?.map((item, i) => `- [ ] ${item}`).join("\n") || "No disponible"}

## Método Cornell

### Claves
${note.cornellCues || "No disponible"}

### Notas
${note.cornellNotes || "No disponible"}

### Resumen
${note.cornellSummary || "No disponible"}

---
${note.tags?.length ? `Etiquetas: ${note.tags.join(", ")}` : ""}
`;
    } else {
      return `${note.title}

Fecha: ${new Date(note.createdAt).toLocaleString("es")}
Tipo: ${note.templateType}
Duración: ${note.duration ? `${Math.floor(note.duration / 60)}:${(note.duration % 60).toString().padStart(2, "0")}` : "N/A"}

TRANSCRIPCIÓN
${note.transcription || "No disponible"}

PUNTOS CLAVE
${note.keyPoints?.map((point, i) => `${i + 1}. ${point}`).join("\n") || "No disponible"}

ELEMENTOS DE ACCIÓN
${note.actionItems?.map((item) => `• ${item}`).join("\n") || "No disponible"}

MÉTODO CORNELL

Claves:
${note.cornellCues || "No disponible"}

Notas:
${note.cornellNotes || "No disponible"}

Resumen:
${note.cornellSummary || "No disponible"}

${note.tags?.length ? `Etiquetas: ${note.tags.join(", ")}` : ""}
`;
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateExportContent());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copiado",
        description: "El contenido se ha copiado al portapapeles",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo copiar al portapapeles",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    const content = generateExportContent();
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9]/gi, "_")}.${format === "markdown" ? "md" : "txt"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Descargado",
      description: "El archivo se ha descargado correctamente",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Exportar Nota</DialogTitle>
          <DialogDescription>
            Elige el formato de exportación y descarga o copia el contenido
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-3">
            <Label>Formato de Exportación</Label>
            <RadioGroup value={format} onValueChange={(v) => setFormat(v as "text" | "markdown")}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="markdown" id="markdown" data-testid="radio-markdown" />
                <Label htmlFor="markdown" className="font-normal cursor-pointer">
                  Markdown (.md)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="text" id="text" data-testid="radio-text" />
                <Label htmlFor="text" className="font-normal cursor-pointer">
                  Texto Plano (.txt)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Vista Previa</Label>
            <div className="max-h-64 overflow-y-auto rounded-lg border border-border bg-muted p-4">
              <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                {generateExportContent()}
              </pre>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleCopy}
              variant="secondary"
              className="flex-1"
              data-testid="button-copy"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copiar
                </>
              )}
            </Button>
            <Button
              onClick={handleDownload}
              className="flex-1"
              data-testid="button-download"
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
