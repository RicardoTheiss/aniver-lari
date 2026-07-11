import { useCallback, useMemo, useState } from "react";
import type { ContextoGuessResult, ContextoRankingFile } from "@/types/contexto";
import { normalizeForCompare } from "@/games/shared/normalize";
import { lookupWord } from "@/games/shared/contextoRankingLookup";

/**
 * Hook do Contexto — versão simplificada, 100% baseada em dados
 * estáticos (sem nenhum modelo rodando no navegador). Uma palavra fora
 * do vocabulário pré-computado (e sem override pessoal) é rejeitada
 * com uma mensagem, sem consumir tentativa — igual ao jogo original.
 */
export function useContextoGame(rankingFile: ContextoRankingFile) {
  const [guesses, setGuesses] = useState<ContextoGuessResult[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [shakeSignal, setShakeSignal] = useState(0);
  const [notFoundMessage, setNotFoundMessage] = useState<string | null>(null);

  const secretKey = useMemo(
    () => normalizeForCompare(rankingFile.secretWord),
    [rankingFile.secretWord]
  );

  const outcome: "playing" | "won" = useMemo(() => {
    const won = guesses.some((g) => normalizeForCompare(g.word) === secretKey);
    return won ? "won" : "playing";
  }, [guesses, secretKey]);

  const isGameOver = outcome === "won";

  const alreadyGuessedKeys = useMemo(
    () => new Set(guesses.map((g) => normalizeForCompare(g.word))),
    [guesses]
  );

  const submitGuess = useCallback(() => {
    if (isGameOver) return;

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setShakeSignal((s) => s + 1);
      return;
    }

    const key = normalizeForCompare(trimmed);
    if (alreadyGuessedKeys.has(key)) {
      setShakeSignal((s) => s + 1);
      setInputValue("");
      return;
    }

    const result = lookupWord(trimmed, rankingFile);

    if (!result.found) {
      setNotFoundMessage(`"${trimmed}" não está no nosso vocabulário — tenta outra.`);
      setShakeSignal((s) => s + 1);
      setInputValue("");
      return;
    }

    setNotFoundMessage(null);
    setGuesses((prev) => [...prev, result]);
    setInputValue("");
  }, [inputValue, isGameOver, alreadyGuessedKeys, rankingFile]);

  const resetGame = useCallback(() => {
    setGuesses([]);
    setInputValue("");
    setShakeSignal(0);
    setNotFoundMessage(null);
  }, []);

  const sortedGuesses = useMemo(
    () => [...guesses].sort((a, b) => a.rank - b.rank),
    [guesses]
  );

  return {
    guesses: sortedGuesses,
    guessCount: guesses.length,
    inputValue,
    setInputValue,
    submitGuess,
    resetGame,
    outcome,
    isGameOver,
    notFoundMessage,
    shakeSignal,
  };
}
