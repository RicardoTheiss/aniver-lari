import { Tile } from "@/components/shared/Tile";
import { chunkByWordLengths } from "@/games/shared/chunkByWordLengths";
import { PHRASE_REVEAL_STAGGER_S } from "@/games/shared/animationTiming";
import type { EvaluatedGuess } from "@/types/wordle";

interface ExpressoBoardProps {
  guesses: EvaluatedGuess[];
  currentLetters: string[];
  wordLengths: number[];
  shakeSignal: number;
  justRevealedRowIndex: number | null;
  isGameOver: boolean;
  /** Posição do cursor na frase atual — recebe destaque visual. */
  activeIndex?: number;
  /** Chamado com o índice (global, sem espaços) da letra clicada. */
  onTileClick?: (index: number) => void;
}

/**
 * Renderiza as tentativas do Expresso: cada linha é a frase INTEIRA,
 * com as letras agrupadas visualmente por palavra (espaço extra entre
 * grupos), quebrando em várias linhas visuais quando necessário.
 *
 * Como não há limite de tentativas, não existem linhas "futuras vazias"
 * pré-desenhadas — uma nova linha só aparece depois que a anterior é
 * enviada, crescendo o board conforme a jogadora tenta de novo.
 */
export function ExpressoBoard({
                                guesses,
                                currentLetters,
                                wordLengths,
                                shakeSignal,
                                justRevealedRowIndex,
                                isGameOver,
                                activeIndex,
                                onTileClick,
                              }: ExpressoBoardProps) {
  const totalLength = wordLengths.reduce((sum, len) => sum + len, 0);

  // Linhas já confirmadas + uma linha ativa extra para a tentativa
  // atual (a menos que o jogo já tenha sido vencido).
  const rowCount = guesses.length + (isGameOver ? 0 : 1);
  const rows = Array.from({ length: rowCount });

  return (
      <div className="flex flex-col gap-3 items-center">
        {rows.map((_, rowIndex) => {
          const guess = guesses[rowIndex];
          const isCurrentRow = !isGameOver && rowIndex === guesses.length;
          const isRevealing = rowIndex === justRevealedRowIndex && guess !== undefined;

          const flatLetters: string[] = guess
              ? guess.map((g) => g.letter)
              : Array.from({ length: totalLength }, (_, i) => currentLetters[i] ?? "");

          const flatStatuses = guess ? guess.map((g) => g.status) : undefined;

          const letterChunks = chunkByWordLengths(flatLetters, wordLengths);
          const statusChunks = flatStatuses ? chunkByWordLengths(flatStatuses, wordLengths) : null;

          let globalIndex = 0;

          return (
              <div
                  key={rowIndex}
                  className="flex flex-wrap gap-x-3 gap-y-1.5 justify-center max-w-2xl"
              >
                {letterChunks.map((chunk, wordIdx) => (
                    <div key={wordIdx} className="flex gap-1">
                      {chunk.map((letter, letterIdx) => {
                        const columnIndex = globalIndex++;
                        return (
                            <Tile
                                key={letterIdx}
                                letter={letter}
                                status={statusChunks ? statusChunks[wordIdx][letterIdx] : undefined}
                                columnIndex={columnIndex}
                                isRevealing={isRevealing}
                                isActive={isCurrentRow}
                                isCursor={isCurrentRow && columnIndex === activeIndex}
                                shakeSignal={isCurrentRow ? shakeSignal : 0}
                                compact
                                staggerOverrideS={PHRASE_REVEAL_STAGGER_S}
                                onClick={
                                  isCurrentRow && onTileClick
                                      ? () => onTileClick(columnIndex)
                                      : undefined
                                }
                            />
                        );
                      })}
                    </div>
                ))}
              </div>
          );
        })}
      </div>
  );
}