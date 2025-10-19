import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { type MeetingNote } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CornellNotes } from "@/components/cornell-notes";
import { ExportDialog } from "@/components/export-dialog";
import { 
  ArrowLeft, 
  Download, 
  Trash2, 
  Clock, 
  Calendar,
  Loader2,
  CheckSquare 
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function NoteDetail() {
  const [, params] = useRoute("/notes/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: note, isLoading } = useQuery<MeetingNote>({
    queryKey: ["/api/notes", params?.id],
    enabled: !!params?.id,
  });

  const formatDuration = (seconds: number | null): string => {
    if (!seconds) return "0:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const getTemplateLabel = (templateType: string): string => {
    const labels: Record<string, string> = {
      "general": "General",
      "sales-call": "Llamada de Ventas",
      "one-on-one": "1-a-1",
      "standup": "Standup de Equipo",
      "interview": "Entrevista de Investigación",
      "discovery-call": "Descubrimiento de Clientes",
      "sprint-planning": "Planificación de Sprint",
    };
    return labels[templateType] || templateType;
  };

  const handleDelete = async () => {
    if (!note) return;

    setIsDeleting(true);
    try {
      await apiRequest("DELETE", `/api/notes/${note.id}`);
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      
      toast({
        title: "Nota eliminada",
        description: "La nota ha sido eliminada correctamente",
      });

      setLocation("/notes");
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo eliminar la nota",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setDeleteOpen(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="max-w-5xl mx-auto text-center py-12">
        <p className="text-muted-foreground mb-4">Nota no encontrada</p>
        <Button onClick={() => setLocation("/notes")} data-testid="button-back">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Notas
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/notes")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold text-foreground" data-testid="text-note-title">
            {note.title}
          </h1>
        </div>
        <Button
          variant="outline"
          onClick={() => setExportOpen(true)}
          data-testid="button-export"
        >
          <Download className="w-4 h-4 mr-2" />
          Exportar
        </Button>
        <Button
          variant="destructive"
          onClick={() => setDeleteOpen(true)}
          data-testid="button-delete"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Eliminar
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(note.createdAt), "PPP", { locale: es })}</span>
          </div>
          {note.duration && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatDuration(note.duration)}</span>
            </div>
          )}
          <Badge variant="secondary">{getTemplateLabel(note.templateType)}</Badge>
          {note.tags && note.tags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {note.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-1">Transcripción</h2>
          <p className="text-sm text-muted-foreground">Texto completo de la reunión</p>
        </div>
        <Separator />
        <div className="prose prose-sm max-w-none">
          <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {note.transcription}
          </p>
        </div>
      </Card>

      {note.keyPoints && note.keyPoints.length > 0 && (
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-1">Puntos Clave</h2>
            <p className="text-sm text-muted-foreground">Ideas y conceptos principales</p>
          </div>
          <Separator />
          <ul className="space-y-2">
            {note.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-sm text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {note.actionItems && note.actionItems.length > 0 && (
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-1">Elementos de Acción</h2>
            <p className="text-sm text-muted-foreground">Tareas y próximos pasos</p>
          </div>
          <Separator />
          <ul className="space-y-2">
            {note.actionItems.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckSquare className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {(note.cornellCues || note.cornellNotes || note.cornellSummary) && (
        <CornellNotes
          cues={note.cornellCues}
          notes={note.cornellNotes}
          summary={note.cornellSummary}
        />
      )}

      <ExportDialog open={exportOpen} onOpenChange={setExportOpen} note={note} />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar nota?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La nota "{note.title}" será eliminada permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Eliminando...
                </>
              ) : (
                "Eliminar"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
