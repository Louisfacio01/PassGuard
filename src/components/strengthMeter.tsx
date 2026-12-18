import type { PasswordStrengthResult } from "../types/password";

interface StrengthMeterProps {
  strength: PasswordStrengthResult;
}

function getBarColor(percent: number): string {
  if (percent >= 75) return "#059669";
  if (percent >= 50) return "#0284c7";
  if (percent >= 25) return "#d97706";
  return "#dc2626";
}

export function StrengthMeter({ strength }: StrengthMeterProps) {
  const barColor = getBarColor(strength.percent);

  return (
    <div style={{ marginTop: "8px" }}>
      <div className="strength-row">
        <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>
          Nível de segurança
        </span>
        <strong style={{ color: barColor }}>{strength.label}</strong>
      </div>
      <div className="strength-track" aria-hidden="true">
        <div
          className="strength-fill"
          style={{
            width: `${strength.percent}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
}