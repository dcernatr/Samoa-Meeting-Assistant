import { useQuery } from "@tanstack/react-query";
import { type MeetingNote } from "@shared/schema";
import { NoteCard } from "@/components/note-card";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function NotesList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const { data: notes, isLoading } = useQuery<MeetingNote[]>({
    queryKey: ["/api/notes"],
  });

  const allTags = notes
    ? Array.from(new Set(notes.flatMap((note) => note.tags || [])))
    : [];

  const filteredNotes = notes?.filter((note) => {
    const matchesSearch =
      searchQuery === "" ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.transcription?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag = !selectedTag || note.tags?.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Todas las Notas</h1>
        <p className="text-muted-foreground">
          Encuentra y gestiona tus notas de reuniones
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar notas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>

        {allTags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Filtrar por etiqueta:</span>
            <Button
              variant={selectedTag === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTag(null)}
              data-testid="button-filter-all"
            >
              Todas
            </Button>
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTag === tag ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                data-testid={`badge-filter-${tag}`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      ) : filteredNotes && filteredNotes.length > 0 ? (
        <div className="grid gap-4">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {searchQuery || selectedTag
              ? "No se encontraron notas que coincidan con tu búsqueda"
              : "Aún no tienes notas. ¡Crea tu primera grabación!"}
          </p>
        </div>
      )}
    </div>
  );
}
