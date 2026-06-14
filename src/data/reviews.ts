import type { Review } from "@/types";

/**
 * Avaliações de hóspedes.
 *
 * Vazio de propósito: NÃO usamos depoimentos fictícios. Quando houver
 * avaliações reais (ex.: Google / Booking / formulário próprio),
 * adicione-as aqui e a seção passa a exibi-las automaticamente.
 */
export const reviews: Review[] = [];

export const hasReviews = reviews.length > 0;
