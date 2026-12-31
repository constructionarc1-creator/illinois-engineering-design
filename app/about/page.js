import AboutHero from "@/components/about/AboutHero";
import CompanyIntroduction from "@/components/about/CompanyIntroduction";
import OurApproach from "@/components/about/OurApproach";
import OurValues from "@/components/about/OurValues";

import "@/styles/about.css";

export const metadata = {
  title: "About Us | Illinois Engineering Design",
  description:
    "Learn about Illinois Engineering Design, our design philosophy, engineering approach, and commitment to thoughtful technical solutions.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <CompanyIntroduction />
      <OurApproach />
      <OurValues />
    </main>
  );
}