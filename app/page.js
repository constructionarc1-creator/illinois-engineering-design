
import HomeHero from "@/components/home/HomeHero";
import CompanyIntroduction from "@/components/home/CompanyIntroduction";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import OurApproach from "@/components/home/OurApproach";
import LatestInsights from "@/components/home/LatestInsights";
import ConsultationCTA from "@/components/home/ConsultationCTA";
import "@/styles/home.css";

export const metadata = {
  title: "Architectural & Engineering Design Solutions",
  description:
    "Explore architectural design, engineering solutions, CAD drafting, BIM modeling, and technical documentation from Illinois Engineering Design.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <HomeHero />
      <CompanyIntroduction />
      <ServicesOverview />
      <FeaturedProjects />
      <OurApproach />
      <LatestInsights />
      <ConsultationCTA />
    </main>
  );
}
