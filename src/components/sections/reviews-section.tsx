import { Star, Quote } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SectionHeading } from "@/components/sections/section-heading";
import { reviews, hasReviews } from "@/data/reviews";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex" aria-label={`${rating} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating ? "size-4 fill-accent text-accent" : "size-4 text-muted"
          }
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      className="border-y border-border bg-secondary/40 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Avaliações"
          title="O que dizem nossos hóspedes"
          subtitle={
            hasReviews
              ? undefined
              : "Estamos começando a receber hóspedes. Depoimentos em breve."
          }
        />

        {hasReviews ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="space-y-4 pt-6">
                  <Quote className="size-7 text-primary/20" />
                  <Stars rating={review.rating} />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    “{review.comment}”
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <Avatar>
                      <AvatarFallback>{initials(review.author)}</AvatarFallback>
                    </Avatar>
                    <div className="leading-tight">
                      <p className="text-sm font-medium">{review.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mx-auto mt-12 max-w-xl border-dashed">
            <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Quote className="size-7" />
              </span>
              <h3 className="font-serif text-xl font-semibold">
                Depoimentos em breve
              </h3>
              <p className="max-w-md text-sm text-muted-foreground">
                Assim que recebermos as primeiras avaliações reais de hóspedes,
                elas aparecerão aqui.
              </p>
            </CardContent>
          </Card>
        )}
      </Container>
    </section>
  );
}
