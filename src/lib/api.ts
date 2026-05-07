const N8N_BASE = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || "https://bevanalqa.app.n8n.cloud/webhook";

export interface DashboardData {
  total_pelanggan: number;
  transaksi_hari_ini: number;
  pendapatan_bulan_ini: number;
  token_diklaim_hari_ini: number;
  pendapatan_7_hari: { tanggal: string; total: number }[];
  transaksi_per_cabang: { cabang: string; total: number }[];
  transaksi_terbaru: {
    id_transaksi: string;
    cabang: string;
    total: number;
    metode_bayar: string;
    tanggal: string;
  }[];
}

export async function fetchDashboard(id_cabang: number): Promise<DashboardData> {
  const res = await fetch(`${N8N_BASE}/admin-dashboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_cabang }),
  });
  return res.json();
}

export async function sendChatMessage(
  message: string,
  id_cabang: number
): Promise<{ reply: string }> {
  const res = await fetch(`${N8N_BASE}/admin-chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, id_cabang }),
  });
  return res.json();
}
