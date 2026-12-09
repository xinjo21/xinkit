import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

export function StatusBar() {
  const [online, setOnline] = useState(navigator.onLine);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const updateOnline = () => setOnline(navigator.onLine);
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  return (
    <footer className="flex min-h-7 items-center justify-between gap-3 border-t border-xinkit-border/70 bg-xinkit-raised/75 px-3 text-xs text-xinkit-muted backdrop-blur-md sm:px-4">
      <span className="flex items-center gap-2">
        <span
          className={`size-2 rounded-full ${online ? "bg-terminal-green" : "bg-xinkit-warning"}`}
        />
        {online ? "ONLINE" : "OFFLINE"}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock3 aria-hidden="true" className="size-3" />
        {new Intl.DateTimeFormat(undefined, {
          weekday: "short",
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }).format(now)}
      </span>
      <span className="hidden sm:inline">LOCAL MODE</span>
    </footer>
  );
}
