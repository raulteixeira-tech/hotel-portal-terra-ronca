import { amenities } from "@/data/amenities";
import type { AmenityKey } from "@/types";
import { cn } from "@/lib/utils";

/** Lista de comodidades com ícones, a partir das chaves do quarto. */
export function AmenityList({
  keys,
  className,
  compact = false,
}: {
  keys: AmenityKey[];
  className?: string;
  compact?: boolean;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-4 gap-y-2",
        compact ? "grid-cols-2" : "grid-cols-2",
        className,
      )}
    >
      {keys.map((key) => {
        const amenity = amenities[key];
        if (!amenity) return null;
        const Icon = amenity.icon;
        return (
          <li
            key={key}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Icon className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
            <span>{amenity.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
