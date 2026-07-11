import { ConexoTile } from "@/components/shared/ConexoTile";
import { ConexoSolvedGroup } from "@/components/shared/ConexoSolvedGroup";
import type { ConexoGroup } from "@/types/conexo";

interface ConexoGridProps {
  solvedGroups: ConexoGroup[];
  remainingItems: string[];
  selectedItems: string[];
  shakeSignal: number;
  onToggle: (item: string) => void;
}

export function ConexoGrid({
  solvedGroups,
  remainingItems,
  selectedItems,
  shakeSignal,
  onToggle,
}: ConexoGridProps) {
  const gridFull = selectedItems.length >= 4;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-2xl">
      {solvedGroups.map((group) => (
        <div key={group.id} className="col-span-2 sm:col-span-4">
          <ConexoSolvedGroup group={group} />
        </div>
      ))}

      {remainingItems.map((item) => {
        const isSelected = selectedItems.includes(item);
        return (
          <ConexoTile
            key={item}
            item={item}
            isSelected={isSelected}
            isDisabled={gridFull}
            shakeSignal={shakeSignal}
            onToggle={onToggle}
          />
        );
      })}
    </div>
  );
}
