import { templates } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  TrendingUp,
  Users,
  Coffee,
  Search,
  Lightbulb,
  Calendar,
  Play,
} from "lucide-react";
import { useLocation } from "wouter";

const iconMap = {
  FileText,
  TrendingUp,
  Users,
  Coffee,
  Search,
  Lightbulb,
  Calendar,
};

export default function Templates() {
  const [, setLocation] = useLocation();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Plantillas</h1>
        <p className="text-muted-foreground">
          Plantillas diseñadas para diferentes tipos de reuniones
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => {
          const Icon = iconMap[template.icon as keyof typeof iconMap];

          return (
            <Card
              key={template.id}
              className="p-6 space-y-4 hover-elevate transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"
              >
                <Icon className="w-6 h-6 text-primary" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">{template.name}</h3>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>

              <Button
                className="w-full"
                onClick={() => setLocation("/")}
                data-testid={`button-use-template-${template.id}`}
              >
                <Play className="w-4 h-4 mr-2" />
                Usar Plantilla
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="p-6 bg-muted/50">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">¿Qué hace cada plantilla?</h3>
          <p className="text-sm text-muted-foreground">
            Cada plantilla está optimizada para extraer información específica de tu reunión:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
            <li><strong>Llamada de Ventas:</strong> Puntos de dolor, presupuesto, objeciones y próximos pasos</li>
            <li><strong>1-a-1:</strong> Feedback, objetivos personales, bloqueadores y desarrollo</li>
            <li><strong>Standup:</strong> Progreso, bloqueadores y plan del día</li>
            <li><strong>Entrevista:</strong> Insights del usuario, problemas y necesidades</li>
            <li><strong>Descubrimiento:</strong> Contexto del cliente, requisitos y oportunidades</li>
            <li><strong>Sprint Planning:</strong> Tareas, estimaciones y asignaciones</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
