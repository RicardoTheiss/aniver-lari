import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LetterStatus } from "@/types/wordle";
import { FLIP_DURATION_S, REVEAL_STAGGER_S } from "@/games/shared/animationTiming";

interface TileProps {
  letter: string;
  status?: LetterStatus;
  /** Índice da coluna — usado para escalonar o delay do flip. */
  columnIndex: number;
  /** Se true, dispara a animação de revelação (flip) desta célula. */
  isRevealing: boolean;
  /** Se true, a célula está sendo digitada agora (ainda sem status). */
  isActive: boolean;
  /** Se true, é EXATAMENTE a posição do cursor — recebe destaque visual. */
  isCursor?: boolean;
  /** Incrementa para disparar o tremor de erro nesta linha. */
  shakeSignal: number;
  /** Tiles menores para caber múltiplos boards simultâneos (Dueto/Quarteto). */
  compact?: boolean;
  /**
   * Substitui o escalonamento padrão entre colunas (usado pelo Expresso,
   * onde uma linha pode ter dezenas de letras — o intervalo padrão do
   * Termo deixaria a revelação lenta demais).
   */
  staggerOverrideS?: number;
  /** Se fornecido, clicar nesta célula move o cursor para ela. */
  onClick?: () => void;
}

const STATUS_BG: Record<LetterStatus, string> = {
  correct: "bg-correct border-correct",
  present: "bg-present border-present",
  presentElsewhere: "bg-wrong-word border-wrong-word",
  absent: "bg-absent border-absent",
};

/**
 * Usa a técnica clássica de "flip card": duas faces sobrepostas
 * (frente neutra, verso colorido), cada uma com `backface-visibility:
 * hidden` e giradas 180° uma em relação à outra. Ao rotacionar o
 * contêiner de 0° a 180°, a cor só se torna visível exatamente quando
 * a face de trás vira para frente — sem depender de temporização
 * manual para trocar a cor "no momento certo".
 */
export function Tile({
                       letter,
                       status,
                       columnIndex,
                       isRevealing,
                       isActive,
                       isCursor = false,
                       shakeSignal,
                       compact = false,
                       staggerOverrideS,
                       onClick,
                     }: TileProps) {
  const stagger = staggerOverrideS ?? REVEAL_STAGGER_S;
  const delay = isRevealing ? columnIndex * stagger : 0;
  const sizeClasses = compact ? "size-9 md:size-11" : "size-14 md:size-16";
  const fontClasses = compact
      ? "text-base md:text-lg"
      : "text-2xl md:text-3xl";

  return (
      <motion.div
          key={shakeSignal > 0 ? `shake-${shakeSignal}` : "still"}
          animate={shakeSignal > 0 ? { x: [0, -6, 6, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className={cn(sizeClasses, onClick && "cursor-pointer")}
          style={{ perspective: 600 }}
          onClick={onClick}
          role={onClick ? "button" : undefined}
      >
        <motion.div
            className="relative size-full"
            style={{ transformStyle: "preserve-3d" }}
            initial={false}
            animate={{ rotateX: isRevealing || status ? 180 : 0 }}
            transition={{ duration: FLIP_DURATION_S, delay, ease: "easeInOut" }}
        >
          {/* Face frontal: letra sem cor, visível enquanto digitando */}
          <div
              className={cn(
                  "absolute inset-0 flex items-center justify-center rounded-md border-2 font-display font-medium uppercase text-ink",
                  fontClasses,
                  isCursor ? "border-accent" : isActive ? "border-ink-muted" : "border-border"
              )}
              style={{ backfaceVisibility: "hidden" }}
          >
            {letter}
          </div>

          {/* Face traseira: letra com cor de resultado, só aparece virada */}
          <div
              className={cn(
                  "absolute inset-0 flex items-center justify-center rounded-md border-2 font-display font-medium uppercase text-base",
                  fontClasses,
                  status ? STATUS_BG[status] : "bg-transparent border-transparent"
              )}
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
          >
            {letter}
          </div>
        </motion.div>
      </motion.div>
  );
}