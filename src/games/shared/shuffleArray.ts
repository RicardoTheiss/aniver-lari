/**
 * Embaralha um array de forma justa (Fisher-Yates), sem modificar o
 * original. Usado para randomizar a posição dos itens do Conexo.
 */
export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
