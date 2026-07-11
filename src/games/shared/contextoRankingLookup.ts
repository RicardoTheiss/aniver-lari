import { normalizeForCompare } from "@/games/shared/normalize";
import { CONTEXTO_OVERRIDES } from "@/data/contextoOverrides";
import type { ContextoGuessResult, ContextoRankingFile } from "@/types/contexto";

const NORMALIZED_OVERRIDES: Record<string, number> = Object.fromEntries(
  Object.entries(CONTEXTO_OVERRIDES).map(([word, rank]) => [normalizeForCompare(word), rank])
);

/**
 * Resolve a posição no ranking de uma palavra digitada, em ordem de
 * prioridade:
 * 1. Override pessoal manual (mais alta prioridade — sempre vence).
 * 2. Ranking pré-computado (o único vocabulário que o jogo conhece).
 *
 * Palavras fora de ambos retornam `found: false` — igual ao Contexto
 * original, que também só reconhece um vocabulário fixo e mostra
 * "palavra não encontrada" para o resto.
 */
export function lookupWord(word: string, rankingFile: ContextoRankingFile): ContextoGuessResult {
  const key = normalizeForCompare(word);

  if (key in NORMALIZED_OVERRIDES) {
    return {
      word,
      found: true,
      rank: NORMALIZED_OVERRIDES[key],
      similarity: 1,
      isOverride: true,
    };
  }

  const precomputed = rankingFile.ranking[key];
  if (precomputed) {
    return {
      word,
      found: true,
      rank: precomputed.rank,
      similarity: precomputed.similarity,
      isOverride: false,
    };
  }

  return { word, found: false, rank: -1, similarity: 0, isOverride: false };
}
