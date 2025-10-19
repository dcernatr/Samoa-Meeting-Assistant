import { templates, type TemplateType } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { 
  FileText, 
  TrendingUp, 
  Users, 
  Coffee, 
  Search, 
  Lightbulb, 
  Calendar 
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  FileText,
  TrendingUp,
  Users,
  Coffee,
  Search,
  Lightbulb,
  Calendar,
};

interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onTemplateSelect: (template: TemplateType) => void;
}

export function TemplateSelector({ selectedTemplate, onTemplateSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-foreground mb-1">Tipo de Reunión</h3>
        <p className="text-sm text-muted-foreground">
          Selecciona una plantilla para estructurar tus notas
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {templates.map((template) => {
          const Icon = iconMap[template.icon as keyof typeof iconMap];
          const isSelected = selectedTemplate === template.id;

          return (
            <Card
              key={template.id}
              className={cn(
                "p-4 cursor-pointer transition-all duration-200 hover-elevate active-elevate-2",
                "border",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-card-border hover:border-border"
              )}
              onClick={() => onTemplateSelect(template.id)}
              data-testid={`template-${template.id}`}
            >
              <div className="flex flex-col items-start gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-foreground">{template.name}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {template.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
