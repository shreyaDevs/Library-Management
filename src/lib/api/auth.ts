import { AxiosError } from "axios";
import apiClient from "./axios";
import type {
  RegistrationRequest,
  OTPVerifyRequest,
  LoginRequest,
  LoginResponse,
  ApprovalStatusResponse,
  ApiSuccessResponse,
} from "@/types/auth";

// ─── Error Parser ─────────────────────────────────────────────────────────────
// Extracts a human-readable message from FastAPI error responses

export const parseApiError = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (typeof data?.detail === "string") {
      return data.detail;
    }

    if (Array.isArray(data?.detail)) {
      // FastAPI validation errors: [{loc, msg, type}]
      return data.detail.map((e: { msg: string }) => e.msg).join(", ");
    }

    if (error.response?.status === 404) return "Resource not found.";
    if (error.response?.status === 409) return "Email already exists.";
    if (error.response?.status === 400) return data?.message ?? "Bad request.";
    if (error.response?.status === 403)
      return "Access denied. Account may not be approved.";
    if (error.response?.status === 500)
      return "Server error. Please try again later.";

    if (error.code === "ECONNABORTED") return "Request timed out. Please retry.";
    if (!error.response) return "Network error. Please check your connection.";
  }

  return "Something went wrong. Please try again.";
};

// ─── Auth API Functions ───────────────────────────────────────────────────────

/**
 * POST /api/v1/auth/register
 * Returns user_id needed for approval-status check
 */
export const registerUser = async (
  data: RegistrationRequest
): Promise<ApiSuccessResponse> => {
  const response = await apiClient.post<ApiSuccessResponse>(
    "/api/v1/auth/register",
    data
  );
  return response.data;
};

/**
 * POST /api/v1/auth/verify-email
 * otp_code field — not otp
 */
export const verifyEmail = async (
  data: OTPVerifyRequest
): Promise<ApiSuccessResponse> => {
  const response = await apiClient.post<ApiSuccessResponse>(
    "/api/v1/auth/verify-email",
    data
  );
  return response.data;
};

/**
 * POST /api/v1/auth/resend-otp
 * email sent as QUERY PARAMETER, not body
 */
export const resendOtp = async (email: string): Promise<ApiSuccessResponse> => {
  const response = await apiClient.post<ApiSuccessResponse>(
    "/api/v1/auth/resend-otp",
    null,
    { params: { email } }
  );
  return response.data;
};

/**
 * GET /api/v1/auth/approval-status/{user_id}
 */
export const checkApprovalStatus = async (
  userId: number
): Promise<ApprovalStatusResponse> => {
  const response = await apiClient.get<ApprovalStatusResponse>(
    `/api/v1/auth/approval-status/${userId}`
  );
  return response.data;
};

/**
 * POST /api/v1/auth/login
 */
export const loginUser = async (
  data: LoginRequest
): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>(
    "/api/v1/auth/login",
    data
  );
  return response.data;
};

/**
 * POST /api/v1/auth/refresh
 */
export const refreshToken = async (
  refresh_token: string
): Promise<{ access_token: string; refresh_token: string }> => {
  const response = await apiClient.post("/api/v1/auth/refresh", {
    refresh_token,
  });
  return response.data;
};

/**
 * POST /api/v1/auth/logout
 * Requires Bearer token (attached by interceptor)
 */
export const logoutUser = async (): Promise<void> => {
  await apiClient.post("/api/v1/auth/logout");
};

/**
 * GET /api/v1/auth/me
 * Requires Bearer token
 */
export const getCurrentUser = async () => {
  const response = await apiClient.get("/api/v1/auth/me");
  return response.data;
};
