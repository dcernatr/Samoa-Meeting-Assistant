import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon, Info } from "lucide-react";

export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Configuración</h1>
        <p className="text-muted-foreground">
          Gestiona tu cuenta y preferencias de la aplicación
        </p>
      </div>

      <Card className="p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Configuración General</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Ajusta las preferencias de la aplicación
          </p>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Idioma de Transcripción</Label>
              <p className="text-sm text-muted-foreground">
                Español (configurado automáticamente)
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Formato de Exportación Predeterminado</Label>
              <p className="text-sm text-muted-foreground">
                Markdown (.md)
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Modelo de IA</Label>
              <p className="text-sm text-muted-foreground">
                OpenAI GPT-5 (última versión)
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-muted/50 border-border">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Acerca de TicNote</h3>
            <p className="text-sm text-muted-foreground">
              TicNote utiliza inteligencia artificial avanzada para transcribir y resumir tus reuniones.
              La transcripción se realiza en tiempo real usando Web Speech API, y los resúmenes
              se generan con OpenAI GPT-5 y Whisper.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
