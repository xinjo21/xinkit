import { Sparkles } from "lucide-react";
import { utilities } from "../../config/utilities";
import { UtilityCard } from "./components/utility-card";

export function DashboardPage() {
  const dashboardUtilities = utilities.filter(
    (utility) => utility.group !== "Workspace" && utility.group !== "Settings",
  );

  return (
    <div>
      <section aria-labelledby="utilities-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="size-4 text-terminal-blue" />
          <h2
            className="text-xs font-medium uppercase tracking-wide text-xinkit-muted"
            id="utilities-heading"
          >
            Utilities
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardUtilities.map((utility) => (
            <UtilityCard key={utility.path} utility={utility} />
          ))}
        </div>
      </section>
    </div>
  );
}
