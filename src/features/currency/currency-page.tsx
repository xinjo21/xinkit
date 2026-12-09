import Decimal from "decimal.js";
import { ArrowLeftRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Button } from "../../components/ui/button";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  fetchCurrencies,
  fetchExchangeRate,
  getCachedCurrencies,
  getCachedRate,
  isCacheFresh,
  type CachedValue,
  type CurrencyOption,
  type ExchangeRate,
} from "./currency-rates";

type RateState = {
  cached: CachedValue<ExchangeRate> | null;
  error: string | null;
  cacheAvailable: boolean;
};

function getCurrencyFractionDigits(currency: string) {
  return (
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 2
  );
}

function parseAmount(value: string) {
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return null;
  const amount = new Decimal(value);
  return amount.isFinite() ? amount : null;
}

export function CurrencyPage() {
  const [searchParams] = useSearchParams();
  const [initialCurrencies] = useState(getCachedCurrencies);
  const [currencies, setCurrencies] = useState<CurrencyOption[]>(
    initialCurrencies?.value ?? [],
  );
  const [currenciesLoading, setCurrenciesLoading] = useState(
    initialCurrencies === null,
  );
  const [currenciesError, setCurrenciesError] = useState<string | null>(null);
  const [currenciesCacheAvailable, setCurrenciesCacheAvailable] =
    useState(true);
  const [base, setBase] = useState(searchParams.get("from") ?? "PHP");
  const [targets, setTargets] = useState(() => {
    const requested = searchParams
      .getAll("to")
      .filter((currency) => /^[A-Z]{3}$/i.test(currency))
      .slice(0, 4);
    const selected =
      requested.length > 0
        ? [...new Set(requested.map((currency) => currency.toUpperCase()))]
        : ["USD"];
    return selected.slice(0, 4);
  });
  const [targetMenuOpen, setTargetMenuOpen] = useState(false);
  const [targetSearch, setTargetSearch] = useState("");
  const targetMenuRef = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState(searchParams.get("amount") ?? "1");
  const [online, setOnline] = useState(navigator.onLine);
  const [retryCurrencies, setRetryCurrencies] = useState(0);
  const [retryRate, setRetryRate] = useState(0);
  const [rateStates, setRateStates] = useState<
    Record<string, RateState | undefined>
  >({});

  useEffect(() => {
    const updateOnline = () => setOnline(navigator.onLine);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  useEffect(() => {
    if (!targetMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !targetMenuRef.current?.contains(event.target)
      ) {
        setTargetMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTargetMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [targetMenuOpen]);

  useEffect(() => {
    let active = true;
    const cached = getCachedCurrencies();
    if (cached && (isCacheFresh(cached.savedAt) || !online)) return;
    if (!online) return;
    const controller = new AbortController();
    void fetchCurrencies(controller.signal)
      .then(({ data, cacheAvailable }) => {
        if (!active) return;
        setCurrencies(data.value);
        setCurrenciesCacheAvailable(cacheAvailable);
        setCurrenciesLoading(false);
        setCurrenciesError(null);
      })
      .catch((error: unknown) => {
        if (!active || controller.signal.aborted) return;
        setCurrenciesLoading(false);
        setCurrenciesError(
          error instanceof Error ? error.message : "Unable to load currencies.",
        );
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [online, retryCurrencies]);

  useEffect(() => {
    let active = true;
    const controllers: AbortController[] = [];
    if (!online) return;
    for (const target of targets) {
      if (!target || target === base) continue;
      const pair = `${base}:${target}`;
      const cached = getCachedRate(base, target);
      if (cached && isCacheFresh(cached.savedAt)) continue;

      const controller = new AbortController();
      controllers.push(controller);
      void fetchExchangeRate(base, target, controller.signal)
        .then(({ data, cacheAvailable }) => {
          if (!active) return;
          setRateStates((current) => ({
            ...current,
            [pair]: { cached: data, error: null, cacheAvailable },
          }));
        })
        .catch((error: unknown) => {
          if (!active || controller.signal.aborted) return;
          setRateStates((current) => ({
            ...current,
            [pair]: {
              cached: current[pair]?.cached ?? getCachedRate(base, target),
              error:
                error instanceof Error
                  ? error.message
                  : "Unable to load the exchange rate.",
              cacheAvailable: current[pair]?.cacheAvailable ?? true,
            },
          }));
        });
    }

    return () => {
      active = false;
      controllers.forEach((controller) => controller.abort());
    };
  }, [base, online, retryRate, targets]);

  function getRateState(target: string) {
    const pair = `${base}:${target}`;
    const state = rateStates[pair];
    const cached =
      target === base ? null : (state?.cached ?? getCachedRate(base, target));
    return {
      cached,
      error:
        state?.error ??
        (!online && target !== base && !cached
          ? "No saved rate is available while offline. Reconnect to fetch a reference rate."
          : null),
      refreshing:
        online &&
        target !== base &&
        (!cached || !isCacheFresh(cached.savedAt)) &&
        !state,
      cacheAvailable: state?.cacheAvailable ?? true,
      key: pair,
    };
  }

  const numericAmount = parseAmount(amount);
  const targetSearchQuery = targetSearch.trim().toLowerCase();
  const filteredCurrencies = currencies.filter(({ code, name }) =>
    `${code} ${name}`.toLowerCase().includes(targetSearchQuery),
  );

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Convert currencies using reference rates. Rates update when online and saved rates remain available offline."
        path="convert/currency"
        title="Currency conversion"
      />
      <Panel className="space-y-6 p-6">
        <Field label="Amount">
          <TextInput
            inputMode="decimal"
            maxLength={40}
            onChange={(event) => setAmount(event.target.value)}
            type="text"
            value={amount}
          />
        </Field>
        {amount !== "" && numericAmount === null && (
          <p className="text-xs text-xinkit-error">
            Enter a non-negative decimal amount.
          </p>
        )}
        <div className="grid grid-cols-5 items-end gap-2">
          <div className="col-span-2">
            <Field label="From">
              <SelectInput
                disabled={currencies.length === 0}
                onChange={(event) => setBase(event.target.value)}
                value={currencies.length === 0 ? "" : base}
              >
                {currencies.map(({ code, name }) => (
                  <option key={code} value={code}>
                    {code} — {name}
                  </option>
                ))}
              </SelectInput>
            </Field>
          </div>
          <Button
            aria-label="Swap currencies"
            className="col-span-1 min-h-10 w-fit justify-self-center self-end"
            disabled={targets.length === 0}
            onClick={() => {
              const [firstTarget, ...otherTargets] = targets;
              if (!firstTarget) return;
              setBase(firstTarget);
              setTargets([...new Set([base, ...otherTargets])].slice(0, 4));
              setTargetMenuOpen(false);
            }}
            type="button"
            title="Swap currencies"
          >
            <ArrowLeftRight aria-hidden="true" className="size-4" />
          </Button>
          <section
            aria-label="Target currencies"
            className="col-span-2 min-w-0"
          >
            <div className="space-y-2">
              <span
                className="text-xs text-xinkit-muted"
                id="target-currencies-label"
              >
                To
              </span>
              <div className="relative" ref={targetMenuRef}>
                <button
                  aria-controls="target-currencies-menu"
                  aria-expanded={targetMenuOpen}
                  aria-haspopup="true"
                  className="flex min-h-10 w-full items-center justify-between gap-3 border border-xinkit-border bg-xinkit-raised px-3 text-left text-sm text-xinkit-text outline-none transition-colors focus:border-terminal-blue"
                  disabled={currencies.length === 0}
                  onClick={() => {
                    if (!targetMenuOpen) setTargetSearch("");
                    setTargetMenuOpen(!targetMenuOpen);
                  }}
                  type="button"
                >
                  <span className="truncate">
                    {targets.length > 0
                      ? targets.join(", ")
                      : "Select target currencies"}
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-xinkit-muted">
                    {targets.length}/4
                    <ChevronDown aria-hidden="true" className="size-4" />
                  </span>
                </button>
                {targetMenuOpen && (
                  <div
                    aria-labelledby="target-currencies-label"
                    className="absolute inset-x-0 top-full z-10 mt-1 max-h-64 overflow-y-auto border border-xinkit-border bg-xinkit-surface shadow-lg"
                    id="target-currencies-menu"
                    role="group"
                  >
                    <div className="sticky top-0 border-b border-xinkit-border bg-xinkit-surface p-2">
                      <TextInput
                        aria-label="Search target currencies"
                        onChange={(event) =>
                          setTargetSearch(event.target.value)
                        }
                        placeholder="Search currencies"
                        type="search"
                        value={targetSearch}
                      />
                    </div>
                    {filteredCurrencies.length > 0 ? (
                      filteredCurrencies.map(({ code, name }) => {
                        const checked = targets.includes(code);
                        return (
                          <label
                            className={`flex cursor-pointer items-center gap-3 px-3 py-2 text-xs ${
                              checked
                                ? "bg-xinkit-raised text-xinkit-text"
                                : "text-xinkit-muted hover:bg-xinkit-raised"
                            }`}
                            key={code}
                          >
                            <input
                              checked={checked}
                              className="accent-terminal-blue"
                              disabled={!checked && targets.length >= 4}
                              onChange={(event) =>
                                setTargets((current) =>
                                  event.target.checked
                                    ? [...current, code].slice(0, 4)
                                    : current.filter(
                                        (target) => target !== code,
                                      ),
                                )
                              }
                              type="checkbox"
                            />
                            <span>
                              {code} — {name}
                            </span>
                          </label>
                        );
                      })
                    ) : (
                      <p className="px-3 py-2 text-xs text-xinkit-muted">
                        No matching currencies.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {targets.length > 0 && (
          <section
            aria-label="Conversion results"
            className="space-y-4 border-t border-xinkit-border pt-5"
          >
            {targets.map((target) => {
              const rate = getRateState(target);
              const selectedRate =
                target === base ? 1 : (rate.cached?.value.rate ?? null);
              const converted =
                numericAmount !== null && selectedRate !== null
                  ? numericAmount.mul(selectedRate)
                  : null;
              const fractionDigits = getCurrencyFractionDigits(target);
              const formattedResult =
                converted
                  ?.toDecimalPlaces(fractionDigits, Decimal.ROUND_HALF_UP)
                  .toFixed(fractionDigits) ?? null;

              return (
                <div
                  className="space-y-2 border-l-2 border-xinkit-border pl-3"
                  key={target}
                >
                  {rate.refreshing && (
                    <p aria-live="polite" className="text-xs text-xinkit-muted">
                      Loading {base} to {target} reference rate…
                    </p>
                  )}
                  {(rate.error || (!online && rate.cached)) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-xinkit-warning">
                      <span>
                        {rate.error
                          ? rate.cached
                            ? `Showing saved rate. ${rate.error}`
                            : rate.error
                          : "Using saved rate while offline."}
                      </span>
                      {online && rate.error && (
                        <Button
                          onClick={() => {
                            setRateStates((current) => ({
                              ...current,
                              [rate.key]: undefined,
                            }));
                            setRetryRate((attempt) => attempt + 1);
                          }}
                          type="button"
                        >
                          Retry
                        </Button>
                      )}
                    </div>
                  )}
                  <output
                    aria-live="polite"
                    className="block break-all text-lg font-medium text-terminal-blue"
                  >
                    {formattedResult === null
                      ? "Waiting for a valid rate and amount"
                      : `${formattedResult} ${target}`}
                  </output>
                  {target === base ? (
                    <p className="text-xs text-xinkit-muted">
                      Same currency selected; no rate lookup needed.
                    </p>
                  ) : rate.cached ? (
                    <p className="text-xs text-xinkit-muted">
                      1 {base} ={" "}
                      {new Decimal(rate.cached.value.rate)
                        .toSignificantDigits(8)
                        .toString()}{" "}
                      {target} · reference rate dated {rate.cached.value.date}
                      {isCacheFresh(rate.cached.savedAt)
                        ? " · cached"
                        : " · saved rate may be stale"}
                      {!online && " · offline"}
                      {!rate.cacheAvailable && " · local caching unavailable"}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </section>
        )}
        {currenciesLoading && online && (
          <p aria-live="polite" className="text-xs text-xinkit-muted">
            Loading currencies…
          </p>
        )}
        {!online && currencies.length === 0 && (
          <p aria-live="polite" className="text-xs text-xinkit-warning">
            No saved currency list is available while offline. Reconnect to load
            currencies.
          </p>
        )}
        {currenciesError && (
          <div
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-3 border border-xinkit-warning/50 p-3 text-xs text-xinkit-warning"
          >
            <span>{currenciesError}</span>
            {online && (
              <Button
                onClick={() => {
                  setCurrenciesError(null);
                  setCurrenciesLoading(true);
                  setRetryCurrencies((attempt) => attempt + 1);
                }}
                type="button"
              >
                Retry
              </Button>
            )}
          </div>
        )}
        <p className="text-xs text-xinkit-muted">
          Rates are reference rates from Frankfurter, not live trading quotes.
        </p>
        {!currenciesCacheAvailable && currencies.length > 0 && (
          <p className="text-xs text-xinkit-warning">
            Currency list loaded, but could not be saved for offline use.
          </p>
        )}
      </Panel>
    </div>
  );
}
