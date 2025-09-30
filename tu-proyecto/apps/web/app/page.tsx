import FilterBar from "./FilterBar";
import { getCategories, getPublicServices, money } from "@/lib/api";

export default async function Page({ searchParams }:{ searchParams?: { city?: string; category?: string }}) {
  const [cats, services] = await Promise.all([
    getCategories(),
    getPublicServices({ city: searchParams?.city, category: searchParams?.category }),
  ]);

  return (
    <main style={{ padding:24 }}>
      <h1>Marketplace de servicios</h1>
      <FilterBar categories={cats.map(c=>({ slug:c.slug, name:c.name }))} />

      <h2>Servicios publicados</h2>
      <ul style={{ display:"grid", gap:12, padding:0, listStyle:"none" }}>
        {services.map(s => (
          <li key={s.id} style={{ border:"1px solid #ddd", padding:12, borderRadius:8 }}>
            <div style={{ fontWeight:600 }}>{s.title}</div>
            <div>{money(s.basePriceCents, s.currency)}</div>
            <div style={{ fontSize:12, opacity:0.75 }}>
              {s.template.category.name} · {s.template.title}
            </div>
            <div style={{ fontSize:12 }}>{s.provider.user.fullName}{s.city ? ` · ${s.city}` : ""}</div>
          </li>
        ))}
      </ul>
      {services.length === 0 && <p>No hay resultados con esos filtros.</p>}
    </main>
  );
}
