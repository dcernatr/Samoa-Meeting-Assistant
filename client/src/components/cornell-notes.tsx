import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface CornellNotesProps {
  cues?: string | null;
  notes?: string | null;
  summary?: string | null;
}

export function CornellNotes({ cues, notes, summary }: CornellNotesProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Método Cornell</h3>
          <p className="text-sm text-muted-foreground">
            Notas estructuradas para mejor retención y revisión
          </p>
        </div>

        <Separator />

        <div className="grid md:grid-cols-[30%_70%] gap-6">
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Claves y Preguntas</h4>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
              {cues || "No hay claves disponibles"}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Notas Principales</h4>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {notes || "No hay notas disponibles"}
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Resumen</h4>
          <div className="text-sm text-muted-foreground whitespace-pre-wrap">
            {summary || "No hay resumen disponible"}
          </div>
        </div>
      </div>
    </Card>
  );
}
