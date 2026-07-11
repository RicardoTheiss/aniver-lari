/** Duração de cada flip individual de letra, em segundos. */
export const FLIP_DURATION_S = 0.4;

/** Atraso escalonado entre o flip de uma coluna e a próxima, em segundos. */
export const REVEAL_STAGGER_S = 0.22;

/**
 * Escalonamento usado pelo Expresso, cujas linhas podem ter dezenas de
 * letras (uma frase inteira) — o intervalo padrão do Termo (0.22s por
 * coluna) tornaria a revelação lenta demais nesse caso.
 */
export const PHRASE_REVEAL_STAGGER_S = 0.05;

/**
 * Calcula quanto tempo (em ms) leva para a animação de revelação de uma
 * linha inteira terminar, incluindo o escalonamento entre colunas.
 * Usado para atrasar a exibição de diálogos (vitória/derrota) até que
 * a última letra termine de virar — nunca antes.
 *
 * Aceita um `staggerS` customizado para casos como o Expresso, onde o
 * escalonamento entre colunas é mais rápido que o padrão do Termo.
 */
export function computeRevealDurationMs(
  columnCount: number,
  staggerS: number = REVEAL_STAGGER_S
): number {
  const lastColumnDelay = (columnCount - 1) * staggerS;
  const totalSeconds = lastColumnDelay + FLIP_DURATION_S;
  return totalSeconds * 1000;
}
