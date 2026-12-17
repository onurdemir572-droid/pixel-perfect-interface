import { useState, type ReactNode } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronUp, Grid2X2, List, Search } from "lucide-react";
import { products } from "@/lib/company-data";
import { filterProducts } from "@/lib/product-filter";
import { QuoteLink, WhatsAppLink } from "@/components/company-actions";
import { cn } from "@/lib/utils";
import { CardModule } from "@/components/card-module";

const categories = [["Kutu Profiller", 24], ["IPE / HEA Profiller", 16], ["Sac Levhalar", 12], ["Boru Profiller", 18]] as const;
const materials = [["S235", 28], ["S275", 18], ["S355", 14], ["Galvanizli", 10]] as const;

function selectedValues(value: string) {
  return value.split(",").filter(Boolean);
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="border-b border-border px-6 py-3 last:border-0">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between rounded-sm text-left text-[20px] font-bold focus-visible:outline-2 focus-visible:outline-ring">
        {title}
        <ChevronUp className={cn("size-5 transition-transform", !open && "rotate-180")} />
      </button>
      {open ? <div className="mt-2 grid gap-1.5">{children}</div> : null}
    </section>
  );
}

export function ProductsTab() {
  const { q, view, categories: categoryParam, stock, materials: materialParam } = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const selectedCategories = selectedValues(categoryParam);
  const selectedMaterials = selectedValues(materialParam);
  const selectedStock = selectedValues(stock);
  const normalizedQuery = q.trim().toLocaleLowerCase("tr-TR");

  const filteredProducts = filterProducts(products, { q, categories: categoryParam, materials: materialParam, stock });

  const hasFilters = Boolean(normalizedQuery || selectedCategories.length || selectedMaterials.length || selectedStock.join(",") !== "var");

  function updateList(key: "categories" | "materials" | "stock", current: string[], value: string) {
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    void navigate({ to: ".", search: (previous) => ({ ...previous, [key]: next.join(",") }) });
  }

  function resetFilters() {
    void navigate({ to: ".", search: (previous) => ({ ...previous, q: "", categories: "", materials: "", stock: "var" }) });
  }

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)] 2xl:grid-cols-[285px_minmax(0,1fr)]">
      <aside aria-label="Ürün filtreleri" className="overflow-hidden rounded-xl border border-border bg-card py-1">
        <FilterGroup title="Kategoriler">
          {categories.map(([category, count]) => (
            <label key={category} className="flex cursor-pointer items-center gap-2.5 text-[16px] leading-6">
              <input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => updateList("categories", selectedCategories, category)} className="size-[17px] shrink-0 accent-primary" style={{}} />
              <span>{category} ({count})</span>
            </label>
          ))}
        </FilterGroup>
        <FilterGroup title="Stok durumu">
          <label className="flex cursor-pointer items-center gap-2.5 text-[16px] leading-6">
            <input type="checkbox" checked={selectedStock.includes("var")} onChange={() => updateList("stock", selectedStock, "var")} className="size-[17px] accent-primary" style={{}} />
            <span>Stokta var (64)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-[16px] leading-6">
            <input type="checkbox" checked={selectedStock.includes("yok")} onChange={() => updateList("stock", selectedStock, "yok")} className="size-[17px] accent-primary" style={{}} />
            <span>Stokta yok (6)</span>
          </label>
        </FilterGroup>
        <FilterGroup title="Malzeme">
          {materials.map(([material, count]) => (
            <label key={material} className="flex cursor-pointer items-center gap-2.5 text-[16px] leading-6">
              <input type="checkbox" checked={selectedMaterials.includes(material)} onChange={() => updateList("materials", selectedMaterials, material)} className="size-[17px] shrink-0 accent-primary" style={{}} />
              <span>{material} ({count})</span>
            </label>
          ))}
        </FilterGroup>
      </aside>

      <section aria-label="Ürün listesi" className="min-w-0">
        <label className="flex h-[43px] items-center gap-3 rounded-md border border-primary bg-card px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring">
          <Search className="size-[24px] shrink-0 text-primary" />
          <span className="sr-only">Ürünlerde ara</span>
          <input value={q} onChange={(event) => void navigate({ to: ".", replace: true, search: (previous) => ({ ...previous, q: event.target.value }) })} placeholder="Bu mağazanın ürünlerinde ara..." style={{}} className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground" />
        </label>
        <div className="mb-3 mt-4 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <h2 className="text-[28px] font-extrabold tracking-tight">Ürünler</h2>
            <span className="border-l border-border pl-5 text-[16px] text-muted-foreground">{hasFilters ? filteredProducts.length : 64} ürün</span>
          </div>
          <div className="flex overflow-hidden rounded-md border border-border" aria-label="Görünüm seçimi">
            <button type="button" onClick={() => void navigate({ to: ".", search: (previous) => ({ ...previous, view: "grid" }) })} aria-label="Izgara görünümü" aria-pressed={view !== "list"} className={cn("flex size-[36px] items-center justify-center transition-colors", view !== "list" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
              <Grid2X2 className="size-5" />
            </button>
            <button type="button" onClick={() => void navigate({ to: ".", search: (previous) => ({ ...previous, view: "list" }) })} aria-label="Liste görünümü" aria-pressed={view === "list"} className={cn("flex size-[36px] items-center justify-center border-l border-border transition-colors", view === "list" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
              <List className="size-5" />
            </button>
          </div>
        </div>

        {filteredProducts.length ? (
          <div className={cn("grid gap-4", view === "list" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4")}>
            {filteredProducts.map((product, index) => (
              <CardModule key={product.name} title={product.name} image={product.image} description="Ürün bilgileri ve teklif seçenekleri" details={<dl className="grid grid-cols-[auto_1fr] gap-x-5"><dt className="text-muted-foreground">Kategori</dt><dd>{product.category}</dd><dt className="text-muted-foreground">Malzeme</dt><dd>{product.material}</dd><dt className="text-muted-foreground">Stok durumu</dt><dd>{product.inStock ? "Stokta var" : "Stokta yok"}</dd></dl>} className={cn("overflow-hidden rounded-lg border border-border bg-card p-3 shadow-xs", view === "list" && "sm:grid sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-5")}>
                <img src={product.image} alt={product.name} width={268} height={163} loading={index < 4 ? "eager" : "lazy"} className={cn("aspect-[1.64] w-full rounded-md object-cover", view === "list" && "sm:h-full")} />
                <div className={cn(view === "list" && "flex flex-col justify-center")}>
                  <h3 className="mt-2 min-h-[22px] text-[17px] font-bold leading-[1.25] tracking-[-0.02em] max-2xl:text-[15px]">{product.name}</h3>
                  <p className={cn("mt-1.5 flex items-center gap-2 text-[14px] font-medium", product.inStock ? "text-whatsapp" : "text-muted-foreground")}>
                    <span className={cn("size-2 rounded-full", product.inStock ? "bg-whatsapp" : "bg-muted-foreground")} />
                    {product.inStock ? "Stokta var" : "Stokta yok"}
                  </p>
                  <div className={cn("mt-2 grid gap-2", view === "list" && "sm:max-w-[440px] sm:grid-cols-2")}>
                    <QuoteLink subject={product.name} label="Fiyat iste" className="h-[33px] gap-1.5 px-2 text-[15px] max-2xl:text-[12px]" />
                    <WhatsAppLink subject={product.name} className="h-[33px] gap-1.5 px-2 text-[14px] max-2xl:text-[11px] [&_span:first-child]:size-[20px]" />
                  </div>
                </div>
              </CardModule>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-card px-6 py-16 text-center">
            <Search className="mx-auto size-8 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-bold">Ürün bulunamadı</h3>
            <p className="mt-2 text-muted-foreground">Arama veya filtre ölçütlerinizi değiştirmeyi deneyin.</p>
            <button type="button" onClick={resetFilters} className="mt-5 rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:bg-primary-hover">Filtreleri temizle</button>
          </div>
        )}
      </section>
    </div>
  );
}
