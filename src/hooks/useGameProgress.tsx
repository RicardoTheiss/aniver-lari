import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { StageId, GameProgress } from "@/types/flow";
import { GAMES_ONLY, getStageIndex } from "@/data/flow";
import { progressStorage } from "@/services/progressStorage";

interface GameProgressContextValue {
  completedStages: StageId[];
  completedCount: number;
  totalGames: number;
  startedAt: string | null;
  completedAt: string | null;
  isStageUnlocked: (stageId: StageId) => boolean;
  completeStage: (stageId: StageId) => void;
  resetProgress: () => void;
  getStageIndex: typeof getStageIndex;
}

const GameProgressContext = createContext<GameProgressContextValue | null>(null);

/**
 * Provedor único do estado de progresso, montado uma vez na raiz do
 * app. Antes, cada componente que chamava um hook próprio de progresso
 * mantinha sua PRÓPRIA cópia do estado, sincronizada só via localStorage
 * no momento em que cada um montava — o que abria uma janela de corrida
 * entre "salvar o progresso" e "o próximo componente ler esse
 * progresso" (por exemplo, ao navegar para a etapa seguinte logo após
 * vencer um jogo). Centralizando o estado aqui, TODOS os componentes
 * compartilham exatamente a mesma instância em memória — não há mais
 * como duas partes do app discordarem sobre o progresso atual.
 */
export function GameProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<GameProgress>(() => progressStorage.load());
  const { completedStages, startedAt, completedAt } = progress;

  const persist = useCallback(
    (next: { completedStages: StageId[]; startedAt: string | null; completedAt: string | null }) => {
      progressStorage.save(next);
      setProgress(next);
    },
    []
  );

  /**
   * Uma etapa está desbloqueada se:
   * - já foi concluída antes (permite revisitar), ou
   * - é a intro (sempre acessível), ou
   * - a etapa imediatamente anterior no fluxo de jogos já foi concluída.
   */
  const isStageUnlocked = useCallback(
    (stageId: StageId): boolean => {
      if (stageId === "intro") return true;
      if (completedStages.includes(stageId)) return true;

      const gameIndex = GAMES_ONLY.findIndex((s) => s.id === stageId);

      // "final" desbloqueia quando todos os jogos estiverem completos.
      if (stageId === "final") {
        return GAMES_ONLY.every((game) => completedStages.includes(game.id));
      }

      // Não é um jogo reconhecido (ex: id inválido).
      if (gameIndex === -1) return false;

      // Primeiro jogo da lista: desbloqueado assim que a intro existe.
      if (gameIndex === 0) return true;

      const previousGame = GAMES_ONLY[gameIndex - 1];
      return completedStages.includes(previousGame.id);
    },
    [completedStages]
  );

  const completeStage = useCallback(
    (stageId: StageId) => {
      const now = new Date().toISOString();
      const alreadyCompleted = completedStages.includes(stageId);
      const nextCompleted = alreadyCompleted
        ? completedStages
        : [...completedStages, stageId];

      const isFirstEverCompletion = completedStages.length === 0 && !alreadyCompleted;
      const allGamesDone = GAMES_ONLY.every((game) => nextCompleted.includes(game.id));

      persist({
        completedStages: nextCompleted,
        startedAt: startedAt ?? (isFirstEverCompletion ? now : startedAt),
        completedAt: allGamesDone ? completedAt ?? now : completedAt,
      });
    },
    [completedStages, startedAt, completedAt, persist]
  );

  const resetProgress = useCallback(() => {
    progressStorage.reset();
    setProgress({ completedStages: [], startedAt: null, completedAt: null });
  }, []);

  const completedCount = GAMES_ONLY.filter((g) =>
    completedStages.includes(g.id)
  ).length;

  const value: GameProgressContextValue = {
    completedStages,
    completedCount,
    totalGames: GAMES_ONLY.length,
    startedAt,
    completedAt,
    isStageUnlocked,
    completeStage,
    resetProgress,
    getStageIndex,
  };

  return (
    <GameProgressContext.Provider value={value}>{children}</GameProgressContext.Provider>
  );
}

/**
 * Hook de acesso ao progresso compartilhado. Precisa estar dentro de
 * um <GameProgressProvider> (montado uma vez na raiz do app).
 */
export function useGameProgress(): GameProgressContextValue {
  const context = useContext(GameProgressContext);
  if (!context) {
    throw new Error("useGameProgress precisa ser usado dentro de <GameProgressProvider>");
  }
  return context;
}
