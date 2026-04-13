import { useEffect, useState } from "react";
import { useRoutineStore } from "@/store/useRoutineStore";
import { useWorkoutStore } from "@/store/useGymStore";
import { AddExerciseModal } from "@/components/gym/AddExerciseModal";
import { CompletionBanner } from "@/components/gym/ComplitionBanner";
import { ExerciseCard } from "@/components/gym/ExerciseCard";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const Routine = () => {
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [open, setOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  const { routine, restDays, toggleRestDay, removeExercise } =
    useRoutineStore();

  const { workouts, createWorkout, toggleExercise } = useWorkoutStore();

  const today = new Date().toISOString().split("T")[0];
  const todayWorkout = workouts[today];

  const todaysRoutine = routine[selectedDay] || [];
  const isRestDay = restDays[selectedDay];

  useEffect(() => {
    if (todaysRoutine.length > 0 && !isRestDay && !workouts[today]) {
      createWorkout(
        today,
        todaysRoutine.map((e) => e.exerciseId)
      );
    }
  }, [selectedDay, routine, workouts, today, isRestDay]);

  const handleToggle = (id: string) => {
    const prevWorkout = useWorkoutStore.getState().workouts[today];

    const wasCompleted = prevWorkout?.exercises.every((e) => e.completed);

    toggleExercise(today, id);

    const updated = useWorkoutStore.getState().workouts[today];

    if (!updated) return;

    const isNowCompleted = updated.exercises.every((e) => e.completed);

    if (!wasCompleted && isNowCompleted) {
      setShowBanner(true);
      setTimeout(() => setShowBanner(false), 2500);
    }
  };

  return (
    <div className="space-y-5 text-white px-4 py-5 max-w-full overflow-x-hidden">
      {/* Days */}
      <div className="flex gap-2 overflow-x-auto">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-3 py-2 rounded-full text-sm transition
              ${
                selectedDay === day
                  ? "bg-blue-500 text-white"
                  : "bg-zinc-800 text-gray-300"
              }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between bg-zinc-900 border border-white/10 rounded-2xl p-4">
        <p className="text-sm text-zinc-300">Mark as Rest Day</p>

        <button
          onClick={() => toggleRestDay(selectedDay)}
          className={`w-6 h-6 rounded-md border flex items-center justify-center
            ${isRestDay ? "bg-green-500 border-green-500" : "border-zinc-500"}`}
        >
          {isRestDay && "✔"}
        </button>
      </div>

      <div className="space-y-3">
        {isRestDay ? (
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 text-center">
            😴 Rest Day
          </div>
        ) : todaysRoutine.length === 0 ? (
          <div className="text-center text-zinc-400 py-10">
            No exercises added
          </div>
        ) : (
          todaysRoutine.map((ex) => {
            const progress = todayWorkout?.exercises.find(
              (e) => e.exerciseId === ex.exerciseId
            );

            return (
              <ExerciseCard
                key={ex.exerciseId}
                ex={ex}
                completed={progress?.completed}
                onToggle={() => handleToggle(ex.exerciseId)}
                onDelete={() => {
                  if (confirm("Remove this exercise?")) {
                    removeExercise(selectedDay, ex.exerciseId);
                  }
                }}
              />
            );
          })
        )}
      </div>

      <button
        disabled={isRestDay}
        onClick={() => setOpen(true)}
        className={`fixed bottom-24 right-4 px-4 py-3 rounded-full shadow-lg
          ${
            isRestDay
              ? "bg-zinc-700 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
      >
        +
      </button>

      {open && (
        <AddExerciseModal day={selectedDay} onClose={() => setOpen(false)} />
      )}

      {showBanner && <CompletionBanner />}
    </div>
  );
};
