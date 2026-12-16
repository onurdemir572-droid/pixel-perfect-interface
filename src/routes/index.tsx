import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";
import { CompanyProfile } from "@/components/company-profile";

const companySearchSchema = z.object({
  tab: z.string().default("urunler").catch("urunler"),
  q: z.string().default("").catch(""),
  view: z.string().default("grid").catch("grid"),
  categories: z.string().default("").catch(""),
  stock: z.string().default("var").catch("var"),
  materials: z.string().default("").catch(""),
});

export const Route = createFileRoute("/")({
  validateSearch: companySearchSchema,
  head: () => ({
    meta: [
      { title: "KCR Metal | İnşaat Çevrem Firma Profili" },
      { name: "description", content: "KCR Metal çelik profil, metal tedarik ve konstrüksiyon ürünleri, hizmetleri, referansları ve firma belgeleri." },
      { property: "og:title", content: "KCR Metal | İnşaat Çevrem Firma Profili" },
      { property: "og:description", content: "KCR Metal’in ürünlerini, hizmetlerini, referanslarını ve firma bilgilerini inceleyin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1650px] px-9 pb-8 pt-[17px] max-2xl:px-6 max-sm:px-4">
        <CompanyProfile />
      </main>
    </div>
  );
}
