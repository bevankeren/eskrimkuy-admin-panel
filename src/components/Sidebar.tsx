"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Admin } from "@/lib/auth";

interface SidebarProps {
  admin: Admin;
  onLogout: () => void;
}

export default function Sidebar({ admin, onLogout }: SidebarProps) {
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
    { href: "/dashboard/chatbot", label: "Chatbot", icon: "forum" },
  ];

  return (
    <nav className="hidden md:flex flex-col p-6 gap-10 h-screen w-64 fixed left-0 top-0 z-40 bg-background shadow-[var(--shadow-neu-convex)]">
      <div className="flex flex-col items-center gap-3 mt-6">
        <div className="w-16 h-16 rounded-full bg-background shadow-[var(--shadow-neu-convex)] flex items-center justify-center">
          <span
            className="material-symbols-outlined text-primary"
            style={{ fontSize: 36, fontVariationSettings: "'FILL' 1" }}
          >
            icecream
          </span>
        </div>
        <div className="text-xl font-bold text-primary text-center leading-tight">
          EskrimKuy Admin
        </div>
        <div className="text-sm text-on-surface-variant">{admin.cabang}</div>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                isActive
                  ? "shadow-[var(--shadow-neu-concave)] text-primary font-bold"
                  : "text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={
                  isActive
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {link.icon}
              </span>
              <span className="text-sm font-semibold">{link.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto">
        <div className="flex items-center gap-3 px-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary-container shadow-[var(--shadow-neu-convex)] flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary-container text-lg">
              person
            </span>
          </div>
          <div>
            <div className="text-sm font-bold text-on-surface">
              {admin.nama}
            </div>
            <div className="text-xs text-on-surface-variant">
              {admin.username}
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-5 py-3 rounded-xl w-full text-on-surface-variant hover:text-error transition-colors text-sm font-semibold"
        >
          <span className="material-symbols-outlined">logout</span>
          Logout
        </button>
      </div>
    </nav>
  );
}
