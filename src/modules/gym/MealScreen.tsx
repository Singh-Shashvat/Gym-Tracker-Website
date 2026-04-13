import { SectionHeader } from "@/components/gym/SectionHeader";
import { SelectableButton } from "@/components/gym/SelectableButton";
import { MealCard } from "@/components/gym/MealCard";
import { useMealStore } from "@/store/useMealStore";
import { useState } from "react";

type Goal = "bulk" | "cut" | "maintain";
type Filter = "all" | "veg" | "non-veg";

export const Meals = () => {
  const { meals, goal, setGoal } = useMealStore();

  const [filter, setFilter] = useState<Filter>("all");

  const filtered = meals.filter(
    (m) => m.goal === goal && (filter === "all" || m.type === filter)
  );

  return (
    <div className="space-y-6 text-white">
      <SectionHeader title="Meals 🍽️" subtitle="Fuel your body intelligently" />

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-around gap-4">
        <div className="flex gap-2">
          {(["bulk", "cut", "maintain"] as Goal[]).map((g) => (
            <SelectableButton
              key={g}
              active={goal === g}
              onClick={() => setGoal(g)} // ✅ no "any"
            >
              {g}
            </SelectableButton>
          ))}
        </div>

        <div className="flex gap-2">
          {(["all", "veg", "non-veg"] as Filter[]).map((f) => (
            <SelectableButton
              key={f}
              active={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </SelectableButton>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
};
