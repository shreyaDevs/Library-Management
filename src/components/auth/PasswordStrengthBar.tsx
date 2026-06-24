import { cn } from "@/lib/utils";

interface PasswordStrengthBarProps {
  password: string;
}

type Strength = "empty" | "weak" | "medium" | "strong";

function getStrength(password: string): Strength {
  if (!password) return "empty";
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[@$!%*?&#^()_+=\-]/.test(password)) score++;

  if (score <= 2) return "weak";
  if (score === 3 || score === 4) return "medium";
  return "strong";
}

const strengthConfig: Record<
  Strength,
  { label: string; color: string; bars: number }
> = {
  empty: { label: "", color: "bg-muted", bars: 0 },
  weak: { label: "Weak", color: "bg-red-500", bars: 1 },
  medium: { label: "Medium", color: "bg-amber-400", bars: 2 },
  strong: { label: "Strong", color: "bg-emerald-500", bars: 3 },
};

export function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const strength = getStrength(password);
  const config = strengthConfig[strength];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-all duration-300",
              i < config.bars ? config.color : "bg-muted"
            )}
          />
        ))}
      </div>
      <p
        className={cn(
          "text-xs font-medium transition-colors",
          strength === "weak" && "text-red-500",
          strength === "medium" && "text-amber-500",
          strength === "strong" && "text-emerald-500"
        )}
      >
        {config.label} password
      </p>
    </div>
  );
}
