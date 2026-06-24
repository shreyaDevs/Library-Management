"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  registerUser,
  verifyEmail,
  resendOtp,
  loginUser,
  logoutUser,
  checkApprovalStatus,
  getCurrentUser,
  parseApiError,
} from "@/lib/api/auth";
import { useAuthStore } from "@/store/authStore";
import type { LoginResponse } from "@/types/auth";

// ─── Register ─────────────────────────────────────────────────────────────────

export const useRegisterMutation = () => {
  const { setPendingVerification } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data, variables) => {
      // Save email (and user_id if returned) for subsequent OTP step
      setPendingVerification(variables.email, data?.user_id);
      toast.success("Registration successful! OTP has been sent to your email.");
      router.push("/verify-otp");
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
};

// ─── Verify Email (OTP) ───────────────────────────────────────────────────────

export const useVerifyEmailMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => {
      toast.success("Email verified successfully!");
      router.push("/pending-approval");
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
};

// ─── Resend OTP ───────────────────────────────────────────────────────────────

export const useResendOtpMutation = () => {
  return useMutation({
    mutationFn: resendOtp,
    onSuccess: () => {
      toast.success("A new OTP has been sent to your email.");
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
};

// ─── Approval Status ──────────────────────────────────────────────────────────

export const useApprovalStatusQuery = (userId: number | null) => {
  return useQuery({
    queryKey: ["approval-status", userId],
    queryFn: () => checkApprovalStatus(userId!),
    enabled: !!userId,
    refetchInterval: (query) => {
      // Stop polling once approved or rejected
      const data = query.state.data;
      if (data?.status === "approved" || data?.status === "rejected") return false;
      return 15000; // poll every 15 seconds while pending
    },
    retry: 2,
  });
};

// ─── Login ────────────────────────────────────────────────────────────────────

export const useLoginMutation = () => {
  const { setAuth } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data: LoginResponse) => {
      setAuth(data.access_token, data.refresh_token, data.user);
      queryClient.setQueryData(["currentUser"], data.user);
      toast.success("Login successful! Welcome back.");
      router.push("/dashboard");
    },
    onError: (error) => {
      toast.error(parseApiError(error));
    },
  });
};

// ─── Logout ───────────────────────────────────────────────────────────────────

export const useLogoutMutation = () => {
  const { clearAuth } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      clearAuth();
      queryClient.clear();
      toast.success("Logged out successfully.");
      router.push("/login");
    },
    onError: () => {
      // Even if API fails, clear local state and redirect
      clearAuth();
      queryClient.clear();
      router.push("/login");
    },
  });
};

// ─── Get Current User ─────────────────────────────────────────────────────────

export const useCurrentUserQuery = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};
