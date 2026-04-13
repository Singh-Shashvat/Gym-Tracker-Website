import { create } from "zustand";
import type { IExercise } from "@/types/Gym.type";

type Routine = Record<string, IExercise[]>;

interface RoutineStore {
  routine: Routine;
  restDays: Record<string, boolean>;

  addExercise: (day: string, exercise: IExercise) => void;
  removeExercise: (day: string, exerciseId: string) => void;

  toggleRestDay: (day: string) => void;
}

export const useRoutineStore = create<RoutineStore>((set) => ({
  routine: {},
  restDays: {},

  addExercise: (day, exercise) =>
    set((state) => ({
      routine: {
        ...state.routine,
        [day]: [...(state.routine[day] || []), exercise],
      },
    })),

  removeExercise: (day, exerciseId) =>
    set((state) => ({
      routine: {
        ...state.routine,
        [day]: state.routine[day]?.filter((e) => e.exerciseId !== exerciseId),
      },
    })),

  toggleRestDay: (day) =>
    set((state) => ({
      restDays: {
        ...state.restDays,
        [day]: !state.restDays[day],
      },
    })),
}));
