import { Tile } from "@/components/shared/Tile";
import type { EvaluatedGuess } from "@/types/wordle";

interface WordleBoardProps {
  guesses: EvaluatedGuess[];
  currentLetters: string[];
  maxAttempts: number;
  wordLength: number;
  shakeSignal: number;
  /** Índice da tentativa que acabou de ser confirmada (para animar só ela). */
  justRevealedRowIndex: number | null;
  /** Tiles menores para caber múltiplos boards simultâneos (Dueto/Quarteto). */
  compact?: boolean;
  /**
   * Se false, este board já foi resolvido e está "descansando" — não deve
   * exibir a tentativa sendo digitada, mesmo que outros boards ainda
   * estejam recebendo novas letras (caso de Dueto/Quarteto).
   */
  isBoardActive?: boolean;
  /** Posição do cursor na linha atual — recebe destaque visual. */
  activeIndex?: number;
  /** Chamado com o índice da coluna clicada, na linha atual. */
  onTileClick?: (index: number) => void;
}

export function WordleBoard({
                              guesses,
                              currentLetters,
                              maxAttempts,
                              wordLength,
                              shakeSignal,
                              justRevealedRowIndex,
                              compact = false,
                              isBoardActive = true,
                              activeIndex,
                              onTileClick,
                            }: WordleBoardProps) {
  const rows = Array.from({ length: maxAttempts });

  return (
      <div className={compact ? "flex flex-col gap-1" : "flex flex-col gap-1.5"}>
        {rows.map((_, rowIndex) => {
          const guess = guesses[rowIndex];
          const isCurrentRow = isBoardActive && rowIndex === guesses.length;
          // Só anima o flip se ESTE board realmente tem uma tentativa nesta
          // linha. Sem essa checagem, um board que já venceu (e por isso
          // parou de receber tentativas) ainda giraria tiles vazios sempre
          // que outro board recebesse uma nova tentativa na mesma linha.
          const isRevealing = rowIndex === justRevealedRowIndex && guess !== undefined;

          return (
              <div
                  key={rowIndex}
                  className={compact ? "flex gap-1 justify-center" : "flex gap-1.5 justify-center"}
              >
                {Array.from({ length: wordLength }).map((_, colIndex) => {
                  const letter = guess
                      ? guess[colIndex]?.letter ?? ""
                      : isCurrentRow
                          ? currentLetters[colIndex] ?? ""
                          : "";
                  const status = guess ? guess[colIndex]?.status : undefined;

                  return (
                      <Tile
                          key={colIndex}
                          letter={letter}
                          status={status}
                          columnIndex={colIndex}
                          isRevealing={isRevealing}
                          isActive={isCurrentRow}
                          isCursor={isCurrentRow && colIndex === activeIndex}
                          shakeSignal={isCurrentRow ? shakeSignal : 0}
                          compact={compact}
                          onClick={
                            isCurrentRow && onTileClick ? () => onTileClick(colIndex) : undefined
                          }
                      />
                  );
                })}
              </div>
          );
        })}
      </div>
  );
}