import type { EvaluatedGuess, LetterStatus } from "@/types/wordle";
import { splitLetters } from "@/games/shared/normalize";

/**
 * Avalia uma tentativa contra a palavra secreta, retornando o status
 * de cada letra (correct / present / absent).
 *
 * Usa o algoritmo de duas passadas necessário para tratar letras
 * repetidas corretamente — exatamente como o Wordle/Termo original:
 *
 * Passada 1 (greens): marca como "correct" toda letra que está na
 * posição certa, e "consome" essa ocorrência da palavra secreta.
 *
 * Passada 2 (yellows): para as letras que sobraram, marca como
 * "present" apenas se ainda houver uma ocorrência não consumida
 * daquela letra na palavra secreta — senão marca como "absent".
 *
 * Exemplo: secreta = "LINCE" (um único "E", na posição 4),
 * tentativa = "EEIRA" (dois "E"s, nenhum na posição certa)
 * → primeiro "E" (posição 0): não está no lugar certo, mas ainda há
 *   um "E" não consumido na secreta → "present"
 * → segundo "E" (posição 3): também fora do lugar, mas o único "E"
 *   da secreta já foi consumido pela checagem anterior → "absent"
 */
export function evaluateGuess(guess: string, answer: string): EvaluatedGuess {
  const guessLetters = splitLetters(guess);
  const answerLetters = splitLetters(answer);
  const length = answerLetters.length;

  const statuses: LetterStatus[] = new Array(length).fill("absent");
  const answerConsumed: boolean[] = new Array(length).fill(false);

  // Passada 1: acertos exatos (verde)
  for (let i = 0; i < length; i++) {
    if (guessLetters[i] === answerLetters[i]) {
      statuses[i] = "correct";
      answerConsumed[i] = true;
    }
  }

  // Passada 2: letras certas, posição errada (amarelo)
  for (let i = 0; i < length; i++) {
    if (statuses[i] === "correct") continue;

    const matchIndex = answerLetters.findIndex(
      (letter, j) => !answerConsumed[j] && letter === guessLetters[i]
    );

    if (matchIndex !== -1) {
      statuses[i] = "present";
      answerConsumed[matchIndex] = true;
    }
  }

  // Para letras "correct", exibimos a grafia REAL da resposta (com
  // acento), já que o usuário digita sem precisar de acento — exatamente
  // como o Termo original funciona (digitar "CHALE" acerta "chalé", e a
  // palavra aparece acentuada corretamente ao ser revelada). Para
  // "present"/"absent" não há uma posição definitiva de correspondência,
  // então mantemos a letra tal como foi digitada.
  const typedLetters = guess.trim().split("");
  const rawAnswerLetters = answer.trim().split("");

  return statuses.map((status, i) => {
    if (status === "correct") {
      return {
        letter: (rawAnswerLetters[i] ?? guessLetters[i]).toUpperCase(),
        status,
      };
    }
    return {
      letter: (typedLetters[i] ?? guessLetters[i]).toUpperCase(),
      status,
    };
  });
}

export function isWinningGuess(evaluated: EvaluatedGuess): boolean {
  return evaluated.every((letter) => letter.status === "correct");
}
