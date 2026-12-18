import type { CharOptionKey, GeneratePasswordParams } from "../types/password";

const CHAR_SETS: Record<CharOptionKey, string> = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};

function randomInt(max: number): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

export function generatePassword({ length = 16, options }: GeneratePasswordParams): string {
  const activeKeys = (Object.keys(CHAR_SETS) as CharOptionKey[]).filter(
    (key) => options[key]
  );

  if (activeKeys.length === 0) {
    return "";
  }

  const pool = activeKeys.map((key) => CHAR_SETS[key]).join("");
  const guaranteed = activeKeys.map((key) => {
    const set = CHAR_SETS[key];
    return set[randomInt(set.length)];
  });

  const remainingLength = Math.max(0, length - guaranteed.length);
  const rest = Array.from({ length: remainingLength }, () =>
    pool[randomInt(pool.length)]
  );

  const chars = [...guaranteed, ...rest];

  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}