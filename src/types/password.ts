export type CharOptionKey = "uppercase" | "lowercase" | "numbers" | "symbols";

export type PasswordOptionsState = Record<CharOptionKey, boolean>;

export interface GeneratePasswordParams {
  length: number;
  options: PasswordOptionsState;
}

export type StrengthLabel = "Sem senha" | "Fraca" | "Média" | "Forte" | "Muito forte";

export interface PasswordStrengthResult {
  score: number;
  label: StrengthLabel;
  percent: number;
}