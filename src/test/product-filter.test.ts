import { describe, expect, it } from "vitest";
import { filterProducts } from "@/lib/product-filter";
import type { Product } from "@/lib/company-data";

const items: Product[] = [
  { name: "Kutu Profil", category: "Kutu Profiller", material: "S235", inStock: true, image: "" },
  { name: "IPE 160 Profil", category: "IPE / HEA Profiller", material: "S275", inStock: true, image: "" },
  { name: "Çelik Boru", category: "Boru Profiller", material: "S355", inStock: false, image: "" },
];
const defaults = { q: "", categories: "", materials: "", stock: "var" };
describe("Product filters", () => {
  it("shows only in-stock items when stock is selected", () => {
    expect(filterProducts(items, defaults).map(item => item.name)).toEqual(["Kutu Profil", "IPE 160 Profil"]);
  });
  it("searches product names", () => {
    expect(filterProducts(items, { ...defaults, q: " IPE 160 " }).map(item => item.name)).toEqual(["IPE 160 Profil"]);
  });
  it("restricts results to selected categories", () => {
    expect(filterProducts(items, { ...defaults, categories: "Kutu Profiller" }).map(item => item.name)).toEqual(["Kutu Profil"]);
  });
  it("combines material and out-of-stock selection", () => {
    expect(filterProducts(items, { ...defaults, materials: "S355", stock: "yok" }).map(item => item.name)).toEqual(["Çelik Boru"]);
  });
});