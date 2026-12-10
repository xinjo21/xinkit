const characterSets = {
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
} as const;

export type PasswordOptions = Record<keyof typeof characterSets, boolean>;

export type SeedTransform = "reverse" | "shift" | "leet";

function randomIndex(max: number) {
  const range = 0x1_0000_0000;
  const limit = range - (range % max);
  const value = new Uint32Array(1);

  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);

  return value[0] % max;
}

function shiftLetters(value: string) {
  const shift = randomIndex(25) + 1;
  return Array.from(value, (character) => {
    const code = character.charCodeAt(0);
    const isLowercase = code >= 97 && code <= 122;
    const isUppercase = code >= 65 && code <= 90;
    if (!isLowercase && !isUppercase) return character;
    const start = isLowercase ? 97 : 65;
    return String.fromCharCode(((code - start + shift) % 26) + start);
  }).join("");
}

function applyLeetspeak(value: string) {
  const substitutions: Record<string, string[]> = {
    a: ["4", "@"],
    b: ["8"],
    e: ["3"],
    g: ["6", "9"],
    i: ["1", "!"],
    o: ["0"],
    s: ["5", "$"],
    t: ["7"],
  };

  return Array.from(value, (character) => {
    const replacements = substitutions[character.toLowerCase()];
    if (!replacements) return character;
    const choice = randomIndex(replacements.length + 1);
    return choice === 0 ? character : replacements[choice - 1];
  }).join("");
}

function toCamelCase(value: string) {
  const [firstWord = "", ...remainingWords] = value.trim().split(/\s+/);
  return [
    firstWord.toLowerCase(),
    ...remainingWords.map(
      (word) => word[0].toUpperCase() + word.slice(1).toLowerCase(),
    ),
  ].join("");
}

export function generateSeededPassword(
  seed: string,
  suffixLength: number,
  transforms: SeedTransform[],
  options: PasswordOptions,
) {
  const normalizedSeed = toCamelCase(seed);
  if (!normalizedSeed) throw new Error("Enter a seed word or phrase.");

  const transform = transforms.length
    ? transforms[randomIndex(transforms.length)]
    : null;
  const transformedSeed =
    transform === "reverse"
      ? Array.from(normalizedSeed).reverse().join("")
      : transform === "shift"
        ? shiftLetters(normalizedSeed)
        : transform === "leet"
          ? applyLeetspeak(normalizedSeed)
          : normalizedSeed;
  const characters = Array.from(generatePassword(suffixLength, options));
  characters.splice(randomIndex(characters.length + 1), 0, transformedSeed);
  return characters.join("");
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
