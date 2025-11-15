"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "clicker:count";

export default function Clicker() {
  const [count, setCount] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? parseInt(saved, 10) : 0;
      return Number.isNaN(parsed) ? 0 : parsed;
    } catch {
      return 0;
    }
  });

  // Persist on change (client-only)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(count));
    } catch {
      // ignore write errors
    }
  }, [count]);

  const increment = () => setCount((c) => c + 1);
  const reset = () => setCount(0);

  return (
    <section aria-label="Clicker" style={{ marginTop: 24, width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "16px 0",
        }}
      >
        <div
          aria-live="polite"
          style={{ fontSize: 48, fontWeight: 700, lineHeight: 1 }}
        >
          {count}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={increment}
            aria-label="Increase count by one"
            style={{
              height: 40,
              padding: "0 16px",
              borderRadius: 999,
              border: "1px solid #e5e5e5",
              background: "#111",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            +1
          </button>
          <button
            onClick={reset}
            aria-label="Reset count to zero"
            style={{
              height: 40,
              padding: "0 16px",
              borderRadius: 999,
              border: "1px solid #e5e5e5",
              background: "transparent",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
