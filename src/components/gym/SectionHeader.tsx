import type { SectionHeaderProps } from "@/types/Gym.type";

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
    </div>
  );
};
