import { useCallback, useMemo, useState } from "react";
import type { ExpressoPhraseConfig } from "@/types/expresso";
import type { EvaluatedGuess } from "@/types/wordle";
import { tokenizePhrase } from "@/games/shared/tokenizePhrase";
import { evaluatePhraseGuess, isPhraseFullyCorrect } from "@/games/shared/evaluatePhraseGuess";
import { computeKeyboardState } from "@/games/shared/keyboardState";
import { normalizeForCompare } from "@/games/shared/normalize";

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "invalid-length" | "game-over" };

/**
 * Hook que orquestra uma rodada do Expresso: a frase inteira funciona
 * como um único "board" estilo Termo, onde cada tentativa precisa
 * preencher TODAS as letras da frase de uma vez.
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
  const [currentInput, setCurrentInput] = useState("");
  const [shakeSignal, setShakeSignal] = useState(0);
  const [lastRevealedRowIndex, setLastRevealedRowIndex] = useState<number | null>(null);

  const overallOutcome = useMemo<"playing" | "won">(() => {
    const lastGuess = guesses[guesses.length - 1];
    if (lastGuess && isPhraseFullyCorrect(lastGuess)) return "won";
    return "playing";
  }, [guesses]);

  const isGameOver = overallOutcome === "won";

  const keyboardState = useMemo(() => computeKeyboardState([guesses]), [guesses]);

  const typeLetter = useCallback(
    (letter: string) => {
      if (isGameOver) return;
      setCurrentInput((prev) =>
        prev.length < totalLength ? prev + letter.toUpperCase() : prev
      );
    },
    [isGameOver, totalLength]
  );

  const deleteLetter = useCallback(() => {
    if (isGameOver) return;
    setCurrentInput((prev) => prev.slice(0, -1));
  }, [isGameOver]);

  const submitGuess = useCallback((): SubmitResult => {
    if (isGameOver) return { ok: false, reason: "game-over" };

    if (normalizeForCompare(currentInput).length !== totalLength) {
      setShakeSignal((s) => s + 1);
      return { ok: false, reason: "invalid-length" };
    }

    const evaluated = evaluatePhraseGuess(currentInput, secretWords);
    setLastRevealedRowIndex(guesses.length);
    setGuesses((prev) => [...prev, evaluated]);
    setCurrentInput("");
    return { ok: true };
  }, [currentInput, totalLength, secretWords, isGameOver, guesses.length]);

  const resetGame = useCallback(() => {
    setGuesses([]);
    setCurrentInput("");
    setShakeSignal(0);
    setLastRevealedRowIndex(null);
  }, []);

  return {
    tokens,
    wordLengths,
    totalLength,
    guesses,
    currentInput,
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
