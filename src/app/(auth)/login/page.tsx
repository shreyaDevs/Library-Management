import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the Library Management System",
};

export default function LoginPage() {
  return (
    <main className="auth-bg">
      <div className="w-full max-w-md animate-slide-up">
        <AuthCard
          title="Welcome Back"
          subtitle="Sign in to access the Library Management System"
        >
          <LoginForm />
        </AuthCard>
      </div>
    </main>
  );
}
