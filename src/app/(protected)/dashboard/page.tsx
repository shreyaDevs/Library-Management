"use client";

import { BookOpen, LogOut, User, Shield, BarChart3, Users } from "lucide-react";
import { AuthGuard } from "@/components/shared/AuthGuard";
import { useAuthStore } from "@/store/authStore";
import { useLogoutMutation, useCurrentUserQuery } from "@/hooks/useAuthMutations";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { cn } from "@/lib/utils";

function DashboardCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center", color)}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { mutate: logout, isPending: isLoggingOut } = useLogoutMutation();
  const { data: currentUser } = useCurrentUserQuery();

  const displayUser = currentUser ?? user;
  const fullName = displayUser
    ? `${displayUser.first_name} ${displayUser.last_name}`
    : "User";

  return (
    <AuthGuard>
      <div className="min-h-dvh bg-background">
        {/* Top Navigation */}
        <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] shadow-sm">
                <BookOpen size={18} className="text-[#c9a227]" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-bold text-sm text-foreground leading-none">LibraryMS</p>
                <p className="text-[10px] text-muted-foreground">Management System</p>
              </div>
            </div>

            {/* User + Logout */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {displayUser?.first_name?.[0]?.toUpperCase() ?? "U"}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground leading-none">{fullName}</p>
                  <p className="text-xs text-muted-foreground capitalize">{displayUser?.role ?? "user"}</p>
                </div>
              </div>
              <LoadingButton
                variant="outline"
                isLoading={isLoggingOut}
                loadingText="Logging out..."
                onClick={() => logout()}
                className="w-auto px-4 py-2 text-sm"
              >
                <LogOut size={14} className="mr-1.5" />
                Logout
              </LoadingButton>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          {/* Welcome Banner */}
          <div className="rounded-2xl overflow-hidden relative bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] p-6 sm:p-8">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-1/2 w-48 h-48 rounded-full bg-[#c9a227]/10 translate-y-1/2" />
            <div className="relative">
              <p className="text-[#c9a227] text-sm font-medium mb-1">
                Welcome back 👋
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {fullName}
              </h1>
              <p className="text-white/70 text-sm">
                You are logged in as{" "}
                <span className="capitalize font-semibold text-white">
                  {displayUser?.role ?? "user"}
                </span>
                . Here&apos;s your library overview.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DashboardCard
              icon={<BookOpen size={22} className="text-white" />}
              label="Books Available"
              value="1,248"
              color="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f]"
            />
            <DashboardCard
              icon={<Users size={22} className="text-white" />}
              label="Active Members"
              value="342"
              color="bg-gradient-to-br from-[#c9a227] to-[#d4af37]"
            />
            <DashboardCard
              icon={<BarChart3 size={22} className="text-white" />}
              label="Loans This Month"
              value="86"
              color="bg-gradient-to-br from-emerald-500 to-emerald-600"
            />
          </div>

          {/* Profile Card */}
          <div className="rounded-2xl border border-border bg-card/80 p-6">
            <div className="flex items-center gap-3 mb-5">
              <User size={18} className="text-[#1e3a5f] dark:text-[#c9a227]" />
              <h2 className="font-semibold text-foreground">Your Profile</h2>
              {displayUser?.role === "admin" && (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#1e3a5f]/10 text-[#1e3a5f] dark:bg-[#c9a227]/10 dark:text-[#c9a227]">
                  <Shield size={11} /> Admin
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "First Name", value: displayUser?.first_name ?? "—" },
                { label: "Last Name", value: displayUser?.last_name ?? "—" },
                { label: "Email", value: displayUser?.email ?? "—" },
                { label: "Phone", value: displayUser?.phone ?? "—" },
                { label: "Role", value: displayUser?.role ?? "—" },
                {
                  label: "Status",
                  value: displayUser?.is_approved ? "Approved" : "Pending",
                },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-foreground capitalize">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
