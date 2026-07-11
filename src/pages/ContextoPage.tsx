import { useNavigate } from "react-router-dom";
import { useGameProgress } from "@/hooks/useGameProgress";
import { getNextStage } from "@/data/flow";
import { ContextoGameView } from "@/games/contexto/ContextoGameView";
import rankingData from "@/data/contextoRanking.json";
import type { ContextoRankingFile } from "@/types/contexto";

const rankingFile = rankingData as ContextoRankingFile;

export function ContextoPage() {
  const navigate = useNavigate();
  const { completeStage } = useGameProgress();
  const next = getNextStage("contexto");

  function handleWin() {
    completeStage("contexto");
    if (next) navigate(`/${next.path}`);
  }

  return (
    <ContextoGameView
      rankingFile={rankingFile}
      continueLabel={next ? `Continuar → ${next.label}` : "Continuar"}
      onWin={handleWin}
    />
  );
}
