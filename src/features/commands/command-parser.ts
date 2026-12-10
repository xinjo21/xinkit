import { DateTime } from "luxon";
import type convert from "convert-units";
import { utilities, type Utility } from "../../config/utilities";
import { convertUnit, getUnits, unitMeasures } from "../units/unit-conversion";
import type { PasswordOptions } from "../password/password-generator";

export type CommandOperation =
  | { type: "currency"; amount: string; base: string; quote: string }
  | { type: "unit"; amount: number; from: string; to: string }
  | {
      type: "time";
      value: string;
      sourceZone: string;
      targetZone: string;
    }
  | { type: "date"; start: string; end: string }
  | {
      type: "password";
      length: number;
      options: PasswordOptions;
      seed?: string;
    };

export type CommandResolution = {
  utility: Utility;
  search: string;
  operation: CommandOperation | null;
  error: string | null;
};

export type CommandInputState =
  | { type: "empty" }
  | { type: "suggestions"; matches: Utility[] }
  | { type: "unknown"; query: string }
  | { type: "resolved"; resolution: CommandResolution };

function parseDate(value: string) {
  if (/^\d{8}$/.test(value)) {
    const date = DateTime.fromFormat(value, "MMddyyyy", { zone: "utc" });
    return date.isValid && date.toFormat("MMddyyyy") === value
      ? date.toISODate()
      : null;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const date = DateTime.fromISO(value, { zone: "utc" });
    return date.isValid && date.toISODate() === value ? value : null;
  }
  return null;
}

function resolveZones(source: string, target: string) {
  const aliases: Record<string, string> = {
    ph: "Asia/Manila",
    cet: "Europe/Paris",
  };
  const sourceZone = aliases[source.toLowerCase()] ?? source;
  const targetZone = aliases[target.toLowerCase()] ?? target;
  const isValidZone = (zone: string) => DateTime.now().setZone(zone).isValid;
  return isValidZone(sourceZone) && isValidZone(targetZone)
    ? { sourceZone, targetZone }
    : null;
}

function makeSearch(parameters: Record<string, string>) {
  const search = new URLSearchParams(parameters).toString();
  return search ? `?${search}` : "";
}

function parseArguments(utility: Utility, args: string[]): CommandResolution {
  const command = utility.command;
  const fail = (message: string): CommandResolution => ({
    utility,
    search: "",
    operation: null,
    error: message,
  });
  if (args.length === 0) {
    return { utility, search: "", operation: null, error: null };
  }

  if (command === "curr") {
    const match =
      /^(\d+(?:\.\d+)?|\.\d+)\s+([a-z]{3})\s+to\s+([a-z]{3})$/i.exec(
        args.join(" "),
      );
    if (!match) {
      return fail("Usage: curr 200 USD to PHP");
    }
    const [, amount, base, quote] = match;
    return {
      utility,
      search: makeSearch({
        amount,
        from: base.toUpperCase(),
        to: quote.toUpperCase(),
      }),
      operation: {
        type: "currency",
        amount,
        base: base.toUpperCase(),
        quote: quote.toUpperCase(),
      },
      error: null,
    };
  }

  if (command === "unit") {
    const match =
      /^(?:(\d+(?:\.\d+)?|\.\d+)\s+)?([a-z0-9]+)\s+to\s+([a-z0-9]+)$/i.exec(
        args.join(" "),
      );
    if (!match) return fail("Usage: unit [amount] m to ft");
    const [, amountValue, from, to] = match;
    const amount = Number(amountValue ?? "1");
    if (!Number.isFinite(amount)) return fail("Enter a finite amount.");
    const measure = unitMeasures.find(({ value }) => {
      const units = getUnits(value);
      return (
        units.some((unit) => unit.abbr === from) &&
        units.some((unit) => unit.abbr === to)
      );
    });
    if (!measure) return fail(`Cannot convert ${from} to ${to}.`);
    try {
      convertUnit(amount, from as convert.Unit, to as convert.Unit);
    } catch {
      return fail(`Cannot convert ${from} to ${to}.`);
    }
    return {
      utility,
      search: makeSearch({ value: String(amount), from, to }),
      operation: { type: "unit", amount, from, to },
      error: null,
    };
  }

  if (command === "time") {
    const match =
      /^(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s+(\S+)\s+to\s+(\S+)$/i.exec(
        args.join(" "),
      );
    if (!match) return fail("Usage: time 1pm ph to cet");
    const [, timeInput, source, target] = match;
    const zones = resolveZones(source, target);
    if (!zones) return fail("Use PH, CET, or valid IANA time-zone names.");
    const time = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i.exec(timeInput);
    if (!time) return fail("Use a time such as 1pm or 13:00.");
    const [, hourInput, minuteInput = "0", meridiem] = time;
    let hour = Number(hourInput);
    const minute = Number(minuteInput);
    if (meridiem) {
      if (hour < 1 || hour > 12)
        return fail("The hour must be between 1 and 12.");
      hour = (hour % 12) + (meridiem.toLowerCase() === "pm" ? 12 : 0);
    } else if (hour > 23) {
      return fail("The hour must be between 0 and 23.");
    }
    if (minute > 59) return fail("Minutes must be between 00 and 59.");

    const sourceDate = DateTime.now().setZone(zones.sourceZone);
    const value = sourceDate
      .set({ hour, minute, second: 0, millisecond: 0 })
      .toFormat("yyyy-MM-dd'T'HH:mm");
    const converted = DateTime.fromISO(value, {
      zone: zones.sourceZone,
    }).setZone(zones.targetZone);
    return {
      utility,
      search: makeSearch({
        value,
        from: zones.sourceZone,
        to: zones.targetZone,
      }),
      operation: {
        type: "time",
        value,
        sourceZone: zones.sourceZone,
        targetZone: zones.targetZone,
      },
      error: converted.isValid ? null : "Unable to convert that local time.",
    };
  }

  if (command === "date") {
    const match = /^(\S+)\s+to\s+(\S+)$/i.exec(args.join(" "));
    if (!match) return fail("Usage: date 09212000 to now");
    const [, startInput, endInput] = match;
    const start = parseDate(startInput);
    const end =
      endInput.toLowerCase() === "now"
        ? (DateTime.now().toISODate() ?? "")
        : parseDate(endInput);
    if (!start || !end) {
      return fail("Use MMDDYYYY or YYYY-MM-DD dates, and use now for today.");
    }
    return {
      utility,
      search: makeSearch({ mode: "difference", start, end }),
      operation: { type: "date", start, end },
      error: null,
    };
  }

  if (command === "pass") {
    const options: PasswordOptions = {
      lowercase: false,
      uppercase: false,
      numbers: false,
      symbols: false,
    };
    let length: number | null = null;
    const seedSeparator = args.findIndex(
      (token) => token.toLowerCase() === "from",
    );
    const optionTokens =
      seedSeparator === -1 ? args : args.slice(0, seedSeparator);
    const seed =
      seedSeparator === -1
        ? undefined
        : args
            .slice(seedSeparator + 1)
            .join(" ")
            .trim();
    if (seedSeparator !== -1 && !seed) {
      return fail("Add a seed phrase after from.");
    }
    const optionKeys: Record<string, keyof PasswordOptions> = {
      lc: "lowercase",
      uc: "uppercase",
      no: "numbers",
      sy: "symbols",
    };
    for (const token of optionTokens) {
      const option = optionKeys[token.toLowerCase()];
      if (option) {
        options[option] = true;
      } else if (/^\d+$/.test(token) && length === null) {
        length = Number(token);
      } else {
        return fail("Usage: pass 20 lc uc no sy [from seed phrase]");
      }
    }
    if (length === null || length < 8 || length > 128) {
      return fail("Choose a password length from 8 to 128.");
    }
    if (!Object.values(options).some(Boolean)) {
      return fail("Choose at least one group: lc, uc, no, or sy.");
    }
    const parameters: Record<string, string> = { length: String(length) };
    for (const [key, enabled] of Object.entries(options)) {
      parameters[key] = String(enabled);
    }
    return {
      utility,
      search: makeSearch(parameters),
      operation: {
        type: "password",
        length,
        options,
        ...(seed ? { seed } : {}),
      },
      error: null,
    };
  }

  return fail(`${command} does not take arguments.`);
}

export function resolveCommandInput(input: string): CommandInputState {
  const trimmed = input.trim();
  if (!trimmed) return { type: "empty" };
  const [alias, ...args] = trimmed.split(/\s+/);
  const exact = utilities.find(
    (utility) => utility.command.toLowerCase() === alias.toLowerCase(),
  );
  if (exact) {
    return { type: "resolved", resolution: parseArguments(exact, args) };
  }

  const matches = utilities.filter((utility) =>
    utility.command.toLowerCase().startsWith(alias.toLowerCase()),
  );
  return matches.length > 0
    ? { type: "suggestions", matches }
    : { type: "unknown", query: alias };
}
