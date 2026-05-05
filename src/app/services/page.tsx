import PageHero from "@/components/PageHero";
import ServicesSection from "@/components/ServicesSection";

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        title="Our Services"
        backgroundImage="/images/services-bg.jpg"
      />
      <ServicesSection />
    </main>
  );
}