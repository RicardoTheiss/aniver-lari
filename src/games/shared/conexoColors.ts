import type { ConexoColorKey } from "@/types/conexo";

export const CONEXO_COLOR_CLASSES: Record<
  ConexoColorKey,
  { bg: string; border: string; text: string }
> = {
  green: { bg: "bg-correct-soft", border: "border-correct", text: "text-correct" },
  blue: { bg: "bg-conexo-blue-soft", border: "border-conexo-blue", text: "text-conexo-blue" },
  purple: { bg: "bg-wrong-word-soft", border: "border-wrong-word", text: "text-wrong-word" },
  gold: { bg: "bg-present-soft", border: "border-present", text: "text-present" },
};
