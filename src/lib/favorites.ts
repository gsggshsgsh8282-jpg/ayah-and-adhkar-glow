export const FAVORITES_STORAGE_KEY = "dhikr-favorites-v1";

export function parseFavorites(raw: string | null, validIds: readonly string[]): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && validIds.includes(id)))];
  } catch {
    return [];
  }
}

export function toggleFavorite(favorites: readonly string[], id: string): string[] {
  return favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
}

export function readFavorites(storage: Pick<Storage, "getItem">, validIds: readonly string[]) {
  return parseFavorites(storage.getItem(FAVORITES_STORAGE_KEY), validIds);
}

export function saveFavorites(storage: Pick<Storage, "setItem">, favorites: readonly string[]) {
  storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
}