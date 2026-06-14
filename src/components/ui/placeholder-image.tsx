import { ImageIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Placeholder visual elegante (gradiente + ícone + rótulo) para usar
 * enquanto não há fotos reais. Trocar por <Image> quando as imagens
 * forem fornecidas.
 */
export function PlaceholderImage({
  label,
  icon: Icon = ImageIcon,
  gradient = "from-[#15264a] via-[#1c3057] to-[#0e1a33]",
  className,
  rounded = "rounded-xl",
}: {
  label?: string;
  icon?: LucideIcon;
  gradient?: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br text-white/90",
        gradient,
        rounded,
        className,
      )}
    >
      {/* textura sutil */}
      <div className="bg-grain absolute inset-0 opacity-40" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(120% 120% at 80% 20%, rgba(255,255,255,.18), transparent 50%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="size-7 opacity-80" strokeWidth={1.5} />
        {label ? (
          <span className="text-xs font-medium tracking-wide uppercase opacity-80">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
