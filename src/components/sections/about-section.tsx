import { Mountain, Compass, Sparkles, TreePine } from "lucide-react";

import { Container } from "@/components/layout/container";
import { PlaceholderImage } from "@/components/ui/placeholder-image";

const highlights = [
  {
    icon: Mountain,
    title: "Cavernas monumentais",
    text: "O Parque Estadual de Terra Ronca abriga algumas das maiores cavernas da América do Sul, como São Mateus e Terra Ronca I.",
  },
  {
    icon: Compass,
    title: "Base estratégica",
    text: "Hospede-se perto dos principais acessos e saia cedo para as trilhas e passeios com guias da região.",
  },
  {
    icon: TreePine,
    title: "Natureza preservada",
    text: "Rios de águas cristalinas, cerrado exuberante e cachoeiras a poucos minutos do hotel.",
  },
  {
    icon: Sparkles,
    title: "Experiência regional",
    text: "Café da manhã com sabores locais e uma equipe que conhece a região para orientar o seu roteiro.",
  },
];

export function AboutSection() {
  return (
    <section
      id="terra-ronca"
      className="border-y border-border bg-secondary/40 py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Sobre a região
            </span>
            <h2 className="text-balance font-serif text-3xl font-semibold sm:text-4xl">
              Sua porta de entrada para Terra Ronca
            </h2>
            <p className="text-muted-foreground sm:text-lg">
              O Hotel Portal Terra Ronca é um hotel simples, pequeno e
              aconchegante, com apenas 8 quartos. A proposta é direta: você
              descansa bem, toma um bom café da manhã incluso e parte para
              conhecer as cavernas com tranquilidade.
            </p>
            <p className="text-muted-foreground">
              Localizado em Guarani de Goiás, é uma ótima opção de hospedagem na
              cidade para quem vai explorar Terra Ronca — simples e bem cuidada,
              com quartos confortáveis, bem equipados e perto das cavernas,
              trilhas e rios da região.
            </p>

            <div className="grid gap-5 pt-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-serif text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mosaico de imagens */}
          <div className="grid grid-cols-2 gap-4">
            <PlaceholderImage
              label="Cavernas"
              icon={Mountain}
              gradient="from-[#0f1b35] via-[#13223f] to-[#0a1326]"
              className="aspect-[3/4] row-span-2"
            />
            <PlaceholderImage
              label="Rios"
              icon={TreePine}
              gradient="from-[#7e1f29] via-[#9f2a30] to-[#5c151d]"
              className="aspect-square"
            />
            <PlaceholderImage
              label="Trilhas"
              icon={Compass}
              gradient="from-slate-600 via-slate-700 to-slate-900"
              className="aspect-square"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
