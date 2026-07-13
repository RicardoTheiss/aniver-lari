import { useCallback, useMemo, useState } from "react";
import type { BoardState, WordleGameConfig } from "@/types/wordle";
import { evaluateGuess, isWinningGuess } from "@/games/shared/evaluateGuess";
import { computeKeyboardState } from "@/games/shared/keyboardState";
import { normalizeForCompare } from "@/games/shared/normalize";

export type SubmitResult =
    | { ok: true }
    | { ok: false; reason: "invalid-length" | "game-over" };

function emptyLetters(length: number): string[] {
  return new Array(length).fill("");
}

/**
 * Hook que orquestra o estado de um jogo estilo Wordle com N tabuleiros
 * simultâneos, todos avaliando a MESMA tentativa digitada. Isso cobre
 * Termo (N=1), Dueto (N=2) e Quarteto (N=4) com uma única implementação.
 *
 * A tentativa atual é representada como um ARRAY de letras (uma por
 * posição) mais um "cursor" (`activeIndex`) — não uma string que só
 * cresce no final. Isso permite clicar em qualquer quadradinho da
 * linha atual para preencher aquela posição especificamente, em vez
 * de ser forçada a digitar sempre da esquerda pra direita.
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
  const [currentLetters, setCurrentLetters] = useState<string[]>(() =>
      emptyLetters(wordLength)
  );
  const [activeIndex, setActiveIndexState] = useState(0);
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

  /** Move o cursor para uma posição específica — usado ao clicar num quadradinho. */
  const setActiveIndex = useCallback(
      (index: number) => {
        if (isGameOver) return;
        const clamped = Math.max(0, Math.min(wordLength - 1, index));
        setActiveIndexState(clamped);
      },
      [isGameOver, wordLength]
  );

  const typeLetter = useCallback(
      (letter: string) => {
        if (isGameOver) return;
        setCurrentLetters((prev) => {
          const next = [...prev];
          next[activeIndex] = letter.toUpperCase();
          return next;
        });
        // Avança o cursor para a próxima posição, sem ultrapassar o final.
        setActiveIndexState((i) => Math.min(wordLength - 1, i + 1));
      },
      [isGameOver, activeIndex, wordLength]
  );

  const deleteLetter = useCallback(() => {
    if (isGameOver) return;
    setCurrentLetters((prev) => {
      const next = [...prev];
      if (next[activeIndex]) {
        // A posição atual tem letra: só apaga ela, sem mover o cursor.
        next[activeIndex] = "";
      } else {
        // A posição atual já está vazia: apaga a anterior e move o
        // cursor para lá (comportamento padrão de backspace).
        const prevIndex = Math.max(0, activeIndex - 1);
        next[prevIndex] = "";
        setActiveIndexState(prevIndex);
      }
      return next;
    });
  }, [isGameOver, activeIndex]);

  const triggerShake = useCallback(() => {
    // Incrementa um contador em vez de um booleano para que o componente
    // consumidor consiga disparar a animação de tremor mesmo em tentativas
    // consecutivas idênticas (um booleano "true" repetido não dispara
    // um novo `useEffect`/`key` de animação).
    setShakeSignal((s) => s + 1);
  }, []);

  const submitGuess = useCallback((): SubmitResult => {
    if (isGameOver) return { ok: false, reason: "game-over" };

    const currentInput = currentLetters.join("");
    if (currentLetters.some((letter) => letter === "")) {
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
    setCurrentLetters(emptyLetters(wordLength));
    setActiveIndexState(0);
    return { ok: true };
  }, [currentLetters, wordLength, attemptsUsed, maxAttempts, isGameOver, triggerShake]);

  const resetGame = useCallback(() => {
    setBoards(answers.map((answer) => ({ answer, guesses: [], outcome: "playing" })));
    setCurrentLetters(emptyLetters(wordLength));
    setActiveIndexState(0);
    setAttemptsUsed(0);
    setShakeSignal(0);
    setLastRevealedRowIndex(null);
  }, [answers, wordLength]);

  const currentInput = currentLetters.join("");
  const currentInputNormalized = normalizeForCompare(currentInput);

  return {
    boards,
    currentLetters,
    currentInput,
    currentInputNormalized,
    activeIndex,
    setActiveIndex,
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