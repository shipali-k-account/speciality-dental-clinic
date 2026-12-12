"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { clinic, navigation } from "@/lib/data";
import CallClinicButton from "@/components/common/CallClinicButton";
import ToothIcon from "@/components/common/ToothIcon";
import AccountNav from "@/components/auth/AccountNav";
import { SessionProvider } from "@/components/auth/SessionContext";
import type { SessionUser } from "@/components/auth/SessionContext";

export default function Navbar({
  initialUser,
}: {
  initialUser: SessionUser | null;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <SessionProvider initialUser={initialUser}>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-all duration-500 ${
          scrolled || isOpen
            ? "bg-navy/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            : "bg-navy/85 backdrop-blur-md"
        }`}
      >
      <nav
        aria-label="Primary navigation"
        className="container-page flex h-20 items-center justify-between gap-6 py-3"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl text-white"
          aria-label={`${clinic.name} — home`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/40 bg-gradient-to-br from-sky-300 to-ocean text-white shadow-[0_10px_24px_-10px_rgba(23,134,189,0.9)] transition-transform duration-300 group-hover:-rotate-6">
            <ToothIcon className="h-7 w-7" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[1.05rem] font-semibold tracking-tight">
              {clinic.shortName}
            </span>
            <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-sky-200/80">
              Clinic · {clinic.city}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors duration-300 ${
                  active
                    ? "text-white"
                    : "text-slate-300/90 hover:text-white"
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-sky-300" />
                ) : null}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <AccountNav />
          <CallClinicButton
            variant="glass"
            label="Call Clinic"
            className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20"
          />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-5">
              {navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 grid gap-2 px-1">
                <AccountNav
                  variant="mobile"
                  onNavigate={() => setIsOpen(false)}
                />
                <CallClinicButton className="w-full" />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </header>
    </SessionProvider>
  );
}
