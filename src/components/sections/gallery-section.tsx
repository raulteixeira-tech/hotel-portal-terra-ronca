import {
  BedDouble,
  Coffee,
  Building2,
  Trees,
  Hotel,
  Bath,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { brandGradients } from "@/lib/brand";

const items = [
  {
    label: "Quartos",
    icon: BedDouble,
    gradient: brandGradients.navy,
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    label: "Recepção",
    icon: Hotel,
    gradient: brandGradients.steel,
    span: "",
  },
  {
    label: "Café da manhã",
    icon: Coffee,
    gradient: brandGradients.red,
    span: "",
  },
  {
    label: "Fachada",
    icon: Building2,
    gradient: brandGradients.navyDeep,
    span: "",
  },
  {
    label: "Área externa",
    icon: Trees,
    gradient: brandGradients.navyRed,
    span: "",
  },
  {
    label: "Banheiros",
    icon: Bath,
    gradient: brandGradients.steel,
    span: "",
  },
];

export function GallerySection() {
  return (
    <section id="galeria" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Galeria"
          title="Conheça nossos espaços"
          subtitle="Imagens ilustrativas — em breve, fotos reais do hotel e da região."
        />

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item) => (
            <PlaceholderImage
              key={item.label}
              label={item.label}
              icon={item.icon}
              gradient={item.gradient}
              className={`h-full w-full ${item.span}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
