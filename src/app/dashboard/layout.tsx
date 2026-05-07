"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getStoredAdmin, clearAdmin, Admin } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import MobileNav from "@/components/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [admin, setAdmin] = useState<Admin | null>(null);

  useEffect(() => {
    const stored = getStoredAdmin();
    if (!stored) {
      router.push("/login");
    } else {
      setAdmin(stored);
    }
  }, [router]);

  function handleLogout() {
    clearAdmin();
    router.push("/login");
  }

  if (!admin) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 rounded-full bg-background shadow-[var(--shadow-neu-convex)] flex items-center justify-center animate-pulse">
          <span
            className="material-symbols-outlined text-primary"
            style={{ fontSize: 28, fontVariationSettings: "'FILL' 1" }}
          >
            icecream
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar admin={admin} onLogout={handleLogout} />
      <MobileHeader admin={admin} onLogout={handleLogout} />
      <div className="flex-1 md:ml-64 flex flex-col h-full overflow-y-auto pt-16 pb-16 md:pt-0 md:pb-0">
        {children}
      </div>
      <MobileNav />
    </div>
  );
}
