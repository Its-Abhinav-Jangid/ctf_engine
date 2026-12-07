import { create } from "zustand";
import { combine } from "zustand/middleware";

export const useDatabaseStorage = create(
  combine(
    { tables: {}, initialized: false },

    (set, get) => ({
      setAllObject: (DB) => {
        console.log("TABLES:", DB.tables);
        set({ tables: DB.tables, initialized: true });
      },
    }),
  ),
);
