import type { ExpressoPhraseConfig } from "@/types/expresso";

/**
 * Frases exibidas em sequência — resolver a primeira libera a segunda.
 * Diferente de Termo/Dueto/Quarteto, o Expresso não tem limite de
 * tentativas: cada frase inteira é bem mais difícil de adivinhar de
 * uma vez, então a jogadora pode tentar quantas vezes precisar.
 */
export const EXPRESSO_PHRASES: ExpressoPhraseConfig[] = [
  { phrase: "ser feliz pra mim não custa caro" },
  { phrase: "eu te seguro" },
];

export const EXPRESSO_CONTENT = {
  title: "Expresso",
  description: "Adivinhe palavras para revelar a frase escondida.",
};
