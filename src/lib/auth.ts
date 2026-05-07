const N8N_BASE = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || "https://bevanalqa.app.n8n.cloud/webhook";

export interface Admin {
  id: number;
  nama: string;
  username: string;
  cabang: string;
  id_cabang: number;
}

export async function loginAdmin(
  username: string,
  password: string
): Promise<{ success: boolean; admin?: Admin; error?: string }> {
  try {
    const res = await fetch(`${N8N_BASE}/admin-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    return data;
  } catch {
    return { success: false, error: "Gagal terhubung ke server" };
  }
}

export function getStoredAdmin(): Admin | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("eskrimkuy_admin");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function storeAdmin(admin: Admin) {
  localStorage.setItem("eskrimkuy_admin", JSON.stringify(admin));
}

export function clearAdmin() {
  localStorage.removeItem("eskrimkuy_admin");
}
