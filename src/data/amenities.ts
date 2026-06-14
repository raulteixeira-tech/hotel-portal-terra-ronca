import type { Amenity, AmenityKey } from "@/types";
import {
  AirVent,
  Coffee,
  Wifi,
  Tv,
  Bath,
  ShowerHead,
  type LucideIcon,
} from "lucide-react";

/** Catálogo de comodidades com rótulo e ícone. */
export const amenities: Record<AmenityKey, Amenity & { icon: LucideIcon }> = {
  "ar-condicionado": {
    key: "ar-condicionado",
    label: "Ar-condicionado",
    icon: AirVent,
  },
  "cafe-da-manha": {
    key: "cafe-da-manha",
    label: "Café da manhã",
    icon: Coffee,
  },
  wifi: { key: "wifi", label: "Wi-Fi", icon: Wifi },
  "smart-tv": { key: "smart-tv", label: "Smart TV", icon: Tv },
  "banheiro-privativo": {
    key: "banheiro-privativo",
    label: "Banheiro privativo",
    icon: Bath,
  },
  "chuveiro-quente": {
    key: "chuveiro-quente",
    label: "Chuveiro quente",
    icon: ShowerHead,
  },
};

export const allAmenityKeys = Object.keys(amenities) as AmenityKey[];
