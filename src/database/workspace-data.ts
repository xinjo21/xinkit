import { database } from "./database";

const historyLimit = 100;

export function getFavorites() {
  return database.favorites.toArray();
}

export function getVisitHistory() {
  return database.visits.orderBy("visitedAt").reverse().toArray();
}

export async function toggleFavorite(path: string) {
  await database.transaction("rw", database.favorites, async () => {
    if (await database.favorites.get(path)) {
      await database.favorites.delete(path);
    } else {
      await database.favorites.add({ path });
    }
  });
}

export async function recordUtilityVisit(path: string) {
  await database.transaction("rw", database.visits, async () => {
    await database.visits.add({ path, visitedAt: Date.now() });
    const oldVisits = await database.visits
      .orderBy("visitedAt")
      .reverse()
      .offset(historyLimit)
      .primaryKeys();
    await database.visits.bulkDelete(oldVisits);
  });
}

export async function clearHistory() {
  await database.visits.clear();
}

export async function clearFavorites() {
  await database.favorites.clear();
}

export async function savePreference(key: string, value: string | boolean) {
  await database.preferences.put({ key, value });
}
