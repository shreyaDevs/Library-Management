"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import Link from "next/link";

import { loginSchema, type LoginFormData } from "@/lib/validations/loginSchema";
import { useLoginMutation } from "@/hooks/useAuthMutations";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { InputField } from "@/components/auth/RegisterForm";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending } = useLoginMutation();

 const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(loginSchema),
  mode: "onTouched",
  defaultValues: {
    email: "",
    password: "",
    rememberMe: false,
  },
});

  const onSubmit = (data: LoginFormData) => {
    login({ email: data.email, password: data.password });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Email */}
      <InputField
        id="email"
        label="Email Address"
        type="email"
        placeholder="john.doe@example.com"
        autoComplete="email"
        icon={<Mail size={15} />}
        error={errors.email?.message}
        {...register("email")}
      />

      {/* Password */}
      <InputField
        id="password"
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        autoComplete="current-password"
        icon={<Lock size={15} />}
        error={errors.password?.message}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
        {...register("password")}
      />

      {/* Remember Me + Forgot Password */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="rememberMe"
          className="flex items-center gap-2 cursor-pointer"
        >
          <input
            id="rememberMe"
            type="checkbox"
            className={cn(
              "h-4 w-4 rounded border-border",
              "accent-[#1e3a5f] dark:accent-[#c9a227]",
              "cursor-pointer"
            )}
            {...register("rememberMe")}
          />
          <span className="text-sm text-muted-foreground select-none">
            Remember me
          </span>
        </label>

        <Link
          href="/forgot-password"
          className="text-sm font-medium text-[#1e3a5f] dark:text-[#c9a227] hover:underline underline-offset-4"
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <LoadingButton
          type="submit"
          isLoading={isPending}
          loadingText="Signing In..."
        >
          Login
        </LoadingButton>
      </div>

      {/* Register Link */}
      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#1e3a5f] dark:text-[#c9a227] hover:underline underline-offset-4"
        >
          Create Account
        </Link>
      </p>
    </form>
  );
}
