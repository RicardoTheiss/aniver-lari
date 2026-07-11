import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGameProgress } from "@/hooks/useGameProgress";
import { getNextStage } from "@/data/flow";
import { EXPRESSO_PHRASES, EXPRESSO_CONTENT } from "@/data/expressoStages";
import { ExpressoPhraseRound } from "@/games/expresso/ExpressoPhraseRound";

export function ExpressoPage() {
  const navigate = useNavigate();
  const { completeStage } = useGameProgress();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const next = getNextStage("expresso");
  const isLastPhrase = phraseIndex === EXPRESSO_PHRASES.length - 1;

  function handlePhraseSolved() {
    if (isLastPhrase) {
      completeStage("expresso");
      if (next) navigate(`/${next.path}`);
    } else {
      setPhraseIndex((i) => i + 1);
    }
  }

  return (
    <ExpressoPhraseRound
      // Trocar a key remonta o componente do zero a cada nova frase,
      // garantindo que todo o estado do jogo (tentativas, histórico,
      // palavras reveladas) comece limpo sem precisar de reset manual.
      key={phraseIndex}
      config={EXPRESSO_PHRASES[phraseIndex]}
      phraseNumber={phraseIndex + 1}
      totalPhrases={EXPRESSO_PHRASES.length}
      title={EXPRESSO_CONTENT.title}
      description={EXPRESSO_CONTENT.description}
      continueLabel={
        isLastPhrase
          ? next
            ? `Continuar → ${next.label}`
            : "Continuar"
          : "Próxima frase"
      }
      onSolved={handlePhraseSolved}
    />
  );
}
