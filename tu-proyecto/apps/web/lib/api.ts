export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

export async function getCategories() {
  const r = await fetch(`${API_BASE}/categories`, { cache: "no-store" });
  if (!r.ok) throw new Error("Error /categories");
  return r.json() as Promise<Array<{ id: string; slug: string; name: string }>>;
}

export async function getPublicServices(params?: { city?: string; category?: string }) {
  const qs = new URLSearchParams();
  if (params?.city) qs.set("city", params.city);
  if (params?.category) qs.set("category", params.category);
  const r = await fetch(`${API_BASE}/public-services?${qs.toString()}`, { cache: "no-store" });
  if (!r.ok) throw new Error("Error /public-services");
  return r.json() as Promise<Array<{
    id: string;
    title: string;
    basePriceCents: number;
    currency: string;
    city: string | null;
    template: { slug: string; title: string; category: { slug: string; name: string } };
    provider: { user: { fullName: string }; city: string | null };
  }>>;
}

export function money(cents: number, currency: string) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(cents / 100);
}
