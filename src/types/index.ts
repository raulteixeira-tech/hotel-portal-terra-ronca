/** Tipos compartilhados do domínio do hotel. */

export type AmenityKey =
  | "ar-condicionado"
  | "cafe-da-manha"
  | "wifi"
  | "smart-tv"
  | "banheiro-privativo"
  | "chuveiro-quente";

export interface Amenity {
  key: AmenityKey;
  label: string;
}

export type RoomTypeId =
  | "casal"
  | "solteiro"
  | "duplo"
  | "triplo"
  | "familia";

export interface Room {
  id: RoomTypeId;
  name: string;
  shortDescription: string;
  description: string;
  /** Capacidade máxima de hóspedes. */
  capacity: number;
  /** Configuração real de camas (ex.: "1 cama de casal"). */
  beds: string;
  /** Preço base por diária. `null` enquanto for placeholder. */
  priceFrom: number | null;
  /** Quantidade de unidades deste tipo no hotel. */
  units: number;
  amenities: AmenityKey[];
  /** Cores do placeholder visual (gradiente) — usado enquanto não há foto. */
  accent: string;
  /**
   * Caminho da foto real do quarto (ex.: "/rooms/casal.jpg" em /public).
   * Opcional: enquanto `undefined`, exibimos um placeholder elegante.
   */
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number; // 1-5
  date: string; // ISO
  comment: string;
}

export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: RoomTypeId | "qualquer";
}
