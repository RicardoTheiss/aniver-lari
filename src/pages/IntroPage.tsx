import { useNavigate } from "react-router-dom";
import { MessageSequence } from "@/components/shared/MessageSequence";
import { INTRO_MESSAGES } from "@/data/messages";

export function IntroPage() {
  const navigate = useNavigate();

  return (
    <MessageSequence
      messages={INTRO_MESSAGES}
      finalActionLabel="Começar"
      onComplete={() => navigate("/termo")}
    />
  );
}
