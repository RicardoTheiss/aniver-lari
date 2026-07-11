import { Outlet, useLocation } from "react-router-dom";
import { useGameProgress } from "@/hooks/useGameProgress";

export function RootLayout() {
  const { completedCount, totalGames } = useGameProgress();
  const location = useLocation();
  const showProgress = location.pathname !== "/" && location.pathname !== "/final";

  return (
    <div className="min-h-svh bg-base flex flex-col">
      {showProgress && (
        <header className="flex items-center justify-center px-6 py-5">
          <div className="w-full max-w-xs h-1 rounded-full bg-surface overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(completedCount / totalGames) * 100}%` }}
            />
          </div>
        </header>
      )}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
