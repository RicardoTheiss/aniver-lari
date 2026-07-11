/**
 * Normaliza uma palavra para fins de COMPARAÇÃO: remove acentos e
 * converte para maiúsculas. "chalé" e "CHALE" tornam-se ambas "CHALE".
 *
 * A palavra original (com acento) deve sempre ser preservada à parte
 * para exibição — nunca usamos o resultado desta função como texto
 * visível ao usuário.
 */
export function normalizeForCompare(word: string): string {
  return word
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove diacríticos
    .toUpperCase()
    .trim();
}

export function splitLetters(word: string): string[] {
  return normalizeForCompare(word).split("");
}
