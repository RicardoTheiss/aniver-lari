/**
 * Resultado da comparação de uma letra em uma tentativa.
 * - correct: posição certa
 * - present: letra existe na MESMA palavra-alvo, posição errada (usado por Termo/Dueto/Quarteto e pelo Expresso)
 * - presentElsewhere: letra existe na frase secreta, mas pertence a OUTRA palavra (exclusivo do Expresso)
 * - absent: não existe em lugar nenhum
 */
export type LetterStatus = "correct" | "present" | "presentElsewhere" | "absent";

/** Uma letra já avaliada, pronta para ser renderizada. */
export interface EvaluatedLetter {
  letter: string;
  status: LetterStatus;
}

/** Uma tentativa completa, já avaliada. */
export type EvaluatedGuess = EvaluatedLetter[];

/** Estado de uma letra no teclado virtual (o "melhor status já visto"). */
export type KeyboardLetterState = Record<string, LetterStatus>;

/** Resultado de vitória/derrota de um único tabuleiro. */
export type BoardOutcome = "playing" | "won" | "lost";

/**
 * Estado de um único tabuleiro dentro do jogo. Termo tem 1 destes,
 * Dueto tem 2, Quarteto tem 4 — todos rodando em paralelo sob os
 * mesmos palpites digitados.
 */
export interface BoardState {
  /** Palavra secreta original, com acentos (usada para exibição no fim). */
  answer: string;
  guesses: EvaluatedGuess[];
  outcome: BoardOutcome;
}

export interface WordleGameConfig {
  /** Uma palavra secreta por tabuleiro. Length = número de boards. */
  answers: string[];
  /** Número máximo de tentativas permitidas. */
  maxAttempts: number;
  /** Tamanho fixo das palavras (todas devem ter o mesmo tamanho). */
  wordLength: number;
}
