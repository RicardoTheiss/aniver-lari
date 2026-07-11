import { normalizeForCompare } from "@/games/shared/normalize";

/**
 * Por enquanto, aceitamos QUALQUER palavra do tamanho certo como
 * tentativa válida — não temos (ainda) um dicionário português completo
 * embutido no projeto para validar "essa palavra existe de verdade".
 *
 * Isso é uma escolha consciente de escopo: um dicionário completo de
 * validação é um adicional que podemos plugar depois (ex: uma lista de
 * ~5000 palavras comuns) sem mudar a arquitetura do hook. Por ora,
 * a única validação é o tamanho da palavra bater com o esperado.
 */
export function isValidGuessLength(guess: string, wordLength: number): boolean {
  return normalizeForCompare(guess).length === wordLength;
}
