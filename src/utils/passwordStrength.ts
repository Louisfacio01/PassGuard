import type { PasswordOptionsState, PasswordStrengthResult } from "../types/password";

export function evaluateStrength(
  password: string,
  options: PasswordOptionsState
): PasswordStrengthResult {
  if (!password) {
    return { score: 0, label: "Sem senha", percent: 0 };
  }

  const varietyCount = Object.values(options).filter(Boolean).length;
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (varietyCount >= 2) score += 1;
  if (varietyCount >= 4) score += 1;

  if (score <= 1) return { score, label: "Fraca", percent: 25 };
  if (score <= 2) return { score, label: "Média", percent: 50 };
  if (score <= 4) return { score, label: "Forte", percent: 75 };
  return { score, label: "Muito forte", percent: 100 };
}