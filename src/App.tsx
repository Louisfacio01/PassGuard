import { useMemo, useState } from "react";
import { PasswordOptions } from "./components/passwordOptions";
import { PasswordOutput } from "./components/passwordOutput";
import { StrengthMeter } from "./components/strengthMeter";
import "./styles/dashboard.css";
import type { CharOptionKey, PasswordOptionsState } from "./types/password";
import { generatePassword } from "./utils/passwordGenerator";
import { evaluateStrength } from "./utils/passwordStrength";

const INITIAL_OPTIONS: PasswordOptionsState = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export default function App() {
  const [length, setLength] = useState<number>(16);
  const [options, setOptions] = useState<PasswordOptionsState>(INITIAL_OPTIONS);
  const [seed, setSeed] = useState<number>(0);

  const password = useMemo(() => {
    void seed;
    return generatePassword({ length, options });
  }, [length, options, seed]);

  const strength = useMemo(
    () => evaluateStrength(password, options),
    [password, options]
  );

  const activeCount = Object.values(options).filter(Boolean).length;

  function handleOptionToggle(key: CharOptionKey): void {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  return (
    <div className="dash-shell">
      <header className="dash-header">
        <div className="dash-brand">
          <div className="dash-logo" aria-hidden="true">
            PG
          </div>
          <div>
            <h1 className="dash-title">PassGuard Dashboard</h1>
            <p className="dash-subtitle">
              Geração local com entropia criptográfica do navegador
            </p>
          </div>
        </div>
        <span className="dash-badge">Local • Sem envio de dados</span>
      </header>

      <main className="dash-grid">
        <section className="dash-card">
          <PasswordOutput
            password={password}
            onRegenerate={() => setSeed((n) => n + 1)}
          />
          <StrengthMeter strength={strength} />
          <div className="stats-footer">
            <span>Conjuntos ativos: {activeCount}/4</span>
            <span>Tamanho: {password.length}</span>
          </div>
        </section>

        <section className="dash-card">
          <PasswordOptions
            length={length}
            onLengthChange={setLength}
            options={options}
            onOptionToggle={handleOptionToggle}
          />
        </section>
      </main>
    </div>
  );
}