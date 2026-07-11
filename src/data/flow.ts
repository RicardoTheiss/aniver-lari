import type { StageDefinition } from "@/types/flow";

/**
 * Ordem oficial do fluxo do jogo.
 *
 * Esta é a ÚNICA lista que define a sequência. Rotas, navegação
 * "próximo jogo" e a barra de progresso são todas derivadas daqui —
 * reordenar o jogo é reordenar este array.
 */
export const GAME_FLOW: StageDefinition[] = [
  { id: "intro", path: "", label: "Início", isGame: false },
  { id: "termo", path: "termo", label: "Termo", isGame: true },
  { id: "dueto", path: "dueto", label: "Dueto", isGame: true },
  { id: "quarteto", path: "quarteto", label: "Quarteto", isGame: true },
  { id: "expresso", path: "expresso", label: "Expresso", isGame: true },
  { id: "conexo", path: "conexo", label: "Conexo", isGame: true },
  { id: "contexto", path: "contexto", label: "Contexto", isGame: true },
  { id: "final", path: "final", label: "Final", isGame: false },
];

export const GAMES_ONLY = GAME_FLOW.filter((stage) => stage.isGame);

export function getStageIndex(stageId: string): number {
  return GAME_FLOW.findIndex((stage) => stage.id === stageId);
}

export function getStageByPath(path: string): StageDefinition | undefined {
  return GAME_FLOW.find((stage) => stage.path === path);
}

export function getNextStage(stageId: string): StageDefinition | undefined {
  const index = getStageIndex(stageId);
  if (index === -1) return undefined;
  return GAME_FLOW[index + 1];
}

export function getPreviousStage(stageId: string): StageDefinition | undefined {
  const index = getStageIndex(stageId);
  if (index <= 0) return undefined;
  return GAME_FLOW[index - 1];
}
