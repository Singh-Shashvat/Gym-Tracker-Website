import { useUserStore } from "@/store/useUserStore";
import { calculateBMI } from "@/utils/CalculateBMI";
import { Dumbbell, Weight, Target } from "lucide-react";

type Goal = "bulk" | "cut" | "maintain";

export const Profile = () => {
  const { height, weight, goal, setUser } = useUserStore();

  const { bmi, status } = calculateBMI(weight, height);

  const getBmiPosition = () => {
    const min = 10;
    const max = 40;
    const clamped = Math.min(Math.max(bmi, min), max);
    return ((clamped - min) / (max - min)) * 100;
  };

  const bmiColor =
    status === "Normal"
      ? "text-green-400"
      : status === "Overweight"
        ? "text-yellow-400"
        : status === "Underweight"
          ? "text-blue-400"
          : "text-red-400";

  return (
    <div className="space-y-6 text-white px-4 py-5">
      <div>
        <h1 className="text-3xl font-semibold">Profile ⚙️</h1>
        <p className="text-zinc-400 text-sm">Customize your fitness journey</p>
      </div>

      <div className="bg-zinc-900/80 border border-white/10 p-5 rounded-2xl space-y-2 shadow-sm">
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <Dumbbell size={14} />
          Height (cm)
        </div>

        <input
          type="number"
          value={height}
          onChange={(e) => setUser({ height: Number(e.target.value) })}
          className="w-full bg-zinc-800 border border-white/10 focus:border-blue-500 outline-none p-3 rounded-xl text-sm"
        />
      </div>

      <div className="bg-zinc-900/80 border border-white/10 p-5 rounded-2xl space-y-2 shadow-sm">
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <Weight size={14} />
          Weight (kg)
        </div>

        <input
          type="number"
          value={weight}
          onChange={(e) => setUser({ weight: Number(e.target.value) })}
          className="w-full bg-zinc-800 border border-white/10 focus:border-blue-500 outline-none p-3 rounded-xl text-sm"
        />
      </div>

      <div className="bg-zinc-900/80 border border-white/10 p-5 rounded-2xl space-y-3 shadow-sm">
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <Target size={14} />
          Your Goal
        </div>

        <div className="flex gap-2">
          {(["bulk", "cut", "maintain"] as Goal[]).map((g) => (
            <button
              key={g}
              onClick={() => setUser({ goal: g })}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-200 active:scale-95
                ${
                  goal === g
                    ? "bg-blue-500 text-white shadow-md"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900/80 border border-white/10 p-5 rounded-2xl space-y-4 shadow-sm">
        <p className="text-zinc-400 text-sm">BMI</p>

        <div className="flex items-end justify-center">
          <p className="text-3xl font-bold">{bmi}</p>
          <p className={`text-sm ${bmiColor}`}>{status}</p>
        </div>

        <div className="relative">
          <div className="h-2 rounded-full bg-linear-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500" />

          <div
            className="absolute top-1/2 -translate-y-1/2"
            style={{ left: `${getBmiPosition()}%` }}
          >
            <div className="w-4 h-4 bg-white rounded-full shadow-md border border-black" />
          </div>
        </div>

        <div className="flex justify-between text-[10px] text-zinc-500">
          <span>Under</span>
          <span>Normal</span>
          <span>Over</span>
          <span>Obese</span>
        </div>
      </div>
    </div>
  );
};
