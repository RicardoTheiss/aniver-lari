import type { ExpressoToken } from "@/types/expresso";
import { normalizeForCompare } from "@/games/shared/normalize";

/**
 * Divide uma frase em tokens (palavras), separando qualquer pontuação
 * final (vírgula, ponto, etc) da palavra em si. Isso garante que o
 * jogador nunca precise digitar pontuação, e que ela apareça no lugar
 * certo quando a frase for exibida.
 *
 * Usa \p{L}\p{M} (categorias Unicode "Letra" e "Marca") para que letras
 * acentuadas em qualquer forma de composição sejam tratadas como parte
 * da palavra, não como pontuação.
 */
export function tokenizePhrase(phrase: string): ExpressoToken[] {
  return phrase
    .trim()
    .split(/\s+/)
    .map((word) => {
      const match = word.match(/^([\p{L}\p{M}]+)([.,;:!?]*)$/u);
      const raw = match ? match[1] : word;
      const punctuation = match ? match[2] : "";

      return {
        raw,
        punctuation,
        compareKey: normalizeForCompare(raw),
      };
    });
}
