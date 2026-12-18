import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

interface PasswordOutputProps {
  password: string;
  onRegenerate: () => void;
}

export function PasswordOutput({ password, onRegenerate }: PasswordOutputProps) {
  const [copied, setCopied] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function triggerClickAnim(el: HTMLButtonElement): void {
    el.classList.remove("is-clicking");
    void el.offsetWidth;
    el.classList.add("is-clicking");
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      el.classList.remove("is-clicking");
    }, 320);
  }

  async function handleCopy(event: MouseEvent<HTMLButtonElement>): Promise<void> {
    if (!password) return;
    triggerClickAnim(event.currentTarget);
    await navigator.clipboard.writeText(password);
    setCopied(true);
  }

  function handleGenerate(event: MouseEvent<HTMLButtonElement>): void {
    triggerClickAnim(event.currentTarget);
    onRegenerate();
  }

  return (
    <div>
      <div className="card-label">Credencial gerada</div>
      <div className="output-box">
        <input
          type="text"
          readOnly
          value={password}
          placeholder="Ative pelo menos 1 conjunto"
          aria-label="Senha gerada"
          className="output-input"
        />
        <button
          type="button"
          onClick={handleGenerate}
          className="btn btn-ghost"
          title="Gerar nova senha"
        >
          Gerar
        </button>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!password}
          className="btn btn-primary"
        >
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
    </div>
  );
}