import { cn } from "@/lib/utils";

/** Cabeçalho padrão de seção (eyebrow + título + subtítulo). */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-3",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-balance font-serif text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-balance text-muted-foreground sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
