/**
 * Gradientes utilitários da marca (REDE GO TEX 73).
 * Paleta: azul-marinho + vermelho + aço/creme — americana vintage.
 * Centralizados aqui para manter consistência e detecção pelo Tailwind.
 */
export const brandGradients = {
  navy: "from-[#15264a] via-[#1c3057] to-[#0e1a33]",
  navyDeep: "from-[#0f1b35] via-[#13223f] to-[#0a1326]",
  red: "from-[#7e1f29] via-[#9f2a30] to-[#5c151d]",
  steel: "from-slate-600 via-slate-700 to-slate-900",
  navyRed: "from-[#14254a] via-[#37243a] to-[#7e1f29]",
} as const;

export type BrandGradient = keyof typeof brandGradients;
