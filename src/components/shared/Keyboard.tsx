import { useEffect } from "react";
import { Key } from "@/components/shared/Key";
import { KEYBOARD_ROWS } from "@/data/keyboardLayout";
import type { KeyboardLetterState } from "@/types/wordle";

interface KeyboardProps {
  keyboardState: KeyboardLetterState;
  onKeyPress: (value: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  disabled?: boolean;
}

/**
 * Teclado virtual reutilizável, usado por Termo, Dueto e Quarteto.
 * Também escuta o teclado físico do dispositivo, já que depender só
 * de toque na tela seria uma experiência pobre em desktop.
 */
export function Keyboard({
  keyboardState,
  onKeyPress,
  onEnter,
  onBackspace,
  disabled = false,
}: KeyboardProps) {
  useEffect(() => {
    if (disabled) return;

    function handlePhysicalKeydown(e: KeyboardEvent) {
      // Ignora combinações com modificadores (ex: Cmd+R, Ctrl+C)
      // para não capturar atalhos do navegador.
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Enter") {
        onEnter();
        return;
      }
      if (e.key === "Backspace") {
        onBackspace();
        return;
      }

      const letter = e.key.toUpperCase();
      const isSingleLetter = /^[A-ZÇ]$/.test(letter);
      if (isSingleLetter) {
        onKeyPress(letter);
      }
    }

    window.addEventListener("keydown", handlePhysicalKeydown);
    return () => window.removeEventListener("keydown", handlePhysicalKeydown);
  }, [disabled, onKeyPress, onEnter, onBackspace]);

  function handlePress(value: string) {
    if (disabled) return;
    if (value === "ENTER") return onEnter();
    if (value === "BACKSPACE") return onBackspace();
    onKeyPress(value);
  }

  return (
    <div className="flex flex-col gap-1.5 w-full max-w-lg mx-auto px-2 pb-4">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 justify-center">
          {row.map((key) => (
            <Key
              key={key}
              value={key}
              status={keyboardState[key]}
              onPress={handlePress}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
