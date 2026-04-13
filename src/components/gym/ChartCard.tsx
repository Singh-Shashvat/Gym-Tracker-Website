import type { ChartCardProps } from "@/types/Gym.type";
import { Card } from "./Card";

export const ChartCard = ({ title, children }: ChartCardProps) => {
  return (
    <Card>
      <p className="text-sm text-zinc-400 mb-4">{title}</p>
      {children}
    </Card>
  );
};
