"use client";

import { LogOut, User, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";

// Placeholder — replace with real session/auth data
const CURRENT_USER = {
  username: "jane.doe",
  role: "Admin",
};

export default function SettingsPage() {
  const handleLogout = () => {
    // TODO: wire up real logout (clear session, redirect to /login, etc.)
    console.log("Logging out...");
  };

  return (
    <>
      <Header title="Settings" />
      <PageContainer>
        <div className="max-w-sm rounded-lg border border-border bg-surface">
          <div className="flex items-center gap-3 px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background">
              <User
                className="h-4 w-4 text-muted-foreground"
                strokeWidth={1.75}
              />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-foreground">
                {CURRENT_USER.username}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[12px] text-muted">
                <ShieldCheck className="h-3 w-3" strokeWidth={1.75} />
                {CURRENT_USER.role}
              </p>
            </div>
          </div>

          <div className="border-t border-border px-5 py-3.5">
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-[13px] font-medium text-danger hover:underline"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
              Log out
            </button>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
