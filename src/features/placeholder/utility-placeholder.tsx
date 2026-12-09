import { Construction } from "lucide-react";
import { useLocation } from "react-router";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { utilities } from "../../config/utilities";

export function UtilityPlaceholder() {
  const { pathname } = useLocation();
  const utility = utilities.find((item) => item.path === pathname);
  const title = utility?.name ?? "Page not found";

  return (
    <div className="space-y-6">
      <PageHeading
        description={utility?.description}
        path={pathname.slice(1) || "workspace"}
        title={title}
      />
      <Panel className="flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center">
        <Construction
          aria-hidden="true"
          className="size-6 text-terminal-green"
        />
        <p className="text-sm font-medium text-xinkit-text">
          Utility workspace
        </p>
        <p className="max-w-md text-xs leading-relaxed text-xinkit-muted">
          This screen is a visual foundation. Utility behavior will be added
          after the interface structure is approved.
        </p>
      </Panel>
    </div>
  );
}
