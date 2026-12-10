import { liveQuery } from "dexie";
import { useEffect, useState } from "react";

export type LiveQueryState<T> = {
  value?: T;
  error?: unknown;
};

export function useLiveQuery<T>(query: () => Promise<T>): LiveQueryState<T> {
  const [state, setState] = useState<LiveQueryState<T>>({});
  useEffect(() => {
    const subscription = liveQuery(query).subscribe({
      next: (value) => setState({ value }),
      error: (error: unknown) => setState({ error }),
    });
    return () => subscription.unsubscribe();
  }, [query]);

  return state;
}
