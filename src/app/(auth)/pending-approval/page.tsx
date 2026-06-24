"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Clock, CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { AuthCard } from "@/components/auth/AuthCard";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { useAuthStore } from "@/store/authStore";
import { useApprovalStatusQuery } from "@/hooks/useAuthMutations";

export default function PendingApprovalPage() {
  const { pendingEmail, pendingUserId } = useAuthStore();
  const router = useRouter();

  const { data, isLoading, refetch, isRefetching } = useApprovalStatusQuery(
    pendingUserId
  );

  // Navigate once approved
  useEffect(() => {
    if (data?.status === "approved") {
      toast.success("Your account has been approved! You can now log in.");
      router.push("/login");
    }
    if (data?.status === "rejected") {
      toast.error(
        data.rejection_reason
          ? `Account rejected: ${data.rejection_reason}`
          : "Your account has been rejected. Please contact support."
      );
    }
  }, [data, router]);

  const statusConfig = {
    pending: {
      icon: <Clock size={32} className="text-amber-500" strokeWidth={1.5} />,
      bg: "from-amber-500/10 to-amber-500/5 border-amber-500/20",
      title: "Awaiting Approval",
      description:
        "Your email has been verified. An administrator will review and approve your account shortly.",
      badgeText: "Pending Review",
      badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    },
    approved: {
      icon: <CheckCircle2 size={32} className="text-emerald-500" strokeWidth={1.5} />,
      bg: "from-emerald-500/10 to-emerald-500/5 border-emerald-500/20",
      title: "Account Approved!",
      description: "Your account is approved. Redirecting to login...",
      badgeText: "Approved",
      badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    },
    rejected: {
      icon: <XCircle size={32} className="text-red-500" strokeWidth={1.5} />,
      bg: "from-red-500/10 to-red-500/5 border-red-500/20",
      title: "Account Rejected",
      description:
        data?.rejection_reason ||
        "Your account request was not approved. Please contact your library administrator.",
      badgeText: "Rejected",
      badgeColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    },
  };

  const currentStatus = data?.status ?? "pending";
  const config = statusConfig[currentStatus] ?? statusConfig.pending;

  return (
    <main className="auth-bg">
      <div className="w-full max-w-md animate-slide-up">
        <AuthCard title="Account Status" subtitle="Check your account approval status">
          {/* Status Icon */}
          <div className="flex justify-center mb-6">
            <div
              className={`h-20 w-20 rounded-2xl flex items-center justify-center bg-gradient-to-br ${config.bg} border`}
            >
              {config.icon}
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center mb-4">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.badgeColor}`}
            >
              {config.badgeText}
            </span>
          </div>

          {/* Status Text */}
          <div className="text-center space-y-2 mb-6">
            <h2 className="text-lg font-bold text-foreground">{config.title}</h2>
            <p className="text-sm text-muted-foreground">{config.description}</p>
            {pendingEmail && (
              <p className="text-xs text-muted-foreground/70">
                Account:{" "}
                <span className="font-medium text-foreground">{pendingEmail}</span>
              </p>
            )}
          </div>

          {/* Steps */}
          {currentStatus === "pending" && (
            <div className="mb-6 space-y-2">
              {[
                { label: "Account created", done: true },
                { label: "Email verified", done: true },
                { label: "Admin approval", done: false },
                { label: "Access granted", done: false },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className={`h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      step.done
                        ? "bg-emerald-500 text-white"
                        : "bg-muted border border-border text-muted-foreground"
                    }`}
                  >
                    {step.done ? "✓" : i + 1}
                  </div>
                  <span
                    className={`text-sm ${
                      step.done ? "text-foreground font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                  {!step.done && i === 2 && (
                    <span className="ml-auto">
                      <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Check Status Button */}
          {currentStatus !== "approved" && (
            <LoadingButton
              type="button"
              variant="outline"
              isLoading={isLoading || isRefetching}
              loadingText="Checking..."
              onClick={() => refetch()}
              className="flex items-center gap-2"
            >
              <RefreshCw size={14} />
              Check Approval Status
            </LoadingButton>
          )}

          {/* Go to Login */}
          {currentStatus !== "pending" && (
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="mt-3 w-full text-sm text-center text-[#1e3a5f] dark:text-[#c9a227] hover:underline underline-offset-4 font-medium"
            >
              Go to Login
            </button>
          )}

          <p className="mt-4 text-center text-xs text-muted-foreground/60">
            Auto-checks every 15 seconds. You will be redirected automatically upon approval.
          </p>
        </AuthCard>
      </div>
    </main>
  );
}
