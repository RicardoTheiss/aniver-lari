import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ConexoTileProps {
  item: string;
  isSelected: boolean;
  isDisabled: boolean;
  /** Contador global de erros — sobe a cada tentativa errada, em qualquer tile. */
  shakeSignal: number;
  onToggle: (item: string) => void;
}

export function ConexoTile({ item, isSelected, isDisabled, shakeSignal, onToggle }: ConexoTileProps) {
  const [localShake, setLocalShake] = useState(0);
  const prevShakeRef = useRef(shakeSignal);

  useEffect(() => {
    // Só reage quando o contador GLOBAL de erros realmente mudou desde
    // a última vez que este tile o viu — não quando `isSelected` muda
    // por outro motivo (ex: ser selecionada depois, por coincidência,
    // com um valor de erro antigo ainda pendurado no prop).
    if (shakeSignal !== prevShakeRef.current) {
      prevShakeRef.current = shakeSignal;
      if (isSelected) {
        setLocalShake((s) => s + 1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shakeSignal]);

  return (
    <motion.button
      type="button"
      layout
      layoutId={item}
      key={localShake > 0 ? `shake-${localShake}` : "still"}
      onClick={() => onToggle(item)}
      disabled={isDisabled && !isSelected}
      animate={localShake > 0 ? { x: [0, -5, 5, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "flex items-center justify-center text-center px-2 py-4 rounded-xl border-2 text-sm font-medium leading-snug min-h-20 transition-colors duration-200",
        isSelected
          ? "bg-accent text-base border-accent"
          : "bg-surface text-ink border-border hover:border-ink-muted",
        isDisabled && !isSelected && "opacity-40"
      )}
    >
      {item}
    </motion.button>
  );
}
