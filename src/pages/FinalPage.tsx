import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSequence } from "@/components/shared/MessageSequence";
import { FINAL_MESSAGES } from "@/data/finalMessages";
import { PASSWORD_HINT } from "@/data/passwordHint";

export function FinalPage() {
  const [phase, setPhase] = useState<"messages" | "hint">("messages");

  if (phase === "messages") {
    return (
      <MessageSequence
        messages={FINAL_MESSAGES}
        finalActionLabel="Revelar a dica"
        onComplete={() => setPhase("hint")}
      />
    );
  }

  return <PasswordHintReveal />;
}

function PasswordHintReveal() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center gap-6 text-center px-6 py-24 min-h-svh"
    >
      <span className="font-mono text-xs uppercase tracking-widest text-accent">
        a dica
      </span>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-3xl text-ink max-w-lg leading-relaxed"
      >
      <span>
        {PASSWORD_HINT}
      </span>
      </motion.h1>
    </motion.div>
  );
}
