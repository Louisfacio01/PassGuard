import type { ChangeEvent } from "react";
import type { CharOptionKey, PasswordOptionsState } from "../types/password";

interface PasswordOptionsProps {
  length: number;
  onLengthChange: (nextLength: number) => void;
  options: PasswordOptionsState;
  onOptionToggle: (key: CharOptionKey) => void;
}

const OPTION_LABELS: ReadonlyArray<{ key: CharOptionKey; text: string }> = [
  { key: "uppercase", text: "Maiúsculas (A-Z)" },
  { key: "lowercase", text: "Minúsculas (a-z)" },
  { key: "numbers", text: "Números (0-9)" },
  { key: "symbols", text: "Símbolos (!@#$...)" },
];

export function PasswordOptions({
  length,
  onLengthChange,
  options,
  onOptionToggle,
}: PasswordOptionsProps) {
  function handleRangeChange(event: ChangeEvent<HTMLInputElement>): void {
    onLengthChange(Number(event.target.value));
  }

  return (
    <div>
      <div className="card-label">Parâmetros do gerador</div>
      <div className="options-list">
        <div className="length-box">
          <div className="length-top">
            <span>Comprimento</span>
            <span className="length-pill">{length} chars</span>
          </div>
          <input
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={handleRangeChange}
          />
        </div>

        {OPTION_LABELS.map(({ key, text }) => (
          <label key={key} className="toggle-row">
            <span>{text}</span>
            <input
              type="checkbox"
              checked={options[key]}
              onChange={() => onOptionToggle(key)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}