"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  History,
  Settings,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/orders", label: "Orders", icon: ClipboardList },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

// Placeholder — replace with real session/auth data
const CURRENT_USER = {
  username: "jane.doe",
  role: "Admin",
};

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = () => {
    // TODO: wire up real logout (clear session, redirect to /login, etc.)
    console.log("Logging out...");
  };

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col bg-primary">
      {/* Wordmark */}
      <div className="flex h-16 items-center justify-center px-6">
        <Image
          src="/LOGO.png"
          alt="OrderFlow"
          width={64}
          height={64}
          priority
          className="h-14 w-14 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
        />
      </div>
      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-0.5 px-3 pt-2">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors",
                isActive
                  ? "bg-white/[0.06] text-white"
                  : "text-white/55 hover:bg-white/[0.04] hover:text-white/85",
              )}
            >
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-highlight transition-opacity",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
              <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      {/* Footer — account info + logout */}
      <div className="border-t border-white/[0.08] px-3 py-3">
        <div className="flex items-center gap-2.5 rounded-md px-2 py-1.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08]">
            <User className="h-3.5 w-3.5 text-white/70" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium text-white/85">
              {CURRENT_USER.username}
            </p>
            <p className="truncate text-[11px] text-white/45">
              {CURRENT_USER.role}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Log out"
            className="shrink-0 rounded-md p-1.5 text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white/85"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </aside>
  );
}
