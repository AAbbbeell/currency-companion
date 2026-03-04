import { RefreshCw } from "lucide-react";

interface RefreshButtonProps {
  lastUpdated?: string;
  isFetching: boolean;
  onRefresh: () => void;
}

export function RefreshButton({ lastUpdated, isFetching, onRefresh }: RefreshButtonProps) {
  return (
    <div className="mt-6 text-center">
      <button
        onClick={onRefresh}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Refresh exchange rates"
      >
        <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} />
        {lastUpdated ? `Last updated: ${lastUpdated}` : "Refresh rates"}
      </button>
    </div>
  );
}
