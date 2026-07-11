import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ContextoGuessFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  shakeSignal: number;
  disabled?: boolean;
}

export function ContextoGuessForm({
  value,
  onChange,
  onSubmit,
  shakeSignal,
  disabled = false,
}: ContextoGuessFormProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      key={shakeSignal > 0 ? `shake-${shakeSignal}` : "still"}
      animate={shakeSignal > 0 ? { x: [0, -6, 6, -6, 6, 0] } : { x: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="flex gap-2 w-full max-w-sm"
    >
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Digite uma palavra"
        disabled={disabled}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className="flex-1"
      />
      <Button type="submit" disabled={disabled}>
        Enviar
      </Button>
    </motion.form>
  );
}
