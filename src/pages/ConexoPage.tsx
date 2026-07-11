import { useNavigate } from "react-router-dom";
import { useGameProgress } from "@/hooks/useGameProgress";
import { getNextStage } from "@/data/flow";
import { CONEXO_CONTENT } from "@/data/conexoStages";
import { ConexoGameView } from "@/games/conexo/ConexoGameView";

export function ConexoPage() {
  const navigate = useNavigate();
  const { completeStage } = useGameProgress();
  const next = getNextStage("conexo");

  function handleWin() {
    completeStage("conexo");
    if (next) navigate(`/${next.path}`);
  }

  return (
    <ConexoGameView
      config={CONEXO_CONTENT}
      continueLabel={next ? `Continuar → ${next.label}` : "Continuar"}
      onWin={handleWin}
    />
  );
}
