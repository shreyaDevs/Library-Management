import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { OtpForm } from "@/components/auth/OtpForm";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Enter the OTP sent to your email to verify your account",
};

export default function VerifyOtpPage() {
  return (
    <main className="auth-bg">
      <div className="w-full max-w-md animate-slide-up">
        <AuthCard
          title="Verify Your Email"
          subtitle="Enter the 6-digit code sent to your registered email address"
        >
          {/* Verification icon */}
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#1e3a5f]/10 to-[#1e3a5f]/5 border border-[#1e3a5f]/20 dark:from-[#c9a227]/10 dark:to-[#c9a227]/5 dark:border-[#c9a227]/20">
              <ShieldCheck
                size={30}
                className="text-[#1e3a5f] dark:text-[#c9a227]"
                strokeWidth={1.5}
              />
            </div>
          </div>
          <OtpForm />
        </AuthCard>
      </div>
    </main>
  );
}
