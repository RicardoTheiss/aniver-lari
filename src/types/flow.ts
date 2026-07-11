/**
 * Identificador único de cada etapa do fluxo.
 * A ordem aqui NÃO define a ordem do jogo — isso é feito em `data/flow.ts`.
 * Aqui só declaramos quais etapas existem.
 */
export type StageId =
  | "intro"
  | "termo"
  | "dueto"
  | "quarteto"
  | "expresso"
  | "conexo"
  | "contexto"
  | "final";

/**
 * Metadados de uma etapa do fluxo — usados para montar rotas,
 * navegação e a barra de progresso.
 */
export interface StageDefinition {
  id: StageId;
  /** Caminho da URL, sem barra inicial. Ex: "termo" -> /termo */
  path: string;
  /** Nome curto exibido em UI (progresso, header). */
  label: string;
  /**
   * Se `true`, esta etapa conta como um "jogo" para fins de progresso
   * (intro e final não contam, por exemplo).
   */
  isGame: boolean;
}

/**
 * Estado de progresso persistido no localStorage.
 * `completedStages` guarda o histórico de tudo que já foi concluído,
 * o que nos permite calcular a etapa atual sem duplicar estado.
 */
export interface GameProgress {
  completedStages: StageId[];
  startedAt: string | null;
  completedAt: string | null;
}
