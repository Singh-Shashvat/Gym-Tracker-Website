import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  height: number;
  weight: number;
  goal: "bulk" | "cut" | "maintain";

  setUser: (data: Partial<UserState>) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      height: 170,
      weight: 70,
      goal: "maintain",

      setUser: (data) => set((state) => ({ ...state, ...data })),
    }),
    { name: "user-storage" }
  )
);
