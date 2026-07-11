import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { Button } from "@/components/ui/button";

interface MessageSequenceProps {
  messages: string[];
  /** Texto do botão exibido após a última mensagem. */
  finalActionLabel: string;
  onComplete: () => void;
}

/**
 * Sequência de diálogos animados, reaproveitada tanto na introdução
 * (antes do Termo) quanto no final (depois do Contexto, antes da dica
 * da senha). A quantidade de mensagens é totalmente dinâmica — vem de
 * `messages`, então adicionar/remover frases não exige nenhuma
 * mudança de código, só editar o array de conteúdo correspondente.
 *
 * Avança por toque/clique, dando à pessoa controle do próprio ritmo
 * de leitura. A última mensagem substitui o indicador de "toque para
 * continuar" por um botão explícito de ação.
 */
export function MessageSequence({ messages, finalActionLabel, onComplete }: MessageSequenceProps) {
  const [index, setIndex] = useState(0);
  const isLastMessage = index === messages.length - 1;

  function handleAdvance() {
    if (isLastMessage) return;
    setIndex((i) => i + 1);
  }

  return (
    <div
      className="min-h-svh flex flex-col items-center justify-center px-6 cursor-pointer select-none"
      style={{ WebkitTapHighlightColor: "transparent", outline: "none" }}
      onClick={handleAdvance}
    >
      <div className="max-w-lg w-full text-center relative h-40 md:h-32">
        <AnimatedText
          text={messages[index]}
          fillContainer
          className="font-display text-2xl md:text-3xl text-ink leading-relaxed px-2"
        />
      </div>

      <div className="h-24 flex items-center justify-center mt-10">
        <AnimatePresence mode="wait">
          {isLastMessage ? (
            <motion.div
              key="final-action"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Button size="lg" onClick={onComplete}>
                {finalActionLabel}
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="tap-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-1 text-ink-faint text-xs uppercase tracking-widest"
            >
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-1"
              >
                toque para continuar
                <ChevronRight className="size-3" />
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Indicador discreto de progresso da leitura */}
      <div className="flex gap-1.5 mt-2">
        {messages.map((_, i) => (
          <span
            key={i}
            className="h-1 rounded-full transition-all duration-300"
            style={{
              width: i === index ? "1.25rem" : "0.375rem",
              backgroundColor: i <= index ? "var(--color-accent)" : "var(--color-border)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
