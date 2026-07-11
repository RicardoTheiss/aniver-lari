import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import type { StageId } from "@/types/flow";
import { useGameProgress } from "@/hooks/useGameProgress";
import { GAME_FLOW, getStageIndex } from "@/data/flow";

interface ProtectedStageProps {
  stageId: StageId;
  children: ReactNode;
}

/**
 * Envolve a página de uma etapa e garante que ela só é exibida se
 * desbloqueada. Caso contrário, redireciona para a etapa mais recente
 * que a pessoa realmente pode acessar — nunca para uma página de erro,
 * já que isso quebraria a experiência de um presente.
 */
export function ProtectedStage({ stageId, children }: ProtectedStageProps) {
  const { isStageUnlocked, completedStages } = useGameProgress();

  if (isStageUnlocked(stageId)) {
    return <>{children}</>;
  }

  const fallback = findFurthestUnlockedStage(completedStages);
  return <Navigate to={`/${fallback.path}`} replace />;
}

function findFurthestUnlockedStage(completedStages: StageId[]) {
  // Percorre o fluxo do fim para o início e retorna a primeira etapa
  // já concluída — ou a intro, se nada foi concluído ainda.
  for (let i = GAME_FLOW.length - 1; i >= 0; i--) {
    const stage = GAME_FLOW[i];
    if (completedStages.includes(stage.id)) {
      const next = GAME_FLOW[getStageIndex(stage.id) + 1];
      return next ?? stage;
    }
  }
  return GAME_FLOW[0];
}
