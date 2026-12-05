import type { Property } from "@/lib/properties";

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
  const response = await fetch(path, {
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
