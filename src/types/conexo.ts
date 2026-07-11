export type ConexoColorKey = "green" | "blue" | "purple" | "gold";

export interface ConexoGroup {
  id: string;
  /** Nome da categoria, exibido quando o grupo é resolvido. */
  title: string;
  /** Exatamente 4 itens que pertencem a este grupo. */
  items: string[];
  colorKey: ConexoColorKey;
}

export interface ConexoConfig {
  /** Exatamente 4 grupos, 4 itens cada — 16 itens no total. */
  groups: ConexoGroup[];
}
