/** Uma entrada no ranking pré-computado: posição e similaridade com a palavra secreta. */
export interface ContextoRankingEntry {
  rank: number;
  similarity: number;
}

/** Formato do arquivo gerado pelo script de pré-processamento. */
export interface ContextoRankingFile {
  secretWord: string;
  /** Embedding (vetor) da palavra secreta, já normalizado. */
  secretEmbedding: number[];
  /** Nome do modelo usado, útil para conferência/depuração. */
  modelName: string;
  /** palavra normalizada -> posição/similaridade no ranking. */
  ranking: Record<string, ContextoRankingEntry>;
  /**
   * Presente e `true` apenas no arquivo placeholder que acompanha o
   * projeto antes do script de pré-processamento ser executado.
   * O jogo real nunca gera este campo.
   */
  isPlaceholder?: boolean;
}

/** Uma tentativa já avaliada, pronta para exibição na lista de palpites. */
export interface ContextoGuessResult {
  word: string;
  /** false quando a palavra não existe no vocabulário nem nos overrides. */
  found: boolean;
  rank: number;
  similarity: number;
  /** true quando o rank veio de um override manual, não do modelo. */
  isOverride: boolean;
}
