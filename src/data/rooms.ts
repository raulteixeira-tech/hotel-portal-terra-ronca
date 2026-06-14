import type { Room } from "@/types";
import { brandGradients } from "@/lib/brand";

/**
 * Tipos de quarto do Hotel Portal Terra Ronca (8 quartos no total).
 * Todos incluem: café da manhã, ar-condicionado, Smart TV, Wi-Fi,
 * banheiro privativo e chuveiro quente.
 */
const ALL_AMENITIES = [
  "ar-condicionado",
  "cafe-da-manha",
  "wifi",
  "smart-tv",
  "banheiro-privativo",
  "chuveiro-quente",
] as const;

export const rooms: Room[] = [
  {
    id: "casal",
    name: "Quarto Casal",
    shortDescription: "Aconchego para dois, com 1 cama de casal.",
    description:
      "Ideal para casais que buscam conforto e privacidade após um dia conhecendo as cavernas. Tem 1 cama de casal e tudo o que você precisa para descansar.",
    capacity: 2,
    beds: "1 cama de casal",
    priceFrom: 180,
    units: 2,
    amenities: [...ALL_AMENITIES],
    accent: brandGradients.navy,
  },
  {
    id: "solteiro",
    name: "Quarto Solteiro",
    shortDescription: "Prático e confortável para quem viaja sozinho.",
    description:
      "Perfeito para quem viaja sozinho, a trabalho ou em aventura. Tem 1 cama de solteiro confortável e todas as comodidades essenciais.",
    capacity: 1,
    beds: "1 cama de solteiro",
    priceFrom: 130,
    units: 1,
    amenities: [...ALL_AMENITIES],
    accent: brandGradients.red,
  },
  {
    id: "duplo",
    name: "Quarto Duplo",
    shortDescription: "Duas camas de solteiro com espaço de sobra.",
    description:
      "Indicado para amigos ou colegas de viagem. Tem 2 camas de solteiro, ambiente arejado e estrutura completa para uma estadia tranquila.",
    capacity: 2,
    beds: "2 camas de solteiro",
    priceFrom: 190,
    units: 2,
    amenities: [...ALL_AMENITIES],
    accent: brandGradients.steel,
  },
  {
    id: "triplo",
    name: "Quarto Triplo",
    shortDescription: "1 cama de casal e 2 de solteiro, com bastante espaço.",
    description:
      "Ótima opção para grupos pequenos e famílias. Tem 1 cama de casal e 2 camas de solteiro, com bastante espaço e tudo bem equipado.",
    capacity: 4,
    beds: "1 cama de casal + 2 camas de solteiro",
    priceFrom: 210,
    units: 2,
    amenities: [...ALL_AMENITIES],
    accent: brandGradients.navyRed,
  },
  {
    id: "familia",
    name: "Quarto Família",
    shortDescription: "O maior quarto, para a família toda.",
    description:
      "O maior dos nossos quartos, pensado para famílias. Tem 1 cama de casal e 3 camas de solteiro, com espaço para todos descansarem bem entre as aventuras.",
    capacity: 5,
    beds: "1 cama de casal + 3 camas de solteiro",
    priceFrom: 290,
    units: 1,
    amenities: [...ALL_AMENITIES],
    accent: brandGradients.navyDeep,
  },
];

export function getRoom(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}
