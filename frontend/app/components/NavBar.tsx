"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { Store, Wallet } from "lucide-react";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <div className="flex items-center gap-10">
          <Link href="/marketplace" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center bg-secondary transition-all duration-300 group-hover:scale-105">
              <Store size={18} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-[-0.03em] text-foreground">
              NOEMA
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/marketplace"
              className="px-4 py-2 text-label text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              Marketplace
            </Link>

            {user?.role === "buyer" && (
              <Link
                href="/buyer"
                className="px-4 py-2 text-label text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                Dashboard
              </Link>
            )}

            {user?.role === "seller" && (
              <Link
                href="/seller"
                className="px-4 py-2 text-label text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                Seller Studio
              </Link>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {!user && (
            <Link href="/auth">
              <button className="btn-primary py-2.5">
                Sign In
              </button>
            </Link>
          )}

          {user && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 pl-4 pr-1.5 py-1 bg-white/5 border border-white/10 hover:border-secondary transition-colors group">
                <div className="flex flex-col items-end">
                  <span className="text-[11px] font-bold text-foreground leading-tight">{user.name}</span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-secondary leading-none">
                    <Wallet size={9} />
                    ${user.balance.toFixed(2)}
                  </span>
                </div>
                <div className="h-9 w-9 bg-surface-high flex items-center justify-center text-[11px] font-bold text-white uppercase group-hover:bg-secondary transition-colors">
                  {user.name?.charAt(0) || "U"}
                </div>
              </div>

              <button
                onClick={logout}
                className="px-3 py-2 text-label text-slate-500 hover:text-danger transition-all duration-200"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
