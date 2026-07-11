import { useCallback, useEffect, useMemo, useState } from "react";
import type { ConexoConfig, ConexoGroup } from "@/types/conexo";
import { shuffleArray } from "@/games/shared/shuffleArray";

export function useConexoGame(config: ConexoConfig) {
  const allItemsOriginal = useMemo(
    () => config.groups.flatMap((g) => g.items),
    [config.groups]
  );

  // Mapa item -> grupo, para achar rapidamente a que grupo um item pertence.
  const itemToGroup = useMemo(() => {
    const map = new Map<string, ConexoGroup>();
    config.groups.forEach((group) => {
      group.items.forEach((item) => map.set(item, group));
    });
    return map;
  }, [config.groups]);

  const [remainingItems, setRemainingItems] = useState<string[]>(() =>
    shuffleArray(allItemsOriginal)
  );
  const [solvedGroups, setSolvedGroups] = useState<ConexoGroup[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [mistakesMade, setMistakesMade] = useState(0);
  const [shakeSignal, setShakeSignal] = useState(0);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const outcome: "playing" | "won" =
    solvedGroups.length === config.groups.length ? "won" : "playing";

  const isGameOver = outcome === "won";

  const toggleItem = useCallback(
    (item: string) => {
      if (isGameOver) return;
      setHintMessage(null);
      setSelectedItems((prev) => {
        if (prev.includes(item)) {
          return prev.filter((i) => i !== item);
        }
        if (prev.length >= 4) {
          return prev;
        }
        return [...prev, item];
      });
    },
    [isGameOver]
  );

  const submitGuess = useCallback(() => {
    if (isGameOver || selectedItems.length !== 4) return;

    const groupsOfSelected = selectedItems.map((item) => itemToGroup.get(item));
    const firstGroup = groupsOfSelected[0];
    const allSameGroup =
      firstGroup !== undefined && groupsOfSelected.every((g) => g?.id === firstGroup.id);

    if (allSameGroup && firstGroup) {
      setSolvedGroups((prev) => [...prev, firstGroup]);
      setRemainingItems((prev) => prev.filter((item) => !firstGroup.items.includes(item)));
      setSelectedItems([]);
      setHintMessage(null);
      return;
    }

    // Verifica "quase lá": 3 dos 4 selecionados pertencem ao mesmo grupo.
    const countByGroupId = new Map<string, number>();
    groupsOfSelected.forEach((g) => {
      if (!g) return;
      countByGroupId.set(g.id, (countByGroupId.get(g.id) ?? 0) + 1);
    });
    const closestCount = Math.max(0, ...countByGroupId.values());

    setMistakesMade((n) => n + 1);
    setShakeSignal((s) => s + 1);
    setHintMessage(closestCount === 3 ? "Quase lá — um deles não é desse grupo." : null);
  }, [isGameOver, selectedItems, itemToGroup]);

  // Envia automaticamente assim que a 4ª palavra é selecionada — a
  // jogadora não precisa clicar em nenhum botão de "enviar".
  useEffect(() => {
    if (selectedItems.length === 4 && !isGameOver) {
      submitGuess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedItems]);

  const shuffle = useCallback(() => {
    setRemainingItems((prev) => shuffleArray(prev));
  }, []);

  const resetGame = useCallback(() => {
    setRemainingItems(shuffleArray(allItemsOriginal));
    setSolvedGroups([]);
    setSelectedItems([]);
    setMistakesMade(0);
    setShakeSignal(0);
    setHintMessage(null);
  }, [allItemsOriginal]);

  return {
    remainingItems,
    solvedGroups,
    selectedItems,
    mistakesMade,
    shakeSignal,
    hintMessage,
    outcome,
    isGameOver,
    toggleItem,
    shuffle,
    resetGame,
  };
}
