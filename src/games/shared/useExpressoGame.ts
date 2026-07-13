import { useCallback, useMemo, useState } from "react";
import type { ExpressoPhraseConfig } from "@/types/expresso";
import type { EvaluatedGuess } from "@/types/wordle";
import { tokenizePhrase } from "@/games/shared/tokenizePhrase";
import { evaluatePhraseGuess, isPhraseFullyCorrect } from "@/games/shared/evaluatePhraseGuess";
import { computeKeyboardState } from "@/games/shared/keyboardState";

export type SubmitResult =
    | { ok: true }
    | { ok: false; reason: "invalid-length" | "game-over" };

function emptyLetters(length: number): string[] {
  return new Array(length).fill("");
}

/**
 * Hook que orquestra uma rodada do Expresso: a frase inteira funciona
 * como um único "board" estilo Termo, onde cada tentativa precisa
 * preencher TODAS as letras da frase de uma vez.
 *
 * Assim como no Termo/Dueto/Quarteto, a tentativa atual é um ARRAY de
 * letras + um cursor (`activeIndex`) — permite clicar em qualquer
 * posição da frase para preenchê-la especificamente, em vez de ser
 * forçada a digitar sempre da esquerda pra direita.
 *
 * Diferente de Termo/Dueto/Quarteto, NÃO existe limite de tentativas —
 * uma frase inteira é muito mais difícil de adivinhar de uma vez, então
 * a jogadora pode tentar quantas vezes quiser até acertar.
 */
export function useExpressoGame(config: ExpressoPhraseConfig) {
  const tokens = useMemo(() => tokenizePhrase(config.phrase), [config.phrase]);
  const wordLengths = useMemo(() => tokens.map((t) => t.raw.length), [tokens]);
  const secretWords = useMemo(() => tokens.map((t) => t.raw), [tokens]);
  const totalLength = useMemo(
      () => wordLengths.reduce((sum, len) => sum + len, 0),
      [wordLengths]
  );

  const [guesses, setGuesses] = useState<EvaluatedGuess[]>([]);
  const [currentLetters, setCurrentLetters] = useState<string[]>(() =>
      emptyLetters(totalLength)
  );
  const [activeIndex, setActiveIndexState] = useState(0);
  const [shakeSignal, setShakeSignal] = useState(0);
  const [lastRevealedRowIndex, setLastRevealedRowIndex] = useState<number | null>(null);

  const overallOutcome = useMemo<"playing" | "won">(() => {
    const lastGuess = guesses[guesses.length - 1];
    if (lastGuess && isPhraseFullyCorrect(lastGuess)) return "won";
    return "playing";
  }, [guesses]);

  const isGameOver = overallOutcome === "won";

  const keyboardState = useMemo(() => computeKeyboardState([guesses]), [guesses]);

  const setActiveIndex = useCallback(
      (index: number) => {
        if (isGameOver) return;
        const clamped = Math.max(0, Math.min(totalLength - 1, index));
        setActiveIndexState(clamped);
      },
      [isGameOver, totalLength]
  );

  const typeLetter = useCallback(
      (letter: string) => {
        if (isGameOver) return;
        setCurrentLetters((prev) => {
          const next = [...prev];
          next[activeIndex] = letter.toUpperCase();
          return next;
        });
        setActiveIndexState((i) => Math.min(totalLength - 1, i + 1));
      },
      [isGameOver, activeIndex, totalLength]
  );

  const deleteLetter = useCallback(() => {
    if (isGameOver) return;
    setCurrentLetters((prev) => {
      const next = [...prev];
      if (next[activeIndex]) {
        next[activeIndex] = "";
      } else {
        const prevIndex = Math.max(0, activeIndex - 1);
        next[prevIndex] = "";
        setActiveIndexState(prevIndex);
      }
      return next;
    });
  }, [isGameOver, activeIndex]);

  const submitGuess = useCallback((): SubmitResult => {
    if (isGameOver) return { ok: false, reason: "game-over" };

    const currentInput = currentLetters.join("");
    if (currentLetters.some((letter) => letter === "")) {
      setShakeSignal((s) => s + 1);
      return { ok: false, reason: "invalid-length" };
    }

    const evaluated = evaluatePhraseGuess(currentInput, secretWords);
    setLastRevealedRowIndex(guesses.length);
    setGuesses((prev) => [...prev, evaluated]);
    setCurrentLetters(emptyLetters(totalLength));
    setActiveIndexState(0);
    return { ok: true };
  }, [currentLetters, totalLength, secretWords, isGameOver, guesses.length]);

  const resetGame = useCallback(() => {
    setGuesses([]);
    setCurrentLetters(emptyLetters(totalLength));
    setActiveIndexState(0);
    setShakeSignal(0);
    setLastRevealedRowIndex(null);
  }, [totalLength]);

  return {
    tokens,
    wordLengths,
    totalLength,
    guesses,
    currentLetters,
    activeIndex,
    setActiveIndex,
    attemptsUsed: guesses.length,
    overallOutcome,
    isGameOver,
    keyboardState,
    shakeSignal,
    lastRevealedRowIndex,
    typeLetter,
    deleteLetter,
    submitGuess,
    resetGame,
  };
}