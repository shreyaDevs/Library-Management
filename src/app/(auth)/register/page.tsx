import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register for the Library Management System",
};

export default function RegisterPage() {
  return (
    <main className="auth-bg">
      <div className="w-full max-w-md animate-slide-up">
        <AuthCard
          title="Create Your Account"
          subtitle="Register to access the Library Management System"
        >
          <RegisterForm />
        </AuthCard>
      </div>
    </main>
  );
}
