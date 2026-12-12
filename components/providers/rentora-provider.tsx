"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addFavorite,
  becomeLandlord,
  fetchFavorites,
  fetchProperties,
  removeFavorite,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { properties as seedProperties, type Property } from "@/lib/properties";
import {
  RentoraContext,
  type RentoraContextValue,
} from "@/components/providers/rentora-context";

const GUEST_FAVORITES_KEY = "rentora_saved_ids";

function readGuestFavorites(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(GUEST_FAVORITES_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];

    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

function writeGuestFavorites(ids: string[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(GUEST_FAVORITES_KEY, JSON.stringify(ids));
}

export function RentoraProvider({ children }: { children: ReactNode }) {
  const {
    data: session,
    isPending: sessionPending,
    refetch: refetchSession,
  } = authClient.useSession();
  const userId = session?.user?.id;
  const userRole = (session?.user as { role?: string | null } | undefined)?.role;

  const [properties, setProperties] = useState<Property[]>(seedProperties);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedOpen, setSavedOpen] = useState(false);

  const refreshProperties = useCallback(async () => {
    try {
      const data = await fetchProperties();

      if (Array.isArray(data)) {
        setProperties(data);
      }
    } catch (error) {
      console.error("Could not load listings", error);
    } finally {
      setPropertiesLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await refreshProperties();
    })();
  }, [refreshProperties]);

  // A landlord role chosen at Google signup is applied once the session lands.
  useEffect(() => {
    if (sessionPending || !userId || userRole !== "user") return;

    let pendingRole: string | null = null;
    try {
      pendingRole = window.localStorage.getItem("rentora_pending_role");
    } catch {
      return;
    }

    if (pendingRole !== "landlord") return;

    try {
      window.localStorage.removeItem("rentora_pending_role");
    } catch {
      // Ignore storage failures.
    }

    void becomeLandlord()
      .then(() => refetchSession())
      .catch(() => undefined);
  }, [sessionPending, userId, userRole, refetchSession]);

  useEffect(() => {
    if (sessionPending) return;

    let active = true;

    async function syncFavorites() {
      if (!userId) {
        if (active) setSavedIds(readGuestFavorites());
        return;
      }

      // Bring anything saved while signed out into the account once.
      const guestFavorites = readGuestFavorites();

      if (guestFavorites.length > 0) {
        await Promise.allSettled(
          guestFavorites.map((propertyId) => addFavorite(propertyId)),
        );
        writeGuestFavorites([]);
      }

      try {
        const data = await fetchFavorites();
        if (active) setSavedIds(data.ids);
      } catch (error) {
        console.error("Could not load favorites", error);
        if (active) setSavedIds([]);
      }
    }

    void syncFavorites();

    return () => {
      active = false;
    };
  }, [userId, sessionPending]);

  const toggleSaved = useCallback(
    (id: string) => {
      const isSaved = savedIds.includes(id);
      const next = isSaved
        ? savedIds.filter((savedId) => savedId !== id)
        : [...savedIds, id];

      setSavedIds(next);

      if (!userId) {
        writeGuestFavorites(next);
        return;
      }

      const request = isSaved ? removeFavorite(id) : addFavorite(id);

      request.catch(() => {
        setSavedIds((current) => {
          const has = current.includes(id);

          if (isSaved && !has) return [...current, id];
          if (!isSaved && has) return current.filter((value) => value !== id);
          return current;
        });
      });
    },
    [savedIds, userId],
  );

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const value = useMemo<RentoraContextValue>(
    () => ({
      properties,
      propertiesLoading,
      refreshProperties,
      savedIds,
      savedCount: savedIds.length,
      isSaved,
      toggleSaved,
      savedOpen,
      setSavedOpen,
    }),
    [
      properties,
      propertiesLoading,
      refreshProperties,
      savedIds,
      isSaved,
      toggleSaved,
      savedOpen,
    ],
  );

  return (
    <RentoraContext.Provider value={value}>{children}</RentoraContext.Provider>
  );
}
