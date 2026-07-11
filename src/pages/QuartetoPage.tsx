import { WordleGamePage } from "@/games/shared/WordleGamePage";
import { QUARTETO_CONTENT } from "@/data/wordleStages";

export function QuartetoPage() {
  return <WordleGamePage stageId="quarteto" content={QUARTETO_CONTENT} />;
}
