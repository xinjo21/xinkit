export function calculateMegapixels(width: number, height: number) {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return null;
  }

  const divisor = greatestCommonDivisor(width, height);
  return {
    megapixels: (width * height) / 1_000_000,
    ratio: `${width / divisor}:${height / divisor}`,
    printWidthInches: width / 300,
    printHeightInches: height / 300,
  };
}

function greatestCommonDivisor(first: number, second: number): number {
  return second === 0 ? first : greatestCommonDivisor(second, first % second);
}
