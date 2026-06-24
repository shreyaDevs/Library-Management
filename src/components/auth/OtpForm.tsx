"use client";

import { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Timer } from "lucide-react";

import { otpSchema, type OtpFormData } from "@/lib/validations/otpSchema";
import {
  useVerifyEmailMutation,
  useResendOtpMutation,
} from "@/hooks/useAuthMutations";
import { useAuthStore } from "@/store/authStore";
import { useCountdown } from "@/hooks/useCountdown";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { cn } from "@/lib/utils";

const OTP_LENGTH = 6;

export function OtpForm() {
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { pendingEmail } = useAuthStore();
  const { formatted, isRunning, restart } = useCountdown(60);

  const { mutate: verifyEmail, isPending: isVerifying } =
    useVerifyEmailMutation();
  const { mutate: resendOtp, isPending: isResending } = useResendOtpMutation();

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp_code: "" },
  });

  // ─── Input Handlers ─────────────────────────────────────────────────────────

  const updateOtp = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    const joined = newOtp.join("");
    setValue("otp_code", joined, { shouldValidate: joined.length === OTP_LENGTH });
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const digit = value.slice(-1);
    updateOtp(index, digit);
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        updateOtp(index, "");
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        updateOtp(index - 1, "");
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    const newOtp = [...Array(OTP_LENGTH).fill("")];
    pasted.split("").forEach((char, i) => {
      newOtp[i] = char;
    });
    setOtp(newOtp);
    const joined = newOtp.join("");
    setValue("otp_code", joined, { shouldValidate: true });
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  // ─── Submit ──────────────────────────────────────────────────────────────────

  const onSubmit = (data: OtpFormData) => {
    if (!pendingEmail) return;
    verifyEmail({ email: pendingEmail, otp_code: data.otp_code });
  };

  const handleResend = () => {
    if (!pendingEmail || isRunning) return;
    resendOtp(pendingEmail);
    restart(60);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Email hint */}
      {pendingEmail && (
        <p className="text-center text-sm text-muted-foreground">
          Code sent to{" "}
          <span className="font-semibold text-foreground">{pendingEmail}</span>
        </p>
      )}

      {/* OTP Boxes */}
      <div className="flex justify-center gap-3">
        {Array.from({ length: OTP_LENGTH }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            id={`otp-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[index]}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            className={cn(
              "h-14 w-12 rounded-xl border text-center text-xl font-bold",
              "bg-background/60 text-foreground",
              "transition-all duration-200 outline-none",
              "focus:ring-2 focus:ring-[#1e3a5f]/50 focus:border-[#1e3a5f]",
              "dark:focus:ring-[#c9a227]/40 dark:focus:border-[#c9a227]/70",
              otp[index]
                ? "border-[#1e3a5f] dark:border-[#c9a227]/60 bg-[#1e3a5f]/5"
                : "border-border",
              errors.otp_code && "border-red-400"
            )}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>

      {errors.otp_code && (
        <p className="text-center text-xs text-red-500 animate-fade-in">
          {errors.otp_code.message}
        </p>
      )}

      {/* Verify Button */}
      <LoadingButton
        type="submit"
        isLoading={isVerifying}
        loadingText="Verifying..."
        disabled={otp.join("").length < OTP_LENGTH || isVerifying}
      >
        Verify OTP
      </LoadingButton>

      {/* Resend Section */}
      <div className="flex flex-col items-center gap-2">
        {isRunning ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Timer size={14} />
            <span>
              Resend OTP in{" "}
              <span className="font-semibold tabular-nums text-foreground">
                {formatted}
              </span>
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || isRunning}
            className={cn(
              "flex items-center gap-1.5 text-sm font-semibold",
              "text-[#1e3a5f] dark:text-[#c9a227]",
              "hover:underline underline-offset-4 transition-opacity",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <RefreshCw size={13} className={isResending ? "animate-spin" : ""} />
            {isResending ? "Sending..." : "Resend OTP"}
          </button>
        )}
      </div>
    </form>
  );
}
