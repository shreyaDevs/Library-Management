"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, User, Mail, Phone, Lock } from "lucide-react";
import Link from "next/link";

import {
  registerSchema,
  type RegisterFormData,
} from "@/lib/validations/registerSchema";
import { useRegisterMutation } from "@/hooks/useAuthMutations";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { PasswordStrengthBar } from "@/components/auth/PasswordStrengthBar";
import { cn } from "@/lib/utils";

// ─── Reusable Input Field ─────────────────────────────────────────────────────

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export function InputField({
  label,
  error,
  icon,
  rightElement,
  id,
  className,
  ...props
}: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
        )}
        <input
          id={id}
          className={cn(
            "w-full rounded-xl border border-border bg-background/60",
            "py-3 text-sm text-foreground placeholder:text-muted-foreground/70",
            "transition-all duration-200 outline-none",
            "focus:ring-2 focus:ring-[#1e3a5f]/40 focus:border-[#1e3a5f]",
            "dark:focus:ring-[#c9a227]/30 dark:focus:border-[#c9a227]/60",
            icon ? "pl-10" : "pl-4",
            rightElement ? "pr-11" : "pr-4",
            error &&
              "border-red-400 focus:ring-red-400/30 focus:border-red-400",
            className
          )}
          {...props}
        />
        {rightElement && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </span>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-500 animate-fade-in">{error}</p>
      )}
    </div>
  );
}

// ─── Eye Toggle ───────────────────────────────────────────────────────────────

function EyeToggle({
  show,
  onToggle,
}: {
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
      aria-label={show ? "Hide password" : "Show password"}
    >
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );
}

// ─── Register Form ────────────────────────────────────────────────────────────

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { mutate: register, isPending } = useRegisterMutation();

  const {
    register: reg,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const password = watch("password", "");

  const onSubmit = (data: RegisterFormData) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...payload } = data;
    register(payload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InputField
          id="first_name"
          label="First Name"
          placeholder="John"
          autoComplete="given-name"
          icon={<User size={15} />}
          error={errors.first_name?.message}
          {...reg("first_name")}
        />
        <InputField
          id="last_name"
          label="Last Name"
          placeholder="Doe"
          autoComplete="family-name"
          icon={<User size={15} />}
          error={errors.last_name?.message}
          {...reg("last_name")}
        />
      </div>

      {/* Email */}
      <InputField
        id="email"
        label="Email Address"
        type="email"
        placeholder="john.doe@example.com"
        autoComplete="email"
        icon={<Mail size={15} />}
        error={errors.email?.message}
        {...reg("email")}
      />

      {/* Phone */}
      <InputField
        id="phone"
        label="Contact Number"
        type="tel"
        placeholder="9876543210"
        autoComplete="tel"
        inputMode="numeric"
        maxLength={10}
        icon={<Phone size={15} />}
        error={errors.phone?.message}
        {...reg("phone")}
      />

      {/* Password */}
      <div>
        <InputField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Create a strong password"
          autoComplete="new-password"
          icon={<Lock size={15} />}
          error={errors.password?.message}
          rightElement={
            <EyeToggle
              show={showPassword}
              onToggle={() => setShowPassword((v) => !v)}
            />
          }
          {...reg("password")}
        />
        <PasswordStrengthBar password={password} />
      </div>

      {/* Confirm Password */}
      <InputField
        id="confirmPassword"
        label="Confirm Password"
        type={showConfirm ? "text" : "password"}
        placeholder="Re-enter your password"
        autoComplete="new-password"
        icon={<Lock size={15} />}
        error={errors.confirmPassword?.message}
        rightElement={
          <EyeToggle
            show={showConfirm}
            onToggle={() => setShowConfirm((v) => !v)}
          />
        }
        {...reg("confirmPassword")}
      />

      {/* Submit */}
      <div className="pt-2">
        <LoadingButton
          type="submit"
          isLoading={isPending}
          loadingText="Creating Account..."
        >
          Create Account
        </LoadingButton>
      </div>

      {/* Sign In link */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#1e3a5f] dark:text-[#c9a227] hover:underline underline-offset-4"
        >
          Sign In
        </Link>
      </p>
    </form>
  );
}
