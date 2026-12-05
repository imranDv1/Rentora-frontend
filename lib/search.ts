import type { Property } from "@/lib/properties";

export type PriceRange = "any" | "under-3000" | "between-3000-6000" | "over-6000";

export interface SearchFilters {
  location: string;
  type: string;
  price: PriceRange;
  moveIn: string;
}

export const emptySearch: SearchFilters = {
  location: "",
  type: "any",
  price: "any",
  moveIn: "",
};

export const priceOptions: { value: PriceRange; label: string }[] = [
  { value: "any", label: "Any price" },
  { value: "under-3000", label: "Under $3,000" },
  { value: "between-3000-6000", label: "$3,000 – $6,000" },
  { value: "over-6000", label: "$6,000 and above" },
];

export const propertyTypeOptions = [
  { value: "any", label: "Any type" },
  { value: "House", label: "House" },
  { value: "Villa", label: "Villa" },
  { value: "Apartment", label: "Apartment" },
];

export function priceRangeLabel(value: PriceRange) {
  return priceOptions.find((option) => option.value === value)?.label ?? "";
}

export function matchesFilters(property: Property, filters: SearchFilters) {
  const query = filters.location.trim().toLowerCase();

  if (query) {
    const haystack = [
      property.title,
      property.location.neighborhood,
      property.location.city,
      property.location.state,
      property.location.address,
      property.type,
    ]
      .join(" ")
      .toLowerCase();

    if (!haystack.includes(query)) return false;
  }

  if (filters.type !== "any" && property.type !== filters.type) {
    return false;
  }

  switch (filters.price) {
    case "under-3000":
      if (property.price >= 3000) return false;
      break;
    case "between-3000-6000":
      if (property.price < 3000 || property.price > 6000) return false;
      break;
    case "over-6000":
      if (property.price <= 6000) return false;
      break;
    default:
      break;
  }

  return true;
}

export type SearchEventDetail = SearchFilters;
