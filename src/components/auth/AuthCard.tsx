import { cn } from "@/lib/utils";
import { AppLogo } from "@/components/shared/AppLogo";

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
  showLogo?: boolean;
}

export function AuthCard({
  children,
  title,
  subtitle,
  className,
  showLogo = true,
}: AuthCardProps) {
  return (
    <div
      className={cn(
        "w-full max-w-md mx-auto",
        "rounded-2xl border border-white/10",
        "bg-card/80 backdrop-blur-xl",
        "shadow-2xl shadow-black/20",
        "p-8 sm:p-10",
        "animate-fade-in",
        className
      )}
    >
      {showLogo && (
        <div className="flex justify-center mb-6">
          <AppLogo size="lg" />
        </div>
      )}
      <div className="mb-7 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
}
