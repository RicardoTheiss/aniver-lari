import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { StageId } from "@/types/flow";
import { useWordleGame } from "@/games/shared/useWordleGame";
import { useGameProgress } from "@/hooks/useGameProgress";
import { getNextStage } from "@/data/flow";
import type { WordleStageContent } from "@/data/wordleStages";
import { computeRevealDurationMs } from "@/games/shared/animationTiming";
import { WordleBoardsLayout } from "@/components/shared/WordleBoardsLayout";
import { Keyboard } from "@/components/shared/Keyboard";
import { GameOutcomeOverlay } from "@/components/shared/GameOutcomeOverlay";

interface WordleGamePageProps {
  stageId: StageId;
  content: WordleStageContent;
}

/**
 * Componente único que dá vida a Termo, Dueto e Quarteto — cada página
 * final desses jogos é só uma chamada a este componente com os dados
 * (content) trocados. Toda a lógica de layout, teclado e transição de
 * etapa mora aqui, uma única vez.
 */
export function WordleGamePage({ stageId, content }: WordleGamePageProps) {
  const navigate = useNavigate();
  const { completeStage } = useGameProgress();
  const game = useWordleGame(content.config);
  const next = getNextStage(stageId);

  // O overlay de vitória/derrota só deve aparecer DEPOIS que a animação
  // de revelação da última tentativa terminar — nunca no mesmo instante
  // em que o estado muda, senão o diálogo "atropela" o flip das letras.
  const [showOutcome, setShowOutcome] = useState(false);

  useEffect(() => {
    if (game.overallOutcome === "playing") {
      setShowOutcome(false);
      return;
    }

    const revealMs = computeRevealDurationMs(game.wordLength);
    const timer = setTimeout(() => setShowOutcome(true), revealMs);
    return () => clearTimeout(timer);
  }, [game.overallOutcome, game.wordLength]);

  function handleContinue() {
    completeStage(stageId);
    if (next) navigate(`/${next.path}`);
  }

  function handleRetry() {
    setShowOutcome(false);
    game.resetGame();
  }

  return (
      <div className="flex flex-col items-center gap-8 py-8 px-4 min-h-svh">
        <div className="text-center">
          <h1 className="font-display text-3xl text-ink">{content.title}</h1>
          <p className="text-ink-muted text-sm mt-1">{content.description}</p>
        </div>

        <WordleBoardsLayout
            boards={game.boards}
            currentLetters={game.currentLetters}
            maxAttempts={game.maxAttempts}
            wordLength={game.wordLength}
            shakeSignal={game.shakeSignal}
            justRevealedRowIndex={game.lastRevealedRowIndex}
            activeIndex={game.activeIndex}
            onTileClick={game.setActiveIndex}
        />

        <div className="flex-1" />

        <Keyboard
            keyboardState={game.keyboardState}
            onKeyPress={game.typeLetter}
            onEnter={game.submitGuess}
            onBackspace={game.deleteLetter}
            disabled={game.isGameOver}
        />

        {game.overallOutcome !== "playing" && (
            <GameOutcomeOverlay
                visible={showOutcome}
                outcome={game.overallOutcome}
                onRetry={handleRetry}
                onContinue={handleContinue}
                continueLabel={next ? `Continuar → ${next.label}` : "Continuar"}
            />
        )}
      </div>
  );
}