import type { MetricCardProps } from "@/types/Gym.type";
import { Card } from "./Card";

export const MetricCard = ({ label, value, extra }: MetricCardProps) => {
  return (
    <Card>
      <p className="text-sm text-zinc-400">{label}</p>
      <h2 className="text-2xl font-semibold mt-1">{value}</h2>
      {extra && <p className="text-sm text-gray-400 mt-1">{extra}</p>}
    </Card>
  );
};
