import { z } from "zod";

export const registerSchema = z
  .object({
    first_name: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(100, "First name must be at most 100 characters")
      .regex(/^[A-Za-z]+$/, "First name must contain only letters"),
    last_name: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(100, "Last name must be at most 100 characters")
      .regex(/^[A-Za-z]+$/, "Last name must contain only letters"),
    phone: z
      .string()
      .regex(/^\d{10}$/, "Contact number must contain exactly 10 digits"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[@$!%*?&#^()_+=\-]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
