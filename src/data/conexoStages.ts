import type { ConexoConfig } from "@/types/conexo";

export const CONEXO_CONTENT: ConexoConfig = {
  groups: [
    {
      id: "primeiro-date",
      title: "Primeiro date",
      items: ["truque de mestre", "nervosismo", "champagne supernova", "fini beijos"],
      colorKey: "green",
    },
    {
      id: "pedido-de-namoro",
      title: "Pedido de namoro",
      items: ["chalé", "wonderwall", "strogonoff", "declaração"],
      colorKey: "blue",
    },
    {
      id: "expressoes-nossas",
      title: "Expressões nossas",
      items: ["bicho tanso", "vidoca", "tchuco", "totoso"],
      colorKey: "purple",
    },
    {
      id: "presentes-que-eu-ja-dei",
      title: "Presentes que eu já dei",
      items: ["urso", "joia", "flor", "lego"],
      colorKey: "gold",
    },
  ],
};
