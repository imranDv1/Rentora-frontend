import type { Property } from "@/lib/properties";

const backendUrl = "https://rentora-api.uffmink.workers.dev";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ErrorBody = { error?: string; message?: string } | null;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const isFormData = init?.body instanceof FormData;
  const url = `${backendUrl}${path}`;
  const response = await fetch(url, {
    credentials: "include",
    ...init,
    headers: {
      ...(init?.body && !isFormData ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ErrorBody;
    throw new ApiError(
      response.status,
      body?.error ?? body?.message ?? "Request failed. Please try again.",
    );
  }

  if (response.status === 204) return undefined as T;

  return (await response.json()) as T;
}

export function fetchProperties() {
  return request<Property[]>("/api/properties", { cache: "no-store" });
}

export function fetchProperty(id: string) {
  return request<Property>(`/api/properties/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
}

export type FavoritesResponse = {
  ids: string[];
  properties: Property[];
};

export function fetchFavorites() {
  return request<FavoritesResponse>("/api/favorites", { cache: "no-store" });
}

export function addFavorite(propertyId: string) {
  return request<{ saved: boolean }>("/api/favorites", {
    method: "POST",
    body: JSON.stringify({ propertyId }),
  });
}

export function removeFavorite(propertyId: string) {
  return request<{ saved: boolean }>(
    `/api/favorites/${encodeURIComponent(propertyId)}`,
    { method: "DELETE" },
  );
}

export type PropertyInput = Omit<Property, "id">;

export function createProperty(input: PropertyInput) {
  return request<Property>("/api/admin/properties", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateProperty(id: string, input: Partial<PropertyInput>) {
  return request<Property>(`/api/admin/properties/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function deleteProperty(id: string) {
  return request<{ deleted: boolean; id: string }>(
    `/api/admin/properties/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}

export function fetchAdminStatus() {
  return request<{ authenticated: boolean; isAdmin: boolean }>(
    "/api/admin/status",
    { cache: "no-store" },
  );
}

export function fetchAdminProperties() {
  return request<Property[]>("/api/admin/properties", { cache: "no-store" });
}

export function uploadPropertyImage(file: File) {
  const body = new FormData();
  body.append("file", file);

  return request<{ url: string; key: string }>("/api/admin/upload", {
    method: "POST",
    body,
  });
}

export type RentalRequestInput = {
  propertyId: string;
  name: string;
  email: string;
  phone?: string;
  moveInDate: string;
  leaseLength: string;
  note?: string;
};

export type RentalRequest = {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userId?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  moveInDate: string;
  leaseLength: string;
  monthlyRent: number;
  status: "pending" | "contacted" | "approved" | "closed";
  note?: string | null;
  createdAt: string;
  updatedAt?: string;
};

export function createRentalRequest(input: RentalRequestInput) {
  return request<RentalRequest>("/api/requests", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function fetchAdminRentalRequests() {
  return request<RentalRequest[]>("/api/admin/requests", { cache: "no-store" });
}

export function updateRentalRequestStatus(id: string, status: RentalRequest["status"]) {
  return request<RentalRequest>(`/api/admin/requests/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
