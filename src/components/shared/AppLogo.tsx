import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { icon: 20, text: "text-lg", container: "h-9 w-9" },
  md: { icon: 26, text: "text-xl", container: "h-11 w-11" },
  lg: { icon: 32, text: "text-2xl", container: "h-14 w-14" },
};

export function AppLogo({ size = "md", className }: AppLogoProps) {
  const s = sizeMap[size];
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div
        className={cn(
          s.container,
          "rounded-xl flex items-center justify-center",
          "bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f]",
          "shadow-lg shadow-blue-900/30 ring-1 ring-white/10"
        )}
      >
        <BookOpen size={s.icon} className="text-[#c9a227]" strokeWidth={1.8} />
      </div>
      <div className="text-center">
        <p className={cn(s.text, "font-bold tracking-tight text-foreground leading-tight")}>
          LibraryMS
        </p>
        <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-medium">
          Management System
        </p>
      </div>
    </div>
  );
}
