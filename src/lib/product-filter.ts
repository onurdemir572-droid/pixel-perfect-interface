import type { Product } from "./company-data";

export function filterProducts(items: Product[], filters: { q: string; categories: string; materials: string; stock: string }) {
  const values = (value: string) => value.split(",").filter(Boolean);
  const categories = values(filters.categories);
  const materials = values(filters.materials);
  const stock = values(filters.stock);
  const query = filters.q.trim().toLocaleLowerCase("tr-TR");
  return items.filter((item) =>
    (!query || item.name.toLocaleLowerCase("tr-TR").includes(query)) &&
    (!categories.length || categories.includes(item.category)) &&
    (!materials.length || materials.includes(item.material)) &&
    (!stock.length || stock.includes(item.inStock ? "var" : "yok")),
  );
}