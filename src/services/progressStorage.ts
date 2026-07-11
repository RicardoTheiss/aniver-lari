import type { GameProgress } from "@/types/flow";

const STORAGE_KEY = "nossa-edicao-especial:progress";

const EMPTY_PROGRESS: GameProgress = {
  completedStages: [],
  startedAt: null,
  completedAt: null,
};

/**
 * Camada de acesso ao localStorage, isolada em `services/` para que
 * o resto da aplicação nunca precise saber como o progresso é persistido.
 * Se um dia migrarmos para um backend, só este arquivo muda.
 */
export const progressStorage = {
  load(): GameProgress {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...EMPTY_PROGRESS };
      const parsed = JSON.parse(raw) as GameProgress;
      return {
        completedStages: parsed.completedStages ?? [],
        startedAt: parsed.startedAt ?? null,
        completedAt: parsed.completedAt ?? null,
      };
    } catch {
      return { ...EMPTY_PROGRESS };
    }
  },

  save(progress: GameProgress): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Armazenamento indisponível (modo privado, quota excedida, etc).
      // Falha silenciosa: o jogo continua funcionando na sessão atual,
      // apenas sem persistência entre recarregamentos.
    }
  },

  reset(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // idem acima
    }
  },
};
