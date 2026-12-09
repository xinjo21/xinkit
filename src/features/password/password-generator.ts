const characterSets = {
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
} as const;

export type PasswordOptions = Record<keyof typeof characterSets, boolean>;

function randomIndex(max: number) {
  const range = 0x1_0000_0000;
  const limit = range - (range % max);
  const value = new Uint32Array(1);

  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);

  return value[0] % max;
}

export function generatePassword(length: number, options: PasswordOptions) {
  const enabledSets = Object.entries(options)
    .filter(([, enabled]) => enabled)
    .map(([name]) => characterSets[name as keyof typeof characterSets]);

  if (enabledSets.length === 0) {
    throw new Error("Select at least one character type.");
  }
  if (!Number.isInteger(length) || length < 8 || length > 128) {
    throw new Error(
      "Length must fit the selected character types (up to 128).",
    );
  }

  const pool = enabledSets.join("");
  const characters = enabledSets.map((set) => set[randomIndex(set.length)]);

  while (characters.length < length) {
    characters.push(pool[randomIndex(pool.length)]);
  }

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }

  return characters.join("");
}
