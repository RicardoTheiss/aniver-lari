import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ContextoGuessResult } from "@/types/contexto";

interface ContextoGuessRowProps {
  guess: ContextoGuessResult;
  /** Tamanho total do vocabulário — usado para calcular o percentil de proximidade. */
  totalWords: number;
  isWinningGuess: boolean;
}

function getProximityClass(rank: number, totalWords: number): string {
  if (rank === 1) return "bg-correct text-base";
  const percentile = rank / Math.max(totalWords, 1);
  if (percentile <= 0.05) return "bg-correct-soft text-correct";
  if (percentile <= 0.25) return "bg-present-soft text-present";
  return "bg-surface-hover text-ink-muted";
}

export function ContextoGuessRow({ guess, totalWords, isWinningGuess }: ContextoGuessRowProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-sm",
        getProximityClass(guess.rank, totalWords),
        isWinningGuess && "ring-2 ring-correct"
      )}
    >
      <span className="font-medium capitalize truncate">{guess.word}</span>
      <span className="font-mono text-xs shrink-0">
        {guess.isOverride ? "especial" : `#${guess.rank}`}
      </span>
    </motion.div>
  );
}
