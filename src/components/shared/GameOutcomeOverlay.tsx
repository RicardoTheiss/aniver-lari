import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface GameOutcomeOverlayProps {
  /** Só exibe o overlay quando true — controlado externamente para dar
   *  tempo da animação de revelação terminar antes de aparecer. */
  visible: boolean;
  outcome: "won" | "lost";
  onRetry: () => void;
  onContinue: () => void;
  continueLabel: string;
  /** Substitui o título padrão "Você conseguiu!" quando fornecido. */
  winTitle?: ReactNode;
  /** Mensagem extra opcional abaixo do título de vitória. */
  winMessage?: ReactNode;
}

/**
 * Mensagem exibida ao fim de uma partida de Termo/Dueto/Quarteto/Contexto.
 *
 * Importante: NUNCA revela a(s) palavra(s) secreta(s) em caso de derrota.
 * Isso é intencional — como sempre é oferecido "tentar de novo" com a
 * MESMA palavra, mostrar a resposta tornaria a nova tentativa sem sentido.
 */
export function GameOutcomeOverlay({
  visible,
  outcome,
  onRetry,
  onContinue,
  continueLabel,
  winTitle,
  winMessage,
}: GameOutcomeOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-base/80 backdrop-blur-sm px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface border border-border rounded-2xl px-8 py-10 max-w-sm w-full text-center flex flex-col items-center gap-4"
          >
            {outcome === "won" ? (
              <>
                <span className="font-mono text-xs uppercase tracking-widest text-correct">
                  acertou
                </span>
                <h2 className="font-display text-2xl text-ink">
                  {winTitle ?? "Você conseguiu!"}
                </h2>
                {winMessage && (
                  <p className="text-ink-muted text-sm -mt-1">{winMessage}</p>
                )}
                <Button size="lg" onClick={onContinue} className="mt-2">
                  {continueLabel}
                </Button>
              </>
            ) : (
              <>
                <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                  quase
                </span>
                <h2 className="font-display text-2xl text-ink">
                  Não foi essa vez.
                </h2>
                <p className="text-ink-muted text-sm">
                  Sem pressa — tenta de novo.
                </p>
                <Button size="lg" onClick={onRetry} className="mt-2">
                  Tentar de novo
                </Button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
