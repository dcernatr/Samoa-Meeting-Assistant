import { Button } from "@/components/ui/button";
import { Mic, Square, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecordingControlsProps {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export function RecordingControls({
  isRecording,
  isPaused,
  duration,
  onStart,
  onPause,
  onResume,
  onStop,
}: RecordingControlsProps) {
  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="font-mono text-4xl font-semibold text-foreground" data-testid="text-duration">
        {formatDuration(duration)}
      </div>

      <div className="flex items-center gap-4">
        {!isRecording ? (
          <Button
            size="icon"
            className={cn(
              "w-16 h-16 rounded-full bg-primary hover:bg-primary/90",
              "shadow-lg hover:shadow-xl transition-all duration-200",
              "animate-pulse"
            )}
            onClick={onStart}
            data-testid="button-start-recording"
          >
            <Mic className="w-6 h-6" />
          </Button>
        ) : (
          <>
            {isPaused ? (
              <Button
                size="icon"
                className="w-12 h-12 rounded-full"
                variant="secondary"
                onClick={onResume}
                data-testid="button-resume-recording"
              >
                <Play className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                size="icon"
                className="w-12 h-12 rounded-full"
                variant="secondary"
                onClick={onPause}
                data-testid="button-pause-recording"
              >
                <Pause className="w-5 h-5" />
              </Button>
            )}

            <Button
              size="icon"
              className={cn(
                "w-16 h-16 rounded-full",
                isRecording && !isPaused && "animate-pulse"
              )}
              variant="destructive"
              onClick={onStop}
              data-testid="button-stop-recording"
            >
              <Square className="w-6 h-6" />
            </Button>
          </>
        )}
      </div>

      {isRecording && (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
          <span className="text-sm text-muted-foreground">
            {isPaused ? "Pausada" : "Grabando"}
          </span>
        </div>
      )}
    </div>
  );
}
