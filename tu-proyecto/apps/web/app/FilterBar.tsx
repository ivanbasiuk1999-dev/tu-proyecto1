"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function FilterBar({
  categories,
}: {
  categories: Array<{ slug: string; name: string }>;
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const [city, setCity] = useState(sp.get("city") ?? "");
  const [category, setCategory] = useState(sp.get("category") ?? "");

  useEffect(() => {
    setCity(sp.get("city") ?? "");
    setCategory(sp.get("category") ?? "");
  }, [sp]);

  function apply() {
    const qs = new URLSearchParams();
    if (city.trim()) qs.set("city", city.trim());
    if (category) qs.set("category", category);
    router.push("/" + (qs.toString() ? `?${qs.toString()}` : ""));
  }

  function clearAll() {
    router.push("/");
  }

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", margin: "16px 0" }}>
      <input
        placeholder="Ciudad (ej. Córdoba)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: 8 }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8 }}>
        <option value="">Todas las categorías</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <button onClick={apply} style={{ padding: "8px 12px" }}>
        Aplicar
      </button>
      <button onClick={clearAll} style={{ padding: "8px 12px" }}>
        Limpiar
      </button>
    </div>
  );
}
