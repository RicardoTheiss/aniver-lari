import { WordleBoard } from "@/components/shared/WordleBoard";
import type { BoardState } from "@/types/wordle";

interface WordleBoardsLayoutProps {
  boards: BoardState[];
  currentInput: string;
  maxAttempts: number;
  wordLength: number;
  shakeSignal: number;
  justRevealedRowIndex: number | null;
}

/**
 * Decide o arranjo visual dos tabuleiros de acordo com a quantidade:
 * - 1 board (Termo): tamanho normal, centralizado
 * - 2 boards (Dueto): lado a lado, tiles compactos
 * - 4 boards (Quarteto): grid 2x2, tiles compactos
 *
 * Todos os boards compartilham a mesma tentativa (currentInput) e o
 * mesmo sinal de shake/revelação, pois o teclado é único.
 */
export function WordleBoardsLayout({
  boards,
  currentInput,
  maxAttempts,
  wordLength,
  shakeSignal,
  justRevealedRowIndex,
}: WordleBoardsLayoutProps) {
  const compact = boards.length > 1;

  const containerClass =
    boards.length === 4
      ? "grid grid-cols-2 gap-4 md:gap-6"
      : "flex flex-row gap-4 md:gap-8 justify-center";

  return (
    <div className={containerClass}>
      {boards.map((board, index) => (
        <WordleBoard
          key={index}
          guesses={board.guesses}
          currentInput={currentInput}
          maxAttempts={maxAttempts}
          wordLength={wordLength}
          shakeSignal={shakeSignal}
          justRevealedRowIndex={justRevealedRowIndex}
          compact={compact}
          isBoardActive={board.outcome === "playing"}
        />
      ))}
    </div>
  );
}
