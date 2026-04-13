import { Trash2 } from "lucide-react";
import type { IExercise } from "@/types/Gym.type";

interface ExerciseCardProps {
  ex: IExercise;
  completed?: boolean;
  onToggle: () => void;
  onDelete?: () => void;
}

export const ExerciseCard = ({
  ex,
  completed = false,
  onToggle,
  onDelete,
}: ExerciseCardProps) => {
  return (
    <div className="group bg-zinc-900 border border-white/10 p-4 rounded-2xl flex justify-between items-center hover:border-white/20 transition-all">
      <div className="flex gap-3 items-center">
        <img src={ex.imageUrl} className="w-12 h-12 rounded-lg object-cover" />

        <div>
          <p className="text-sm font-medium">{ex.name}</p>
          <p className="text-xs text-zinc-400">{ex.exerciseType}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {onDelete && (
          <button
            onClick={onDelete}
            className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition text-red-400 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        )}

        <button
          onClick={onToggle}
          className={`w-6 h-6 rounded-md border flex items-center justify-center transition
            ${completed ? "bg-green-500 border-green-500" : "border-zinc-500"}`}
        >
          {completed && "✔"}
        </button>
      </div>
    </div>
  );
};
