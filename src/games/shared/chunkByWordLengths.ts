/**
 * Divide um array "achatado" (ex: letras de uma frase inteira, sem
 * espaços) em grupos, de acordo com o comprimento de cada palavra.
 * Usado para desenhar os tiles agrupados visualmente por palavra,
 * com espaço entre grupos, a partir de um único array contínuo.
 */
export function chunkByWordLengths<T>(flat: T[], wordLengths: number[]): T[][] {
  const chunks: T[][] = [];
  let cursor = 0;

  for (const length of wordLengths) {
    chunks.push(flat.slice(cursor, cursor + length));
    cursor += length;
  }

  return chunks;
}
