import Dexie, { type EntityTable } from "dexie";

export type FavoriteRecord = {
  path: string;
};

export type VisitRecord = {
  id?: number;
  path: string;
  visitedAt: number;
};

export type PreferenceRecord = {
  key: string;
  value: string | boolean;
};

class XinKitDatabase extends Dexie {
  favorites!: EntityTable<FavoriteRecord, "path">;
  visits!: EntityTable<VisitRecord, "id">;
  preferences!: EntityTable<PreferenceRecord, "key">;

  constructor() {
    super("xinkit");
    this.version(1).stores({
      favorites: "path",
      visits: "++id, path, visitedAt",
      preferences: "key",
    });
  }
}

export const database = new XinKitDatabase();
