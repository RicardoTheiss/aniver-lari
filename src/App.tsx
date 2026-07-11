import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RootLayout } from "@/components/shared/RootLayout";
import { ProtectedStage } from "@/components/shared/ProtectedStage";
import { GameProgressProvider } from "@/hooks/useGameProgress";
import { IntroPage } from "@/pages/IntroPage";
import { TermoPage } from "@/pages/TermoPage";
import { DuetoPage } from "@/pages/DuetoPage";
import { QuartetoPage } from "@/pages/QuartetoPage";
import { ExpressoPage } from "@/pages/ExpressoPage";
import { ConexoPage } from "@/pages/ConexoPage";
import { FinalPage } from "@/pages/FinalPage";

// Carregado sob demanda: o Contexto depende de uma biblioteca de
// machine learning relativamente pesada (transformers.js). Isolando-a
// via lazy(), só quem realmente visita o Contexto paga esse custo de
// download — os outros jogos continuam leves.
const ContextoPage = lazy(() =>
  import("@/pages/ContextoPage").then((m) => ({ default: m.ContextoPage }))
);

function App() {
  return (
    <GameProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<IntroPage />} />

            <Route
              path="termo"
              element={
                <ProtectedStage stageId="termo">
                  <TermoPage />
                </ProtectedStage>
              }
            />
            <Route
              path="dueto"
              element={
                <ProtectedStage stageId="dueto">
                  <DuetoPage />
                </ProtectedStage>
              }
            />
            <Route
              path="quarteto"
              element={
                <ProtectedStage stageId="quarteto">
                  <QuartetoPage />
                </ProtectedStage>
              }
            />
            <Route
              path="expresso"
              element={
                <ProtectedStage stageId="expresso">
                  <ExpressoPage />
                </ProtectedStage>
              }
            />
            <Route
              path="conexo"
              element={
                <ProtectedStage stageId="conexo">
                  <ConexoPage />
                </ProtectedStage>
              }
            />
            <Route
              path="contexto"
              element={
                <ProtectedStage stageId="contexto">
                  <Suspense fallback={<ContextoLoadingFallback />}>
                    <ContextoPage />
                  </Suspense>
                </ProtectedStage>
              }
            />
            <Route
              path="final"
              element={
                <ProtectedStage stageId="final">
                  <FinalPage />
                </ProtectedStage>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </GameProgressProvider>
  );
}

function ContextoLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <span className="font-mono text-xs uppercase tracking-widest text-ink-faint animate-pulse">
        carregando...
      </span>
    </div>
  );
}

export default App;
