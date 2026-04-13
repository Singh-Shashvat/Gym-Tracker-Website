import { SectionHeader } from "@/components/gym/SectionHeader";
import { MetricCard } from "@/components/gym/MetricCard";
import { ChartCard } from "@/components/gym/ChartCard";
import { useWorkoutStore } from "@/store/useGymStore";
import { useUserStore } from "@/store/useUserStore";
import { calculateBMI } from "@/utils/CalculateBMI";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";
import { weightData, workoutData } from "@/api/gym/Constent/ChartConstent";

export const Dashboard = () => {
  const { streak } = useWorkoutStore();
  const { weight, height } = useUserStore();
  const { bmi, status } = calculateBMI(weight, height);

  return (
    <div className="space-y-6 px-4 py-6 text-white">
      <SectionHeader
        title="Welcome Back 👋"
        subtitle="Stay consistent, stay strong 💪"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4">
        <MetricCard label="🔥 Streak" value={streak} />
        <MetricCard label="BMI" value={bmi} extra={status} />
        <MetricCard label="Height (cm)" value={height} />
        <MetricCard label="Weight (kg)" value={weight} />
      </div>

      <ChartCard title="Weight Progress">
        <div className="w-full h-40 overflow-hidden">
          <ResponsiveContainer>
            <LineChart data={weightData}>
              <XAxis dataKey="day" stroke="#888" />
              <Tooltip />
              <Line dataKey="weight" stroke="#22c55e" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Workout Consistency">
        <div className="w-full h-40 overflow-hidden">
          <ResponsiveContainer>
            <BarChart data={workoutData}>
              <XAxis dataKey="day" stroke="#888" />
              <Tooltip />
              <Bar dataKey="done" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
};
