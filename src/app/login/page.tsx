"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin, storeAdmin } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await loginAdmin(username, password);

    if (result.success && result.admin) {
      storeAdmin(result.admin);
      router.push("/dashboard");
    } else {
      setError(result.error || "Username atau password salah");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-background">
      <main className="w-full max-w-[420px]">
        <div className="bg-background rounded-2xl p-8 shadow-[var(--shadow-neu-convex)] flex flex-col gap-10 items-center">
          <div className="flex flex-col items-center gap-3 w-full">
            <div className="w-24 h-24 rounded-full bg-background flex items-center justify-center shadow-[var(--shadow-neu-convex)] mb-1">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontSize: 48, fontVariationSettings: "'FILL' 1" }}
              >
                icecream
              </span>
            </div>
            <h1 className="text-3xl font-bold text-primary text-center">
              EskrimKuy
            </h1>
            <p className="text-base text-on-surface-variant text-center">
              Silakan masuk ke akun Anda
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <label
                className="text-sm font-semibold text-on-surface-variant ml-3 tracking-wide"
                htmlFor="username"
              >
                USERNAME
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant pointer-events-none">
                  person
                </span>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full h-12 pl-11 pr-4 rounded-lg bg-background text-on-surface text-base border-none focus:outline-none focus:ring-0 shadow-[var(--shadow-neu-concave)] placeholder:text-outline-variant transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label
                className="text-sm font-semibold text-on-surface-variant ml-3 tracking-wide"
                htmlFor="password"
              >
                PASSWORD
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant pointer-events-none">
                  lock
                </span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full h-12 pl-11 pr-4 rounded-lg bg-background text-on-surface text-base border-none focus:outline-none focus:ring-0 shadow-[var(--shadow-neu-concave)] placeholder:text-outline-variant transition-all"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="text-sm text-error text-center bg-error-container/30 rounded-lg py-2 px-4">
                {error}
              </div>
            )}

            <div className="h-1" />

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-lg bg-background flex items-center justify-center gap-2 shadow-[var(--shadow-neu-convex)] hover:shadow-[var(--shadow-neu-hover)] active:shadow-[var(--shadow-neu-pressed)] transition-all disabled:opacity-50"
            >
              <span className="text-sm font-semibold text-primary tracking-wide">
                {loading ? "Memproses..." : "Masuk"}
              </span>
              {!loading && (
                <span className="material-symbols-outlined text-primary">
                  login
                </span>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
