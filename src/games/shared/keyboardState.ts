import type { EvaluatedGuess, KeyboardLetterState, LetterStatus } from "@/types/wordle";

/**
 * Hierarquia de "qualidade" de um status, usada para nunca deixar
 * uma letra regredir visualmente no teclado. Se "A" já foi marcada
 * como correct em algum board, ela deve continuar verde no teclado
 * mesmo que apareça como absent em outro board (caso de Dueto/Quarteto,
 * onde a mesma letra pode ter status diferentes em cada palavra).
 */
const STATUS_RANK: Record<LetterStatus, number> = {
  absent: 0,
  presentElsewhere: 1,
  present: 2,
  correct: 3,
};

/**
 * Combina o histórico de tentativas de um ou mais tabuleiros em um
 * único mapa de "melhor status por letra", usado para colorir o
 * teclado virtual compartilhado.
 */
export function computeKeyboardState(
  guessesPerBoard: EvaluatedGuess[][]
): KeyboardLetterState {
  const state: KeyboardLetterState = {};

  for (const guesses of guessesPerBoard) {
    for (const guess of guesses) {
      for (const { letter, status } of guess) {
        const current = state[letter];
        if (!current || STATUS_RANK[status] > STATUS_RANK[current]) {
          state[letter] = status;
        }
      }
    }
  }

  return state;
}
