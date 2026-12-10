import { getCachedCurrencies } from "../currency/currency-rates";
import { getTimeZones } from "../time/time-conversion";
import { getUnits, unitMeasures } from "../units/unit-conversion";

const commonCurrencies = [
  "AUD",
  "CAD",
  "EUR",
  "GBP",
  "JPY",
  "MAD",
  "MKD",
  "MYR",
  "PHP",
  "SGD",
  "USD",
];

const timeZoneAliases = ["ph", "cet", "utc"];
const passwordFlags = ["lc", "uc", "no", "sy"];

export function getCommandSuggestions(input: string) {
  const parts = input.split(/\s+/);
  const command = parts[0]?.toLowerCase();
  if (!command || parts.length < 2 || input.endsWith(" ")) return [];

  const args = parts.slice(1);
  const token = args.at(-1)?.toLowerCase() ?? "";
  let options: string[] = [];

  if (command === "curr" && args.length >= 2 && args.length <= 4) {
    if (args.length === 2 || args.length === 4) {
      const cachedCodes = getCachedCurrencies()?.value.map(({ code }) =>
        code.toUpperCase(),
      );
      options = [...new Set([...commonCurrencies, ...(cachedCodes ?? [])])];
    } else if (args.length === 3 && "to".startsWith(token)) {
      options = ["to"];
    }
  } else if (command === "unit") {
    const hasAmount = /^\d/.test(args[0] ?? "");
    const unitPosition = hasAmount
      ? args.length === 2 || args.length === 4
      : args.length === 1 || args.length === 3;
    const toPosition = hasAmount ? args.length === 3 : args.length === 2;
    if (unitPosition) {
      options = unitMeasures.flatMap(({ value }) =>
        getUnits(value).map(({ abbr }) => abbr),
      );
    } else if (toPosition && "to".startsWith(token)) {
      options = ["to"];
    }
  } else if (command === "time") {
    if (args.length === 2 || args.length === 4) {
      options = [...timeZoneAliases, ...getTimeZones()];
    } else if (args.length === 3 && "to".startsWith(token)) {
      options = ["to"];
    }
  } else if (command === "date") {
    if (args.length === 1 || args.length === 3) {
      options = ["now", "MMDDYYYY", "YYYY-MM-DD"];
    } else if (args.length === 2 && "to".startsWith(token)) {
      options = ["to"];
    }
  } else if (command === "pass") {
    options = [...passwordFlags, "8", "12", "16", "20", "24", "32", "from"];
  }

  return [...new Set(options)]
    .filter((option) => option.toLowerCase().startsWith(token))
    .slice(0, 24);
}
