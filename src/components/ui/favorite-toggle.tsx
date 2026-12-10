import { Star } from "lucide-react";

export function FavoriteToggle({
  name,
  favorite,
  onToggle,
  className = "",
}: {
  name: string;
  favorite: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      aria-label={
        favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`
      }
      aria-pressed={favorite}
      className={`grid size-8 shrink-0 place-items-center text-xinkit-muted transition-colors hover:text-terminal-blue focus-visible:outline-2 focus-visible:outline-terminal-blue ${
        favorite ? "text-terminal-blue" : ""
      } ${className}`}
      onClick={onToggle}
      type="button"
    >
      <Star
        aria-hidden="true"
        className={`size-4 ${favorite ? "fill-current" : ""}`}
      />
    </button>
  );
}
