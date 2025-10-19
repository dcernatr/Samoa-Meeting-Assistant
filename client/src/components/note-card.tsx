import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type MeetingNote } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Clock, Tag as TagIcon } from "lucide-react";
import { Link } from "wouter";

interface NoteCardProps {
  note: MeetingNote;
}

export function NoteCard({ note }: NoteCardProps) {
  const formatDuration = (seconds: number | null): string => {
    if (!seconds) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getTemplateLabel = (templateType: string): string => {
    const labels: Record<string, string> = {
      "general": "General",
      "sales-call": "Ventas",
      "one-on-one": "1-a-1",
      "standup": "Standup",
      "interview": "Entrevista",
      "discovery-call": "Descubrimiento",
      "sprint-planning": "Sprint",
    };
    return labels[templateType] || templateType;
  };

  return (
    <Link href={`/notes/${note.id}`}>
      <Card className="p-6 cursor-pointer hover-elevate active-elevate-2 transition-all duration-200">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground mb-1 truncate" data-testid={`text-note-title-${note.id}`}>
                {note.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(note.createdAt), { 
                  addSuffix: true,
                  locale: es 
                })}
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0">
              {getTemplateLabel(note.templateType)}
            </Badge>
          </div>

          {note.transcription && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {note.transcription.substring(0, 150)}...
            </p>
          )}

          <div className="flex items-center gap-4 flex-wrap">
            {note.duration && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                <span className="font-mono">{formatDuration(note.duration)}</span>
              </div>
            )}

            {note.tags && note.tags.length > 0 && (
              <div className="flex items-center gap-2">
                <TagIcon className="w-3.5 h-3.5 text-muted-foreground" />
                <div className="flex gap-1.5 flex-wrap">
                  {note.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {note.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{note.tags.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
