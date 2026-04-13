import { create } from "zustand";
import { persist } from "zustand/middleware";

type ExerciseProgress = {
  exerciseId: string;
  completed: boolean;
};

type DayWorkout = {
  date: string;
  exercises: ExerciseProgress[];
  completed: boolean;
};

interface WorkoutState {
  workouts: Record<string, DayWorkout>;
  streak: number;
  lastCompletedDate: string | null;

  createWorkout: (date: string, exerciseIds: string[]) => void;
  toggleExercise: (date: string, exerciseId: string) => void;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      workouts: {},
      streak: 0,
      lastCompletedDate: null,

      createWorkout: (date, exerciseIds) => {
        const workouts = get().workouts;

        if (workouts[date]) return; // already exists

        workouts[date] = {
          date,
          exercises: exerciseIds.map((id) => ({
            exerciseId: id,
            completed: false,
          })),
          completed: false,
        };

        set({ workouts });
      },

      toggleExercise: (date, exerciseId) => {
        const workouts = { ...get().workouts };
        const day = workouts[date];
        if (!day) return;

        day.exercises = day.exercises.map((ex) =>
          ex.exerciseId === exerciseId
            ? { ...ex, completed: !ex.completed }
            : ex
        );

        const allDone = day.exercises.every((e) => e.completed);

        if (allDone && !day.completed) {
          day.completed = true;

          const { lastCompletedDate, streak } = get();
          const today = new Date(date);
          const last = lastCompletedDate ? new Date(lastCompletedDate) : null;

          let newStreak = streak;

          if (last) {
            const diff =
              (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);

            if (diff === 1) newStreak += 1;
            else if (diff > 1) newStreak = 1;
          } else newStreak = 1;

          set({
            streak: newStreak,
            lastCompletedDate: date,
          });
        }

        set({ workouts });
      },
    }),
    { name: "workout-storage" }
  )
);
