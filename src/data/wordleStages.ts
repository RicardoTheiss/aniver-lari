import type { WordleGameConfig } from "@/types/wordle";

export interface WordleStageContent {
  title: string;
  description: string;
  config: WordleGameConfig;
}

/**
 * Attempt counts seguem a convenção usual desse gênero de jogo:
 * quanto mais tabuleiros simultâneos, mais tentativas para compensar
 * a dificuldade (Termo: 6, Dueto: 7, Quarteto: 9).
 */

export const TERMO_CONTENT: WordleStageContent = {
  title: "Termo",
  description: "Descubra a palavra em até 6 tentativas.",
  config: {
    answers: ["apolo"],
    maxAttempts: 6,
    wordLength: 5,
  },
};

export const DUETO_CONTENT: WordleStageContent = {
  title: "Dueto",
  description: "Duas palavras, ao mesmo tempo, com o mesmo teclado.",
  config: {
    answers: ["oasis", "chalé"],
    maxAttempts: 7,
    wordLength: 5,
  },
};

export const QUARTETO_CONTENT: WordleStageContent = {
  title: "Quarteto",
  description: "Quatro palavras simultâneas.",
  config: {
    answers: ["praia", "lince", "truco", "beijo"],
    maxAttempts: 9,
    wordLength: 5,
  },
};
