import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  /** Usado como `key` — trocar o texto dispara a animação de saída/entrada. */
  text: string;
  className?: string;
  /**
   * Se true, o texto ocupa toda a área do contêiner pai via posição
   * absoluta, centralizado. Usado quando o pai tem um tamanho FIXO
   * (não `min-height`), para que trocar de frase nunca redimensione
   * o layout — frases curtas e longas ocupam exatamente o mesmo espaço.
   */
  fillContainer?: boolean;
}

/**
 * Exibe uma frase com uma transição suave de entrada e saída.
 * Reutilizado em qualquer lugar do app onde uma mensagem precisa
 * "aparecer com carinho" — introdução, mensagens finais, feedback de jogo.
 */
export function AnimatedText({ text, className, fillContainer = false }: AnimatedTextProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={text}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          fillContainer && "absolute inset-0 flex items-center justify-center",
          className
        )}
      >
        {text}
      </motion.p>
    </AnimatePresence>
  );
}
