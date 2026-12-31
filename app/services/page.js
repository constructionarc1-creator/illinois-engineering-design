import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";

import "@/styles/services.css";

export const metadata = {
  title: "Our Services | Illinois Engineering Design",
  description:
    "Explore architectural design, structural engineering, CAD drafting, BIM modeling, and technical documentation services.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesGrid />
    </main>
  );
}