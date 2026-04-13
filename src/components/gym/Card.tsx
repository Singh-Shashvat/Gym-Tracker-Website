import type { CardProps } from "@/types/Gym.type";

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`bg-zinc-900 border border-white/10 p-5 rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
};
