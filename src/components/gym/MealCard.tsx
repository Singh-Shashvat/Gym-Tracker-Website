import type { MealProps } from "@/types/Gym.type";

export const MealCard = ({ meal }: MealProps) => {
  return (
    <div className="group rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
      <div className="relative">
        <img
          src={meal.image}
          className="h-32 w-full object-cover group-hover:scale-110 transition"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
      </div>

      <div className="p-3">
        <p className="font-semibold text-sm">{meal.name}</p>
        <p className="text-xs text-zinc-400">{meal.calories} kcal</p>

        <div className="flex justify-between text-[10px] text-zinc-400">
          <span>P: {meal.protein}</span>
          <span>C: {meal.carbs}</span>
          <span>F: {meal.fat}</span>
        </div>
      </div>
    </div>
  );
};
