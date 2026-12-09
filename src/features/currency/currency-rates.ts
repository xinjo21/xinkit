import { z } from "zod";

const apiUrl = "https://api.frankfurter.dev/v2";
const currencyCacheKey = "xinkit:currency:currencies";
const cacheFreshForMs = 12 * 60 * 60 * 1000;
const currenciesSchema = z.array(
  z.object({
    iso_code: z.string().min(3).max(10),
    name: z.string().min(1),
    type: z.string(),
  }),
);
const rateSchema = z.object({
  date: z.string(),
  base: z.string(),
  quote: z.string(),
  rate: z.number().positive().finite(),
});

export type CurrencyOption = {
  code: string;
  name: string;
};

export type ExchangeRate = z.infer<typeof rateSchema>;

export type CachedValue<T> = {
  savedAt: number;
  value: T;
};

const currenciesCacheSchema = z.object({
  savedAt: z.number().finite(),
  value: z.array(
    z.object({
      code: z.string(),
      name: z.string(),
    }),
  ),
});
const rateCacheSchema = z.object({
  savedAt: z.number().finite(),
  value: rateSchema,
});

function readCache<T>(
  key: string,
  schema: z.ZodType<CachedValue<T>>,
): CachedValue<T> | null {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return null;
    const parsed: unknown = JSON.parse(stored);
    const result = schema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, value: CachedValue<unknown>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getCachedCurrencies() {
  return readCache(currencyCacheKey, currenciesCacheSchema);
}

export function getCachedRate(base: string, quote: string) {
  return readCache(`xinkit:currency:rate:${base}:${quote}`, rateCacheSchema);
}

export function isCacheFresh(savedAt: number) {
  return Date.now() - savedAt < cacheFreshForMs;
}

async function getJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Exchange-rate service returned ${response.status}.`);
  }
  return response.json() as Promise<unknown>;
}

export async function fetchCurrencies(signal?: AbortSignal) {
  const parsed = currenciesSchema.safeParse(
    await getJson(`${apiUrl}/currencies`, signal),
  );
  if (!parsed.success) {
    throw new Error("Exchange-rate service returned invalid currency data.");
  }

  const currencies = parsed.data
    .filter(
      (currency) =>
        currency.type === "currency" && /^[A-Z]{3}$/.test(currency.iso_code),
    )
    .map(({ iso_code, name }) => ({ code: iso_code, name }))
    .sort((left, right) => left.code.localeCompare(right.code));
  if (currencies.length === 0) {
    throw new Error("No currencies are available from the rate provider.");
  }

  const savedAt = Date.now();
  const cacheAvailable = writeCache(currencyCacheKey, {
    savedAt,
    value: currencies,
  });
  return { data: { savedAt, value: currencies }, cacheAvailable };
}

export async function fetchExchangeRate(
  base: string,
  quote: string,
  signal?: AbortSignal,
) {
  const parsed = rateSchema.safeParse(
    await getJson(
      `${apiUrl}/rate/${encodeURIComponent(base)}/${encodeURIComponent(quote)}`,
      signal,
    ),
  );
  if (!parsed.success) {
    throw new Error("Exchange-rate service returned invalid rate data.");
  }

  const savedAt = Date.now();
  const cacheAvailable = writeCache(`xinkit:currency:rate:${base}:${quote}`, {
    savedAt,
    value: parsed.data,
  });
  return { data: { savedAt, value: parsed.data }, cacheAvailable };
}
