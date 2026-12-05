"use client";

import { createContext, useContext } from "react";
import type { Property } from "@/lib/properties";

export interface RentoraContextValue {
  properties: Property[];
  propertiesLoading: boolean;
  refreshProperties: () => Promise<void>;
  savedIds: string[];
  savedCount: number;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  savedOpen: boolean;
  setSavedOpen: (open: boolean) => void;
}

export const RentoraContext = createContext<RentoraContextValue | null>(null);

export function useRentora() {
  const context = useContext(RentoraContext);

  if (!context) {
    throw new Error("useRentora must be used within a RentoraProvider");
  }

  return context;
}
