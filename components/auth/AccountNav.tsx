"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/components/auth/SessionContext";

export default function AccountNav({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const user = useSession();
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onNavigate?.();
      // Full reload so the server-rendered header drops the session.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/");
    } finally {
      setLoggingOut(false);
    }
  };

  if (user) {
    const firstName = user.name.trim().split(" ")[0] || "there";

    return variant === "desktop" ? (
      <div className="flex items-center gap-1">
        <span className="max-w-32 truncate px-2 text-sm font-medium text-slate-200">
          Hi, {firstName}
        </span>
        <button
          type="button"
          onClick={logout}
          disabled={loggingOut}
          className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-slate-300/90 transition-colors duration-300 hover:text-white disabled:opacity-60"
        >
          {loggingOut ? "Logging out…" : "Logout"}
        </button>
      </div>
    ) : (
      <div className="grid gap-2">
        <p className="px-4 text-sm text-slate-300">Signed in as {user.email}</p>
        <button
          type="button"
          onClick={logout}
          disabled={loggingOut}
          className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-[0.95rem] font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-60"
        >
          {loggingOut ? "Logging out…" : "Logout"}
        </button>
      </div>
    );
  }

  return variant === "desktop" ? (
    <Link
      href="/login"
      onClick={onNavigate}
      className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-slate-300/90 transition-colors duration-300 hover:text-white"
    >
      Login
    </Link>
  ) : (
    <Link
      href="/login"
      onClick={onNavigate}
      className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-[0.95rem] font-medium text-white transition-colors hover:bg-white/10"
    >
      Login
    </Link>
  );
}
