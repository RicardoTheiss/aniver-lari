/**
 * Um "token" é uma palavra da frase secreta já separada de qualquer
 * pontuação anexa (vírgula, ponto, etc), para que a pontuação nunca
 * precise ser digitada pelo jogador nem interfira na comparação.
 */
export interface ExpressoToken {
  /** A palavra em si, na grafia original (com acento, sem pontuação). */
  raw: string;
  /** Pontuação que vinha imediatamente após a palavra (",", ".", "" etc). */
  punctuation: string;
  /** Forma normalizada (sem acento, maiúscula) usada para comparação. */
  compareKey: string;
}

export interface ExpressoPhraseConfig {
  /** Frase secreta completa, em texto simples. */
  phrase: string;
}
