import { useCallback, useMemo, useState } from "react";
import type { BoardState, WordleGameConfig } from "@/types/wordle";
import { evaluateGuess, isWinningGuess } from "@/games/shared/evaluateGuess";
import { computeKeyboardState } from "@/games/shared/keyboardState";
import { isValidGuessLength } from "@/games/shared/wordValidation";
import { normalizeForCompare } from "@/games/shared/normalize";

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "invalid-length" | "game-over" };

/**
 * Hook que orquestra o estado de um jogo estilo Wordle com N tabuleiros
 * simultâneos, todos avaliando a MESMA tentativa digitada. Isso cobre
 * Termo (N=1), Dueto (N=2) e Quarteto (N=4) com uma única implementação.
 *
 * O jogo termina (overallOutcome !== "playing") quando:
 * - todos os boards foram vencidos ("won"), ou
 * - o número máximo de tentativas foi atingido sem vencer todos ("lost")
 */
export function useWordleGame(config: WordleGameConfig) {
  const { answers, maxAttempts, wordLength } = config;

  const [boards, setBoards] = useState<BoardState[]>(() =>
    answers.map((answer) => ({ answer, guesses: [], outcome: "playing" }))
  );
  const [currentInput, setCurrentInput] = useState("");
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [shakeSignal, setShakeSignal] = useState(0);
  const [lastRevealedRowIndex, setLastRevealedRowIndex] = useState<number | null>(null);

  const overallOutcome = useMemo<"playing" | "won" | "lost">(() => {
    const allWon = boards.every((b) => b.outcome === "won");
    if (allWon) return "won";
    if (attemptsUsed >= maxAttempts) return "lost";
    return "playing";
  }, [boards, attemptsUsed, maxAttempts]);

  const isGameOver = overallOutcome !== "playing";

  const keyboardState = useMemo(
    () => computeKeyboardState(boards.map((b) => b.guesses)),
    [boards]
  );

  const typeLetter = useCallback(
    (letter: string) => {
      if (isGameOver) return;
      setCurrentInput((prev) =>
        prev.length < wordLength ? prev + letter.toUpperCase() : prev
      );
    },
    [isGameOver, wordLength]
  );

  const deleteLetter = useCallback(() => {
    if (isGameOver) return;
    setCurrentInput((prev) => prev.slice(0, -1));
  }, [isGameOver]);

  const triggerShake = useCallback(() => {
    // Incrementa um contador em vez de um booleano para que o componente
    // consumidor consiga disparar a animação de tremor mesmo em tentativas
    // consecutivas idênticas (um booleano "true" repetido não dispara
    // um novo `useEffect`/`key` de animação).
    setShakeSignal((s) => s + 1);
  }, []);

  const submitGuess = useCallback((): SubmitResult => {
    if (isGameOver) return { ok: false, reason: "game-over" };

    if (!isValidGuessLength(currentInput, wordLength)) {
      triggerShake();
      return { ok: false, reason: "invalid-length" };
    }

    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        // Tabuleiros já vencidos não recebem novas tentativas —
        // eles "descansam" enquanto os outros continuam (Dueto/Quarteto).
        if (board.outcome === "won") return board;

        const evaluated = evaluateGuess(currentInput, board.answer);
        const won = isWinningGuess(evaluated);
        const nextGuesses = [...board.guesses, evaluated];
        const willExhaustAttempts = attemptsUsed + 1 >= maxAttempts;

        return {
          ...board,
          guesses: nextGuesses,
          outcome: won ? "won" : willExhaustAttempts ? "lost" : "playing",
        };
      })
    );

    setAttemptsUsed((n) => n + 1);
    setLastRevealedRowIndex(attemptsUsed);
    setCurrentInput("");
    return { ok: true };
  }, [currentInput, wordLength, attemptsUsed, maxAttempts, isGameOver, triggerShake]);

  const resetGame = useCallback(() => {
    setBoards(answers.map((answer) => ({ answer, guesses: [], outcome: "playing" })));
    setCurrentInput("");
    setAttemptsUsed(0);
    setShakeSignal(0);
    setLastRevealedRowIndex(null);
  }, [answers]);

  const currentInputNormalized = normalizeForCompare(currentInput);

  return {
    boards,
    currentInput,
    currentInputNormalized,
    attemptsUsed,
    attemptsRemaining: maxAttempts - attemptsUsed,
    maxAttempts,
    wordLength,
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
