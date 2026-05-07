"use client";

import { Admin } from "@/lib/auth";

interface MobileHeaderProps {
  admin: Admin;
  onLogout: () => void;
}

export default function MobileHeader({ admin, onLogout }: MobileHeaderProps) {
  return (
    <header className="md:hidden flex justify-between items-center px-6 w-full fixed top-0 z-50 bg-background h-16 shadow-[var(--shadow-neu-convex)]">
      <div className="flex items-center gap-2">
        <span
          className="material-symbols-outlined text-primary"
          style={{ fontSize: 28, fontVariationSettings: "'FILL' 1" }}
        >
          icecream
        </span>
        <span className="text-lg font-bold text-primary">EskrimKuy</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-on-surface-variant">{admin.nama}</span>
        <button
          onClick={onLogout}
          className="text-primary font-semibold text-sm flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
        </button>
      </div>
    </header>
  );
}
