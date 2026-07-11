import type { EvaluatedGuess, LetterStatus } from "@/types/wordle";
import { normalizeForCompare } from "@/games/shared/normalize";

/**
 * Avalia uma tentativa de FRASE INTEIRA contra as palavras secretas,
 * usando três passadas (em vez das duas do Termo comum), já que aqui
 * existe um nível extra de informação: a que PALAVRA cada letra
 * pertence.
 *
 * Passada 1 (verde/correct): letra na posição exata.
 * Passada 2 (laranja/present): letra existe na MESMA palavra-alvo
 *   daquela posição, só que em outro lugar dela.
 * Passada 3 (roxo/presentElsewhere): letra existe em ALGUMA OUTRA
 *   palavra da frase (não na palavra que ocupa esta posição).
 * Caso contrário: cinza/absent.
 *
 * `guessFlat` deve ter o mesmo número de letras que a soma de todas as
 * palavras secretas (sem espaços — os espaços são só uma questão de
 * exibição, calculados a partir do comprimento de cada palavra).
 */
export function evaluatePhraseGuess(guessFlat: string, secretWords: string[]): EvaluatedGuess {
  const secretNormalizedWords = secretWords.map((w) => normalizeForCompare(w).split(""));
  const secretRawWords = secretWords.map((w) => w.trim().split(""));

  const wordIndexOf: number[] = [];
  const secretFlat: string[] = [];
  const rawFlat: string[] = [];

  secretNormalizedWords.forEach((letters, wordIdx) => {
    letters.forEach((letter, pos) => {
      wordIndexOf.push(wordIdx);
      secretFlat.push(letter);
      rawFlat.push(secretRawWords[wordIdx][pos] ?? letter);
    });
  });

  const guessLetters = normalizeForCompare(guessFlat).split("");
  const typedFlat = guessFlat.trim().split("");
  const length = secretFlat.length;

  const statuses: LetterStatus[] = new Array(length).fill("absent");
  const consumed: boolean[] = new Array(length).fill(false);

  // Passada 1: posição exata (verde)
  for (let i = 0; i < length; i++) {
    if (guessLetters[i] === secretFlat[i]) {
      statuses[i] = "correct";
      consumed[i] = true;
    }
  }

  // Passada 2: presente na MESMA palavra, posição errada (laranja)
  for (let i = 0; i < length; i++) {
    if (statuses[i] === "correct") continue;
    const wordIdx = wordIndexOf[i];
    const matchIndex = secretFlat.findIndex(
      (letter, j) => !consumed[j] && wordIndexOf[j] === wordIdx && letter === guessLetters[i]
    );
    if (matchIndex !== -1) {
      statuses[i] = "present";
      consumed[matchIndex] = true;
    }
  }

  // Passada 3: presente em OUTRA palavra da frase (roxo)
  for (let i = 0; i < length; i++) {
    if (statuses[i] !== "absent") continue;
    const wordIdx = wordIndexOf[i];
    const matchIndex = secretFlat.findIndex(
      (letter, j) => !consumed[j] && wordIndexOf[j] !== wordIdx && letter === guessLetters[i]
    );
    if (matchIndex !== -1) {
      statuses[i] = "presentElsewhere";
      consumed[matchIndex] = true;
    }
  }

  // Para letras "correct", mostramos a grafia real da secreta (com
  // acento); para as demais, o que foi digitado — mesma lógica usada
  // no Termo.
  return statuses.map((status, i) => ({
    letter: (status === "correct" ? rawFlat[i] : typedFlat[i] ?? guessLetters[i]).toUpperCase(),
    status,
  }));
}

export function isPhraseFullyCorrect(evaluated: EvaluatedGuess): boolean {
  return evaluated.every((letter) => letter.status === "correct");
}
