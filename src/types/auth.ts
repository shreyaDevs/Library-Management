// ─── Request Schemas (match OpenAPI exactly) ──────────────────────────────────

export interface RegistrationRequest {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  password: string;
}

export interface OTPVerifyRequest {
  email: string;
  otp_code: string; // exactly 6 chars — field name from API
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface UserUpdate {
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  email?: string | null;
  user_logo?: string | null;
}

// ─── Response Schemas ─────────────────────────────────────────────────────────

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: "user" | "admin";
  is_email_verified: boolean;
  is_approved: boolean;
  is_active: boolean;
  user_logo?: string | null;
  created_at?: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface LoginResponse extends AuthTokens {
  user: User;
}

export interface ApprovalStatusResponse {
  user_id: number;
  is_approved: boolean;
  is_email_verified: boolean;
  status: "pending" | "approved" | "rejected";
  rejection_reason?: string | null;
}

export interface ApiSuccessResponse {
  message: string;
  user_id?: number;
}

// ─── Validation Error (from FastAPI) ─────────────────────────────────────────

export interface ValidationErrorDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
  input?: unknown;
  ctx?: Record<string, unknown>;
}

export interface ApiValidationError {
  detail: ValidationErrorDetail[] | string;
}

// ─── Auth Store State ─────────────────────────────────────────────────────────

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  pendingEmail: string | null; // holds email across register → verify-otp flow
  pendingUserId: number | null; // holds user_id for approval-status check
  isAuthenticated: boolean;
}

export interface AuthActions {
  setAuth: (accessToken: string, refreshToken: string, user: User) => void;
  clearAuth: () => void;
  setPendingVerification: (email: string, userId?: number) => void;
  clearPending: () => void;
  setUser: (user: User) => void;
}
