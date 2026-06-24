import { z } from "zod";

export const otpSchema = z.object({
  otp_code: z
    .string()
    .length(6, "Please enter a valid 6-digit OTP")
    .regex(/^\d{6}$/, "OTP must contain only digits"),
});

export type OtpFormData = z.infer<typeof otpSchema>;
