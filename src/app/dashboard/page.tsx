"use client";

import { useEffect, useState, useCallback } from "react";
import { getStoredAdmin } from "@/lib/auth";
import { fetchDashboard, DashboardData } from "@/lib/api";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function formatRupiah(n: number) {
  if (n >= 1_000_000) return `Rp ${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `Rp ${(n / 1_000).toFixed(0)}rb`;
  return `Rp ${n.toLocaleString("id-ID")}`;
}

function StatCard({
  label,
  value,
  icon,
  iconColor,
}: {
  label: string;
  value: string;
  icon: string;
  iconColor: string;
}) {
  return (
    <div className="bg-background rounded-2xl p-6 shadow-[var(--shadow-neu-convex)] flex flex-col gap-3">
      <div className="flex justify-between items-center text-on-surface-variant">
        <span className="text-sm font-semibold tracking-wide">{label}</span>
        <span className={`material-symbols-outlined ${iconColor}`}>
          {icon}
        </span>
      </div>
      <div className="text-3xl font-bold text-on-surface">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    const admin = getStoredAdmin();
    if (!admin) return;
    try {
      const result = await fetchDashboard(admin.id_cabang);
      setData(result);
    } catch {
      console.error("Gagal memuat data dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <main className="p-8 flex flex-col gap-8">
        <h1 className="text-2xl font-bold text-primary">Dashboard Overview</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-background rounded-2xl p-6 shadow-[var(--shadow-neu-convex)] h-28 animate-pulse"
            />
          ))}
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="p-8">
        <div className="bg-background rounded-2xl p-8 shadow-[var(--shadow-neu-convex)] text-center">
          <span className="material-symbols-outlined text-error text-4xl mb-2">
            error
          </span>
          <p className="text-on-surface-variant">
            Gagal memuat data. Pastikan server n8n aktif.
          </p>
          <button
            onClick={() => {
              setLoading(true);
              loadData();
            }}
            className="mt-4 px-6 py-2 rounded-xl shadow-[var(--shadow-neu-convex)] hover:shadow-[var(--shadow-neu-pressed)] transition-all text-primary text-sm font-semibold"
          >
            Coba Lagi
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-8 flex flex-col gap-8">
      <h1 className="text-2xl font-bold text-primary">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Pelanggan"
          value={data.total_pelanggan.toLocaleString("id-ID")}
          icon="groups"
          iconColor="text-tertiary"
        />
        <StatCard
          label="Transaksi Hari Ini"
          value={data.transaksi_hari_ini.toLocaleString("id-ID")}
          icon="receipt_long"
          iconColor="text-secondary"
        />
        <StatCard
          label="Pendapatan Bulan Ini"
          value={formatRupiah(data.pendapatan_bulan_ini)}
          icon="account_balance_wallet"
          iconColor="text-primary"
        />
        <StatCard
          label="Token Diklaim Hari Ini"
          value={data.token_diklaim_hari_ini.toLocaleString("id-ID")}
          icon="stars"
          iconColor="text-on-tertiary-container"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-background rounded-2xl p-6 shadow-[var(--shadow-neu-convex)] flex flex-col gap-4">
          <h3 className="text-lg font-bold text-on-surface">
            Pendapatan (7 Hari Terakhir)
          </h3>
          <div className="h-64 shadow-[var(--shadow-neu-concave)] rounded-xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.pendapatan_7_hari}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d5c2c6" />
                <XAxis
                  dataKey="tanggal"
                  tick={{ fontSize: 12, fill: "#514347" }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#514347" }}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value) => [
                    `Rp ${Number(value).toLocaleString("id-ID")}`,
                    "Pendapatan",
                  ]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "none",
                    boxShadow: "4px 4px 8px #b8bec9, -4px -4px 8px #ffffff",
                    background: "#E0E5EC",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#864d61"
                  strokeWidth={3}
                  dot={{ fill: "#864d61", r: 4 }}
                  activeDot={{ r: 6, fill: "#ffb7ce" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-background rounded-2xl p-6 shadow-[var(--shadow-neu-convex)] flex flex-col gap-4">
          <h3 className="text-lg font-bold text-on-surface">
            Transaksi per Cabang
          </h3>
          <div className="h-64 shadow-[var(--shadow-neu-concave)] rounded-xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.transaksi_per_cabang}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d5c2c6" />
                <XAxis
                  dataKey="cabang"
                  tick={{ fontSize: 11, fill: "#514347" }}
                />
                <YAxis tick={{ fontSize: 12, fill: "#514347" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "none",
                    boxShadow: "4px 4px 8px #b8bec9, -4px -4px 8px #ffffff",
                    background: "#E0E5EC",
                  }}
                />
                <Bar
                  dataKey="total"
                  fill="#3a675a"
                  radius={[8, 8, 0, 0]}
                  name="Transaksi"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-background rounded-2xl p-6 shadow-[var(--shadow-neu-convex)] flex flex-col gap-4 mb-8">
        <h3 className="text-lg font-bold text-on-surface">
          Transaksi Terbaru
        </h3>
        <div className="overflow-x-auto shadow-[var(--shadow-neu-concave)] rounded-xl p-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-on-surface-variant text-sm font-semibold border-b border-surface-container-high">
                <th className="p-3">No Transaksi</th>
                <th className="p-3">Cabang</th>
                <th className="p-3">Total</th>
                <th className="p-3">Metode Bayar</th>
                <th className="p-3">Tanggal</th>
              </tr>
            </thead>
            <tbody className="text-base text-on-surface">
              {data.transaksi_terbaru.map((trx) => (
                <tr
                  key={trx.id_transaksi}
                  className="border-b border-surface-container-high hover:bg-surface-container-low transition-colors"
                >
                  <td className="p-3 font-medium">{trx.id_transaksi}</td>
                  <td className="p-3">{trx.cabang}</td>
                  <td className="p-3">
                    Rp {trx.total.toLocaleString("id-ID")}
                  </td>
                  <td className="p-3">
                    <span className="shadow-[var(--shadow-neu-convex)] px-3 py-1 rounded-full text-xs text-primary bg-primary-container/20">
                      {trx.metode_bayar}
                    </span>
                  </td>
                  <td className="p-3 text-on-surface-variant text-sm">
                    {trx.tanggal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
