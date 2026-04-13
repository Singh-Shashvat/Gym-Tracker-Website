import { useExercises } from "@/hooks/useExercise";
import { useRoutineStore } from "@/store/useRoutineStore";
import { useGetBodyParts } from "@/api/gym/useGetBodyParts";
import { useGetExerciseTypes } from "@/api/gym/useGetExerciseTypes";

interface AddExerciseModalProps {
  day: string;
  onClose: () => void;
}

export const AddExerciseModal = ({ day, onClose }: AddExerciseModalProps) => {
  const { data: bodyparts } = useGetBodyParts();
  const { data: exercisetypes } = useGetExerciseTypes();

  const {
    exercises,
    bodyPart,
    exerciseType,
    isLoading,
    setBodyPart,
    setExerciseTypes,
  } = useExercises();

  const addExercise = useRoutineStore((s) => s.addExercise);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg h-[90vh] bg-gradient-to-b from-zinc-900 to-black rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-zinc-800">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <h2 className="text-xl font-semibold text-white tracking-wide">
            Add Exercise
          </h2>

          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white text-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Filters */}
        <div className="px-5 py-4 space-y-3 bg-zinc-900/50">
          <select
            className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            value={bodyPart}
            onChange={(e) => setBodyPart(e.target.value)}
          >
            <option value="">Select Body Part</option>
            {bodyparts?.map((bp: { name: string }) => (
              <option key={bp.name} value={bp.name}>
                {bp.name}
              </option>
            ))}
          </select>

          <select
            className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            value={exerciseType}
            onChange={(e) => setExerciseTypes(e.target.value)}
          >
            <option value="">Select Type</option>
            {exercisetypes?.map((t: { name: string }) => (
              <option key={t.name} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Exercise List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 scrollbar-thin scrollbar-thumb-zinc-700">
          {isLoading ? (
            <div className="text-center text-zinc-400 mt-10">
              Loading exercises...
            </div>
          ) : exercises?.length === 0 ? (
            <div className="text-center text-zinc-500 mt-10">
              No exercises found
            </div>
          ) : (
            exercises?.map((ex) => (
              <div
                key={ex.exerciseId}
                className="flex items-center justify-between bg-zinc-800/80 border border-zinc-700 rounded-2xl p-3 hover:bg-zinc-700 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={ex.imageUrl}
                    alt={ex.name}
                    className="w-14 h-14 rounded-xl object-cover bg-zinc-700"
                  />

                  <div>
                    <p className="text-white font-medium text-sm">{ex.name}</p>
                    <p className="text-xs text-zinc-400">
                      {ex.bodyParts} • {ex.exerciseType}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    addExercise(day, ex);
                    onClose();
                  }}
                  className="px-4 py-1.5 text-sm font-medium bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition shadow-md"
                >
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
