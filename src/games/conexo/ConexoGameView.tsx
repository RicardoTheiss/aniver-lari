import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useConexoGame } from "@/games/shared/useConexoGame";
import { ConexoGrid } from "@/components/shared/ConexoGrid";
import { Button } from "@/components/ui/button";
import { GameOutcomeOverlay } from "@/components/shared/GameOutcomeOverlay";
import type { ConexoConfig } from "@/types/conexo";

interface ConexoGameViewProps {
  config: ConexoConfig;
  continueLabel: string;
  onWin: () => void;
}

export function ConexoGameView({ config, continueLabel, onWin }: ConexoGameViewProps) {
  const game = useConexoGame(config);
  const [showOutcome, setShowOutcome] = useState(false);

  useEffect(() => {
    if (game.outcome === "playing") {
      setShowOutcome(false);
      return;
    }
    // Pequeno atraso para deixar a animação do último grupo resolvido
    // terminar antes do diálogo aparecer.
    const timer = setTimeout(() => setShowOutcome(true), 500);
    return () => clearTimeout(timer);
  }, [game.outcome]);

  return (
    <div className="flex flex-col items-center gap-6 py-8 px-4 min-h-svh">
      <div className="text-center">
        <h1 className="font-display text-3xl text-ink">Conexo</h1>
        <p className="text-ink-muted text-sm mt-1">Encontre os quatro grupos de quatro.</p>
      </div>

      <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
        erros: {game.mistakesMade}
      </p>

      <div className="h-6">
        <AnimatePresence mode="wait">
          {game.hintMessage && (
            <motion.p
              key={game.hintMessage}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-accent text-sm font-medium"
            >
              {game.hintMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <ConexoGrid
        solvedGroups={game.solvedGroups}
        remainingItems={game.remainingItems}
        selectedItems={game.selectedItems}
        shakeSignal={game.shakeSignal}
        onToggle={game.toggleItem}
      />

      <Button variant="secondary" onClick={game.shuffle} disabled={game.isGameOver}>
        Embaralhar
      </Button>

      {game.outcome !== "playing" && (
        <GameOutcomeOverlay
          visible={showOutcome}
          outcome={game.outcome}
          onRetry={game.resetGame}
          onContinue={onWin}
          continueLabel={continueLabel}
        />
      )}
    </div>
  );
}
