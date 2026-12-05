import type { Metadata } from "next";
import { PropertyPageClient } from "@/components/property/property-page-client";
import { formatPrice, getProperty, properties } from "@/lib/properties";

export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) {
    return {
      title: "Property — Rentora",
      description: "Browse rental homes curated by Rentora.",
    };
  }

  const title = `${property.title} in ${property.location.city} — Rentora`;
  const description = `${property.type} for rent in ${property.location.neighborhood}, ${property.location.city}. ${property.beds} beds, ${property.baths} baths, ${property.area} m². ${formatPrice(property.price)}/month.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: property.images[0] ? [{ url: property.images[0] }] : [],
    },
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;

  // Known seed slugs are prerendered with data; admin-created slugs load the
  // listing client-side from the API.
  return (
    <PropertyPageClient slug={slug} initialProperty={getProperty(slug)} />
  );
}
