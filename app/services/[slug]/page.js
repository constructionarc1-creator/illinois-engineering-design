import { notFound } from "next/navigation";
import { services } from "@/data/services";
import ServiceDetail from "@/components/services/ServiceDetail";

import "@/styles/services.css";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Illinois Engineering Design",
    };
  }

  return {
    title: `${service.title} | Illinois Engineering Design`,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetail service={service} />;
}