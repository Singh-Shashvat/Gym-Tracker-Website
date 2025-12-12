import { cn } from "@/lib/utils"; // optional utility
import { type LucideIcon } from "lucide-react";

interface IconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

export function AppIcon({ icon: Icon, size = 20, className }: IconProps) {
  return (
    <Icon
      size={size}
      className={cn("text-muted-foreground", className)}
      strokeWidth={1.7}
    />
  );
}
// Usage
// <AppIcon icon={Rocket} className="text-blue-600" size={28} />
