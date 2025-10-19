import { useQuery } from "@tanstack/react-query";
import { type MeetingNote } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tag as TagIcon, FileText } from "lucide-react";
import { Link } from "wouter";
import { NoteCard } from "@/components/note-card";
import { useState } from "react";

export default function Tags() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const { data: notes } = useQuery<MeetingNote[]>({
    queryKey: ["/api/notes"],
  });

  const tagCounts = notes?.reduce((acc, note) => {
    note.tags?.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>) || {};

  const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);

  const filteredNotes = selectedTag
    ? notes?.filter((note) => note.tags?.includes(selectedTag))
    : [];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Etiquetas</h1>
          <p className="text-muted-foreground">
            Organiza y encuentra tus notas por etiquetas
          </p>
        </div>
        {selectedTag && (
          <Button
            variant="outline"
            onClick={() => setSelectedTag(null)}
            data-testid="button-clear-tag"
          >
            Limpiar filtro
          </Button>
        )}
      </div>

      {sortedTags.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedTags.map(([tag, count]) => (
              <Card
                key={tag}
                className={`p-6 cursor-pointer hover-elevate active-elevate-2 transition-all duration-200 ${
                  selectedTag === tag ? "border-primary bg-primary/5" : ""
                }`}
                onClick={() => setSelectedTag(tag)}
                data-testid={`card-tag-${tag}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      selectedTag === tag ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                    }`}>
                      <TagIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-foreground truncate">
                        {tag}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {count} {count === 1 ? "nota" : "notas"}
                      </p>
                    </div>
                  </div>
                  <Badge variant={selectedTag === tag ? "default" : "secondary"} className="shrink-0">
                    {count}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>

          {selectedTag && filteredNotes && filteredNotes.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Notas etiquetadas con "{selectedTag}"
              </h2>
              <div className="grid gap-4">
                {filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                No hay etiquetas todavía
              </h3>
              <p className="text-sm text-muted-foreground">
                Las etiquetas se generan automáticamente cuando guardas notas
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
