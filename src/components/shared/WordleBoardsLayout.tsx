import { WordleBoard } from "@/components/shared/WordleBoard";
import type { BoardState } from "@/types/wordle";

interface WordleBoardsLayoutProps {
  boards: BoardState[];
  currentLetters: string[];
  maxAttempts: number;
  wordLength: number;
  shakeSignal: number;
  justRevealedRowIndex: number | null;
  activeIndex?: number;
  onTileClick?: (index: number) => void;
}

/**
 * Decide o arranjo visual dos tabuleiros de acordo com a quantidade:
 * - 1 board (Termo): tamanho normal, centralizado
 * - 2 boards (Dueto): lado a lado, tiles compactos
 * - 4 boards (Quarteto): grid 2x2, tiles compactos
 *
 * Todos os boards compartilham a mesma tentativa (currentLetters) e o
 * mesmo sinal de shake/revelação, pois o teclado é único.
 */
export function WordleBoardsLayout({
                                     boards,
                                     currentLetters,
                                     maxAttempts,
                                     wordLength,
                                     shakeSignal,
                                     justRevealedRowIndex,
                                     activeIndex,
                                     onTileClick,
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
                currentLetters={currentLetters}
                maxAttempts={maxAttempts}
                wordLength={wordLength}
                shakeSignal={shakeSignal}
                justRevealedRowIndex={justRevealedRowIndex}
                compact={compact}
                isBoardActive={board.outcome === "playing"}
                activeIndex={activeIndex}
                onTileClick={onTileClick}
            />
        ))}
      </div>
  );
}