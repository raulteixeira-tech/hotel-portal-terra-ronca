import { MapPin, Mountain, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/section-heading";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { siteConfig, whatsappLink } from "@/lib/config";

const blocks = [
  {
    icon: MapPin,
    title: "Endereço",
    text: siteConfig.address.full,
  },
  {
    icon: Mountain,
    title: "Proximidade com Terra Ronca",
    text: "Acesso facilitado ao Parque Estadual de Terra Ronca e às principais cavernas e trilhas da região.",
  },
  {
    icon: Clock,
    title: "Recepção",
    text: "Check-in a partir das 14h · Check-out até 12h. Atendimento e orientação de passeios na recepção.",
  },
];

export function LocationSection() {
  return (
    <section id="localizacao" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Localização"
          title="Pertinho de Terra Ronca"
          subtitle="Bem posicionado em Guarani de Goiás, com acesso facilitado às cavernas e atrativos da região."
        />

        <Card className="mx-auto mt-12 max-w-4xl">
          <CardContent className="pt-6">
            <div className="grid gap-8 sm:grid-cols-3">
              {blocks.map((block) => (
                <div key={block.title} className="space-y-3">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <block.icon className="size-5" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold">
                    {block.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{block.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 border-t border-border pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <p className="text-sm text-muted-foreground">
                Quer ajuda para chegar ou tirar dúvidas? Fale com a gente.
              </p>
              <Button asChild variant="accent" className="w-full sm:w-auto">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
