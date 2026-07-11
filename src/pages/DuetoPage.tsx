import { WordleGamePage } from "@/games/shared/WordleGamePage";
import { DUETO_CONTENT } from "@/data/wordleStages";

export function DuetoPage() {
  return <WordleGamePage stageId="dueto" content={DUETO_CONTENT} />;
}
