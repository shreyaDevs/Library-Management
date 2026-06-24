import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  variant?: "primary" | "ghost" | "outline";
}

const variantClasses = {
  primary:
    "bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] text-white hover:from-[#163052] hover:to-[#254d7a] shadow-md shadow-blue-900/30 hover:shadow-lg hover:shadow-blue-900/40",
  ghost:
    "bg-transparent text-muted-foreground hover:text-foreground hover:bg-accent",
  outline:
    "border border-border bg-background text-foreground hover:bg-accent",
};

export function LoadingButton({
  isLoading = false,
  loadingText,
  children,
  className,
  disabled,
  variant = "primary",
  ...props
}: LoadingButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={cn(
        "relative flex items-center justify-center gap-2",
        "w-full rounded-xl px-4 py-3",
        "font-semibold text-sm tracking-wide",
        "transition-all duration-200 ease-in-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] focus-visible:ring-offset-2",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        variantClasses[variant],
        className
      )}
    >
      {isLoading && <Loader2 size={16} className="animate-spin shrink-0" />}
      <span>{isLoading && loadingText ? loadingText : children}</span>
    </button>
  );
}
