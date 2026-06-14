import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logo oficial — REDE GO TEX 73 (imagem real, fundo transparente).
 *
 * Proporção natural preservada: o tamanho é controlado SOMENTE pela altura
 * (`h-*` no className) e a largura é automática. `object-contain` garante o
 * escudo inteiro, sem corte, sem distorção e sem máscara/border-radius.
 */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt="REDE GO TEX 73"
      width={1180}
      height={1177}
      priority={priority}
      className={cn("w-auto object-contain", className)}
    />
  );
}
