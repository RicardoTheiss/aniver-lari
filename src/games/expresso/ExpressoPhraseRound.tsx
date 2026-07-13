import { useEffect, useState } from "react";
import type { ExpressoPhraseConfig } from "@/types/expresso";
import { useExpressoGame } from "@/games/shared/useExpressoGame";
import { computeRevealDurationMs, PHRASE_REVEAL_STAGGER_S } from "@/games/shared/animationTiming";
import { ExpressoBoard } from "@/components/shared/ExpressoBoard";
import { Keyboard } from "@/components/shared/Keyboard";
import { GameOutcomeOverlay } from "@/components/shared/GameOutcomeOverlay";

interface ExpressoPhraseRoundProps {
  config: ExpressoPhraseConfig;
  title: string;
  description: string;
  phraseNumber: number;
  totalPhrases: number;
  continueLabel: string;
  onSolved: () => void;
}

/**
 * Uma rodada completa do Expresso (uma frase). O componente pai
 * (ExpressoPage) monta uma instância nova disto a cada frase — trocar
 * de frase é só trocar a `key`, o que reseta todo o estado de graça.
 */
export function ExpressoPhraseRound({
                                      config,
                                      title,
                                      description,
                                      phraseNumber,
                                      totalPhrases,
                                      continueLabel,
                                      onSolved,
                                    }: ExpressoPhraseRoundProps) {
  const game = useExpressoGame(config);
  const [showOutcome, setShowOutcome] = useState(false);

  useEffect(() => {
    if (game.overallOutcome === "playing") {
      setShowOutcome(false);
      return;
    }

    // Espera a última linha terminar de virar (todas as letras da
    // frase) antes de mostrar o diálogo de resultado.
    const delayMs = computeRevealDurationMs(game.totalLength, PHRASE_REVEAL_STAGGER_S);
    const timer = setTimeout(() => setShowOutcome(true), delayMs);
    return () => clearTimeout(timer);
  }, [game.overallOutcome, game.totalLength]);

  function handleRetry() {
    setShowOutcome(false);
    game.resetGame();
  }

  return (
      <div className="flex flex-col items-center gap-6 py-8 px-4 min-h-svh">
        <div className="text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          frase {phraseNumber} de {totalPhrases}
        </span>
          <h1 className="font-display text-3xl text-ink mt-1">{title}</h1>
          <p className="text-ink-muted text-sm mt-1">{description}</p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-correct" /> posição certa
        </span>
          <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-present" /> mesma palavra
        </span>
          <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-wrong-word" /> outra palavra
        </span>
        </div>

        <div className="overflow-y-auto flex-1 flex items-center py-2">
          <ExpressoBoard
              guesses={game.guesses}
              currentLetters={game.currentLetters}
              wordLengths={game.wordLengths}
              shakeSignal={game.shakeSignal}
              justRevealedRowIndex={game.lastRevealedRowIndex}
              isGameOver={game.isGameOver}
              activeIndex={game.activeIndex}
              onTileClick={game.setActiveIndex}
          />
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          tentativas: {game.attemptsUsed}
        </p>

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
                onContinue={onSolved}
                continueLabel={continueLabel}
            />
        )}
      </div>
  );
}