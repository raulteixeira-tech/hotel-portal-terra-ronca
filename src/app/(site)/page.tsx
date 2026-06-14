import { Hero } from "@/components/sections/hero";
import { Container } from "@/components/layout/container";
import { BookingSearchBar } from "@/components/booking/booking-search-bar";
import { RoomsSection } from "@/components/sections/rooms-section";
import { AboutSection } from "@/components/sections/about-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { LocationSection } from "@/components/sections/location-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Barra de busca: no fluxo, puxada levemente sobre o hero (mobile-safe) */}
      <Container className="relative z-10 -mt-8 sm:-mt-10">
        <BookingSearchBar />
      </Container>
      <RoomsSection limit={3} />
      <AboutSection />
      <GallerySection />
      <ReviewsSection />
      <LocationSection />
      <CtaSection />
    </>
  );
}
