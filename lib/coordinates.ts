export type Coordinates = { lat: number; lng: number };

function isLat(value: number) {
  return Number.isFinite(value) && Math.abs(value) <= 90;
}

function isLng(value: number) {
  return Number.isFinite(value) && Math.abs(value) <= 180;
}

function decimalFromParts(deg: number, min: number, sec: number) {
  const magnitude = Math.abs(deg) + min / 60 + sec / 3600;
  return deg < 0 ? -magnitude : magnitude;
}

// One DMS chunk such as: 2°03'02.5"N  or  45 19 19.2 E
const DMS_REGEX =
  /(-?\d+(?:\.\d+)?)\s*[°ºd]?\s*(?:(\d+(?:\.\d+)?)\s*['’′m]?\s*)?(?:(\d+(?:\.\d+)?)\s*(?:"|”|“|″|''|s)?\s*)?([NSEW])/gi;

/**
 * Parse a coordinate string into decimal degrees. Accepts:
 *  - Decimal pair: "2.050694, 45.322"
 *  - DMS pair:     2°03'02.5"N 45°19'19.2"E
 *  - DMS spacing:  2 03 02.5 N 45 19 19.2 E
 * Returns `{ lat, lng }` or `null` when it can't be parsed.
 */
export function parseCoordinates(input: string): Coordinates | null {
  const text = (input ?? "").trim();
  if (!text) return null;

  // 1) Simple decimal pair (comma, space, or slash separated).
  if (!/[NSEW]/i.test(text)) {
    const decimalPair = text.match(
      /^(-?\d+(?:\.\d+)?)\s*[,;\s/]+\s*(-?\d+(?:\.\d+)?)$/,
    );
    if (decimalPair) {
      const lat = Number(decimalPair[1]);
      const lng = Number(decimalPair[2]);
      if (isLat(lat) && isLng(lng)) return { lat, lng };
    }
  }

  // 2) Hemisphere-tagged DMS chunks.
  const chunks = [...text.matchAll(DMS_REGEX)];
  if (chunks.length >= 2) {
    let lat: number | null = null;
    let lng: number | null = null;

    for (const chunk of chunks) {
      const deg = Number(chunk[1]);
      const min = chunk[2] ? Number(chunk[2]) : 0;
      const sec = chunk[3] ? Number(chunk[3]) : 0;
      const hemi = chunk[4].toUpperCase();
      let value = decimalFromParts(deg, min, sec);

      if (hemi === "S" || hemi === "W") value = -Math.abs(value);
      if (hemi === "N" || hemi === "S") lat = value;
      if (hemi === "E" || hemi === "W") lng = value;
    }

    if (lat != null && lng != null && isLat(lat) && isLng(lng)) {
      return { lat, lng };
    }
  }

  return null;
}

/** Format a coordinate pair as decimal degrees, e.g. "2.050694, 45.322". */
export function formatCoordinates(lat: number, lng: number) {
  return `${Number(lat.toFixed(6))}, ${Number(lng.toFixed(6))}`;
}
