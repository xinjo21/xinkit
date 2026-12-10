import Decimal from "decimal.js";
import { DateTime } from "luxon";
import type convert from "convert-units";
import { getDayDifference } from "../date/date-calculator";
import {
  fetchExchangeRate,
  getCachedRate,
  isCacheFresh,
} from "../currency/currency-rates";
import {
  generatePassword,
  generateSeededPassword,
} from "../password/password-generator";
import { convertZonedTime } from "../time/time-conversion";
import { convertUnit } from "../units/unit-conversion";
import type { CommandResolution } from "./command-parser";

export type CommandPreview = {
  text: string;
  error: string | null;
  generatedPassword?: string;
};

function formatAmount(value: Decimal, currency: string) {
  const digits =
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 2;
  return `${value
    .toDecimalPlaces(digits, Decimal.ROUND_HALF_UP)
    .toFixed(digits)} ${currency}`;
}

export async function getCommandPreview(
  resolution: CommandResolution,
): Promise<CommandPreview> {
  const { operation, utility } = resolution;
  if (resolution.error) {
    return { text: resolution.error, error: resolution.error };
  }
  if (!operation) {
    return {
      text: `Open ${utility.name} · press Enter`,
      error: null,
    };
  }

  if (operation.type === "currency") {
    const { amount, base, quote } = operation;
    const cached = getCachedRate(base, quote);
    let rate = cached?.value.rate;
    let stale = cached ? !isCacheFresh(cached.savedAt) : false;
    let error: string | null = null;
    if (!cached || stale) {
      if (navigator.onLine) {
        try {
          rate = (await fetchExchangeRate(base, quote)).data.value.rate;
          stale = false;
        } catch (caught) {
          error =
            caught instanceof Error
              ? caught.message
              : "Unable to load the exchange rate.";
          stale = Boolean(cached);
        }
      } else {
        error = "Using a saved rate; it may be outdated.";
        stale = Boolean(cached);
      }
    }
    if (rate === undefined) {
      return {
        text: `No rate available for ${base} to ${quote}.`,
        error: error ?? "Connect to the internet to load a reference rate.",
      };
    }
    const converted = new Decimal(amount).mul(rate);
    return {
      text: `${formatAmount(converted, quote)}${stale ? " · saved rate may be stale" : ""}${error ? ` · ${error}` : ""}`,
      error,
    };
  }

  if (operation.type === "unit") {
    const result = convertUnit(
      operation.amount,
      operation.from as convert.Unit,
      operation.to as convert.Unit,
    );
    return {
      text: `${result.toLocaleString(undefined, { maximumSignificantDigits: 12 })} ${operation.to}`,
      error: null,
    };
  }

  if (operation.type === "time") {
    const result = convertZonedTime(
      operation.value,
      operation.sourceZone,
      operation.targetZone,
    );
    return {
      text: result
        ? result.toFormat("yyyy-LL-dd HH:mm ZZZZ")
        : "Unable to convert that local time.",
      error: result ? null : "Unable to convert that local time.",
    };
  }

  if (operation.type === "date") {
    const difference = getDayDifference(operation.start, operation.end);
    const start = DateTime.fromISO(operation.start).toFormat("LLL d, yyyy");
    const end = DateTime.fromISO(operation.end).toFormat("LLL d, yyyy");
    return {
      text:
        difference === null
          ? "Enter valid dates."
          : `${Math.abs(difference).toLocaleString()} day${Math.abs(difference) === 1 ? "" : "s"} · ${start} to ${end}`,
      error: difference === null ? "Enter valid dates." : null,
    };
  }

  try {
    const generatedPassword = operation.seed
      ? generateSeededPassword(
          operation.seed,
          operation.length,
          [],
          operation.options,
        )
      : generatePassword(operation.length, operation.options);
    return {
      text: generatedPassword,
      error: null,
      generatedPassword,
    };
  } catch (caught) {
    return {
      text:
        caught instanceof Error
          ? caught.message
          : "Unable to generate password.",
      error:
        caught instanceof Error
          ? caught.message
          : "Unable to generate password.",
    };
  }
}
