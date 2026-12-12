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

export type RentalRequestInput = {
  propertyId: string;
  name: string;
  email: string;
  phone?: string;
  moveInDate: string;
  leaseLength: string;
  note?: string;
};

export type RentalRequestStatus =
  | "pending"
  | "contacted"
  | "approved"
  | "closed";

export type RentalRequest = {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userId?: string | null;
  requesterImage?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  moveInDate: string;
  leaseLength: string;
  monthlyRent: number;
  status: RentalRequestStatus;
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

export type AdminRequestSummary = {
  propertyId: string;
  propertyTitle: string;
  propertyStatus: "pending" | "published";
  coverImage?: string | null;
  total: number;
  pending: number;
  contacted: number;
  approved: number;
  closed: number;
};

export function fetchAdminRequestSummary() {
  return request<AdminRequestSummary[]>("/api/admin/requests", {
    cache: "no-store",
  });
}

export function fetchLandlordRequests() {
  return request<RentalRequest[]>("/api/landlord/requests", {
    cache: "no-store",
  });
}

export function updateLandlordRequestStatus(
  id: string,
  status: RentalRequestStatus,
) {
  return request<RentalRequest>(
    `/api/landlord/requests/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
}

// Landlord (rental) account

export function becomeLandlord() {
  return request<{ role: string }>("/api/profile/role", {
    method: "POST",
    body: JSON.stringify({ confirm: true }),
  });
}

export function fetchLandlordProperties() {
  return request<Property[]>("/api/landlord/properties", { cache: "no-store" });
}

export function submitLandlordProperty(input: PropertyInput) {
  return request<Property>("/api/landlord/properties", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateLandlordProperty(id: string, input: Partial<PropertyInput>) {
  return request<Property>(`/api/landlord/properties/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function deleteLandlordProperty(id: string) {
  return request<{ deleted: boolean; id: string }>(
    `/api/landlord/properties/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}

export function uploadLandlordImage(file: File) {
  const body = new FormData();
  body.append("file", file);
  return request<{ url: string; key: string }>("/api/landlord/upload", {
    method: "POST",
    body,
  });
}

// Profiles

export type Profile = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
  bio?: string | null;
  phone?: string | null;
  location?: string | null;
  createdAt: string;
};

export type ProfileStats = {
  published: number;
  pending: number;
  requests: number;
};

export type ProfileResponse = {
  profile: Profile;
  stats: ProfileStats;
};

export type ProfileInput = {
  name?: string;
  bio?: string | null;
  phone?: string | null;
  location?: string | null;
  image?: string | null;
};

export function fetchProfile() {
  return request<ProfileResponse>("/api/profile", { cache: "no-store" });
}

export function updateProfile(input: ProfileInput) {
  return request<ProfileResponse>("/api/profile", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function uploadProfileImage(file: File) {
  const body = new FormData();
  body.append("file", file);
  return request<{ url: string; key: string }>("/api/profile/upload", {
    method: "POST",
    body,
  });
}

export type PublicLandlord = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  bio?: string | null;
  phone?: string | null;
  location?: string | null;
  role?: string | null;
  createdAt: string;
  verified: boolean;
};

export type PublicLandlordResponse = {
  landlord: PublicLandlord;
  stats: { published: number };
  properties: Property[];
};

export function fetchPublicLandlord(idOrEmail: string) {
  return request<PublicLandlordResponse>(
    `/api/landlords/${encodeURIComponent(idOrEmail)}`,
    { cache: "no-store" },
  );
}

// In-app notifications

export type RentoraNotification = {
  id: string;
  email: string;
  type:
    | "property_approved"
    | "property_removed"
    | "property_submitted"
    | "request_received"
    | "request_status";
  title: string;
  message: string;
  propertyId?: string | null;
  propertyTitle: string;
  readAt?: string | null;
  createdAt: string;
};

export type NotificationsResponse = {
  notifications: RentoraNotification[];
  unreadCount: number;
};

export function fetchNotifications() {
  return request<NotificationsResponse>("/api/notifications", {
    cache: "no-store",
  });
}

export function markNotificationRead(id: string) {
  return request<RentoraNotification | { ok: true }>("/api/notifications", {
    method: "PATCH",
    body: JSON.stringify({ id }),
  });
}

export function markAllNotificationsRead() {
  return request<{ ok: true }>("/api/notifications", {
    method: "PATCH",
    body: JSON.stringify({}),
  });
}
