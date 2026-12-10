import { useRegisterSW } from "virtual:pwa-register/react";
import { Button } from "../ui/button";

export function PwaUpdateNotice() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!offlineReady && !needRefresh) return null;

  return (
    <section
      aria-live="polite"
      className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-xinkit-border bg-xinkit-raised p-4"
      role="status"
    >
      <p className="text-xs text-xinkit-text">
        {needRefresh
          ? "A new version of XinKit is available."
          : "XinKit is ready to use offline."}
      </p>
      <div className="flex gap-2">
        {needRefresh && (
          <Button
            onClick={() => void updateServiceWorker(true)}
            variant="primary"
          >
            Update now
          </Button>
        )}
        <Button
          onClick={() => {
            setNeedRefresh(false);
            setOfflineReady(false);
          }}
        >
          {needRefresh ? "Later" : "Dismiss"}
        </Button>
      </div>
    </section>
  );
}
