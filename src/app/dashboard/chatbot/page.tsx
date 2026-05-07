"use client";

import { useState, useRef, useEffect } from "react";
import { getStoredAdmin } from "@/lib/auth";
import { sendChatMessage } from "@/lib/api";

interface Message {
  role: "admin" | "bot";
  text: string;
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Halo! Saya EskrimKuy Assistant. Tanya apa saja seputar data toko — pelanggan, transaksi, token, cabang, dan lainnya.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const admin = getStoredAdmin();
    if (!admin) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "admin", text: userMsg }]);
    setLoading(true);

    try {
      const result = await sendChatMessage(userMsg, admin.id_cabang);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: result.reply || "Maaf, saya tidak bisa memproses permintaan itu." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Maaf, terjadi kesalahan saat menghubungi server. Coba lagi nanti.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col h-full overflow-hidden relative">
      <header className="px-8 py-5 flex-shrink-0 z-10 bg-background relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full shadow-[var(--shadow-neu-convex)] flex items-center justify-center bg-primary-container text-on-primary-container">
            <span
              className="material-symbols-outlined text-xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              smart_toy
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary leading-tight">
              EskrimKuy Assistant
            </h1>
            <p className="text-sm text-on-surface-variant">
              Online &bull; Siap membantu
            </p>
          </div>
        </div>
        <div className="h-1 w-full rounded-full shadow-[var(--shadow-neu-concave)] mt-4 opacity-50" />
      </header>

      <div className="flex-1 overflow-y-auto px-8 py-5 flex flex-col gap-5">
        {messages.map((msg, i) =>
          msg.role === "admin" ? (
            <div key={i} className="flex justify-end items-end gap-3 w-full">
              <div className="max-w-[70%] bg-background shadow-[var(--shadow-neu-convex)] rounded-3xl rounded-br-sm p-5 text-on-surface">
                <p>{msg.text}</p>
              </div>
            </div>
          ) : (
            <div key={i} className="flex justify-start items-end gap-3 w-full">
              <div className="w-8 h-8 rounded-full shadow-[var(--shadow-neu-convex)] flex-shrink-0 flex items-center justify-center bg-primary-container text-on-primary-container mb-1">
                <span
                  className="material-symbols-outlined text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  smart_toy
                </span>
              </div>
              <div className="max-w-[70%] bg-background shadow-[var(--shadow-neu-concave)] rounded-3xl rounded-bl-sm p-5 text-on-surface-variant">
                <p dangerouslySetInnerHTML={{ __html: formatBotText(msg.text) }} />
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex justify-start items-end gap-3 w-full">
            <div className="w-8 h-8 rounded-full shadow-[var(--shadow-neu-convex)] flex-shrink-0 flex items-center justify-center bg-primary-container text-on-primary-container mb-1">
              <span
                className="material-symbols-outlined text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
            </div>
            <div className="bg-background shadow-[var(--shadow-neu-concave)] rounded-3xl rounded-bl-sm p-5">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} className="h-16" />
      </div>

      <div className="px-8 py-5 flex-shrink-0 bg-background relative z-10 pb-8 md:pb-5">
        <form onSubmit={handleSend} className="flex items-center gap-3">
          <div className="flex-1 relative rounded-2xl shadow-[var(--shadow-neu-concave)] bg-background h-14 flex items-center px-5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik pesan..."
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-on-surface placeholder-outline p-0"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="w-14 h-14 rounded-2xl shadow-[var(--shadow-neu-convex)] flex items-center justify-center text-primary hover:shadow-[var(--shadow-neu-pressed)] transition-shadow bg-background flex-shrink-0 disabled:opacity-40"
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              send
            </span>
          </button>
        </form>
      </div>
    </main>
  );
}

function formatBotText(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
    .replace(/\n/g, "<br />");
}
