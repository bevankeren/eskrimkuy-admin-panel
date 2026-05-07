"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
    { href: "/dashboard/chatbot", label: "Chatbot", icon: "forum" },
  ];

  const getClassName = (isActive: boolean) => {
    if (isActive) {
      return "flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all shadow-[var(--shadow-neu-concave)] text-primary";
    }
    return "flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all text-on-surface-variant";
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background shadow-[0_-4px_12px_#b8bec9] flex justify-around items-center h-16 px-4">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={getClassName(isActive)}
          >
            <span
              className="material-symbols-outlined text-xl"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {link.icon}
            </span>
            <span className="text-xs font-semibold">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}