import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

export const useCount = create(
  devtools(
    persist(
      (set) => ({
        count: 0,
        incCount: async (num) => {
          const promise = new Promise((resolve) => setTimeout(resolve, 2000));
          await promise;
          set((state) => ({ count: state.count + num }));
        },
      }),
      { name: "incCount" } // <-- storage key in localStorage
    )
  )
);
