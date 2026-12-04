import { describe, expect, it } from "vitest";
import { FAVORITES_STORAGE_KEY, parseFavorites, readFavorites, saveFavorites, toggleFavorite } from "@/lib/favorites";

describe("Visitor favorites", () => {
  it("saves a selected dhikr and reads it back for a later visit", () => {
    const data = new Map<string, string>();
    const storage = {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => { data.set(key, value); },
    };
    saveFavorites(storage, toggleFavorite([], "dhikr-1"));
    expect(data.has(FAVORITES_STORAGE_KEY)).toBe(true);
    expect(readFavorites(storage, ["dhikr-1", "dhikr-2"])).toEqual(["dhikr-1"]);
  });

  it("removes an existing favorite without removing the others", () => {
    expect(toggleFavorite(["dhikr-1", "dhikr-2"], "dhikr-1")).toEqual(["dhikr-2"]);
  });

  it("accepts only known unique ids from stored data", () => {
    expect(parseFavorites('["dhikr-1", "dhikr-1", "unknown", 3]', ["dhikr-1"])).toEqual(["dhikr-1"]);
  });

  it("handles corrupt or missing saved data", () => {
    expect(parseFavorites("not json", ["dhikr-1"])).toEqual([]);
    expect(parseFavorites(null, ["dhikr-1"])).toEqual([]);
    expect(parseFavorites('{"dhikr-1":true}', ["dhikr-1"])).toEqual([]);
  });
});