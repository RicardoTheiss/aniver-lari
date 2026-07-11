import { motion } from "framer-motion";
import { CONEXO_COLOR_CLASSES } from "@/games/shared/conexoColors";
import type { ConexoGroup } from "@/types/conexo";

interface ConexoSolvedGroupProps {
  group: ConexoGroup;
}

export function ConexoSolvedGroup({ group }: ConexoSolvedGroupProps) {
  const colors = CONEXO_COLOR_CLASSES[group.colorKey];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col items-center justify-center gap-1 rounded-xl border-2 px-4 py-4 min-h-20 ${colors.bg} ${colors.border}`}
    >
      <span className={`font-display font-medium text-sm ${colors.text}`}>{group.title}</span>
      <span className="text-xs text-ink-muted text-center leading-snug">
        {group.items.join(" · ")}
      </span>
    </motion.div>
  );
}
