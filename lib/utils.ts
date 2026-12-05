export { cn } from "cn";

export function initialsFor(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.split("@")[0] || "R";

  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
