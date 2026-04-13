import type { SelectableButtonProps } from "@/types/Gym.type";

export const SelectableButton = ({
  active,
  children,
  onClick,
}: SelectableButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm transition
        ${
          active
            ? "bg-blue-500 text-white shadow-md"
            : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
        }
      `}
    >
      {children}
    </button>
  );
};
