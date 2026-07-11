import { WordleGamePage } from "@/games/shared/WordleGamePage";
import { TERMO_CONTENT } from "@/data/wordleStages";

export function TermoPage() {
  return <WordleGamePage stageId="termo" content={TERMO_CONTENT} />;
}
