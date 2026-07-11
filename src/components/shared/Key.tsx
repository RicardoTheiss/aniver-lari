import { motion } from "framer-motion";
import { Delete, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LetterStatus } from "@/types/wordle";

interface KeyProps {
  value: string;
  status?: LetterStatus;
  onPress: (value: string) => void;
}

const STATUS_CLASSES: Record<LetterStatus, string> = {
  correct: "bg-correct text-base",
  present: "bg-present text-base",
  presentElsewhere: "bg-wrong-word text-base",
  absent: "bg-absent text-ink-faint",
};

export function Key({ value, status, onPress }: KeyProps) {
  const isWide = value === "ENTER" || value === "BACKSPACE";

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={() => onPress(value)}
      className={cn(
        "h-12 rounded-md flex items-center justify-center font-sans font-medium text-sm transition-colors duration-300",
        "bg-surface-hover text-ink hover:brightness-110",
        isWide ? "px-3 min-w-14" : "min-w-8 flex-1",
        status && STATUS_CLASSES[status]
      )}
      aria-label={
        value === "ENTER" ? "Confirmar" : value === "BACKSPACE" ? "Apagar" : value
      }
    >
      {value === "BACKSPACE" ? (
        <Delete className="size-4" />
      ) : value === "ENTER" ? (
        <CornerDownLeft className="size-4" />
      ) : (
        value
      )}
    </motion.button>
  );
}
