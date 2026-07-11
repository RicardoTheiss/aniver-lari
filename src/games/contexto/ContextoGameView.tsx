import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContextoGame } from "@/games/shared/useContextoGame";
import { ContextoGuessForm } from "@/components/shared/ContextoGuessForm";
import { ContextoGuessRow } from "@/components/shared/ContextoGuessRow";
import { GameOutcomeOverlay } from "@/components/shared/GameOutcomeOverlay";
import type { ContextoRankingFile } from "@/types/contexto";

interface ContextoGameViewProps {
  rankingFile: ContextoRankingFile;
  continueLabel: string;
  onWin: () => void;
}

export function ContextoGameView({ rankingFile, continueLabel, onWin }: ContextoGameViewProps) {
  const game = useContextoGame(rankingFile);
  const [showOutcome, setShowOutcome] = useState(false);

  useEffect(() => {
    if (game.outcome === "playing") {
      setShowOutcome(false);
      return;
    }
    const timer = setTimeout(() => setShowOutcome(true), 400);
    return () => clearTimeout(timer);
  }, [game.outcome]);

  if (rankingFile.isPlaceholder) {
    return <ContextoSetupNotice />;
  }

  const totalWords = Object.keys(rankingFile.ranking).length;

  return (
    <div className="flex flex-col items-center gap-6 py-8 px-4 min-h-svh">
      <div className="text-center">
        <h1 className="font-display text-3xl text-ink">Contexto</h1>
        <p className="text-ink-muted text-sm mt-1">
          Existe uma palavra secreta. Cada tentativa te aproxima dela.
        </p>
      </div>

      <ContextoGuessForm
        value={game.inputValue}
        onChange={game.setInputValue}
        onSubmit={game.submitGuess}
        shakeSignal={game.shakeSignal}
        disabled={game.isGameOver}
      />

      <div className="h-5">
        <AnimatePresence mode="wait">
          {game.notFoundMessage && (
            <motion.p
              key={game.notFoundMessage}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-ink-faint text-xs"
            >
              {game.notFoundMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
        tentativas: {game.guessCount}
      </p>

      <div className="w-full max-w-sm flex flex-col gap-1.5 overflow-y-auto flex-1">
        {game.guesses.map((guess) => (
          <ContextoGuessRow
            key={guess.word}
            guess={guess}
            totalWords={totalWords}
            isWinningGuess={guess.rank === 1}
          />
        ))}
      </div>

      {game.outcome !== "playing" && (
        <GameOutcomeOverlay
          visible={showOutcome}
          outcome={game.outcome}
          onRetry={game.resetGame}
          onContinue={onWin}
          continueLabel={continueLabel}
          winTitle={
            <>
              porque você é a minha{" "}
              <span className="text-accent">{rankingFile.secretWord}</span>
            </>
          }
        />
      )}
    </div>
  );
}

/**
 * Exibida quando o arquivo de ranking ainda é o placeholder que
 * acompanha o projeto — ou seja, o script de pré-processamento ainda
 * não foi executado localmente.
 */
function ContextoSetupNotice() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-svh px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-present">
        configuração pendente
      </span>
      <h1 className="font-display text-2xl text-ink max-w-md">
        O Contexto precisa de um passo extra antes de funcionar.
      </h1>
      <p className="text-ink-muted text-sm max-w-md">
        Rode este comando no terminal, na pasta do projeto, uma única vez:
      </p>
      <code className="bg-surface border border-border rounded-lg px-4 py-2 text-sm text-accent font-mono">
        npm run precompute:contexto
      </code>
      <p className="text-ink-faint text-xs max-w-sm mt-2">
        Isso baixa um modelo de linguagem (uma vez só) e gera o arquivo
        de ranking. Precisa de internet na primeira vez. Depois disso, o
        jogo em si não depende mais de internet nem de modelo nenhum.
      </p>
    </div>
  );
}
