import { useState } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { BadgeCheck, Globe, Mail, MapPin, MessageCircleMore, Phone, Star } from "lucide-react";
import { galleryImages } from "@/lib/company-data";
import { InfoDialog, QuoteLink, WhatsAppIcon, WhatsAppLink, whatsappLink } from "@/components/company-actions";
import { ProductsTab } from "@/components/products-tab";
import { ServicesTab } from "@/components/services-tab";
import { ReferencesTab } from "@/components/references-tab";
import { DocumentsTab } from "@/components/documents-tab";
import { AboutTab } from "@/components/about-tab";

const tabs = [
  { id: "urunler", label: "Ürünler", underline: "after:w-[150px]" },
  { id: "hizmetler", label: "Hizmetler", underline: "after:w-[168px]" },
  { id: "referanslar", label: "Referanslar", underline: "after:w-[164px]" },
  { id: "belgeler", label: "Belgeler ve Kataloglar", underline: "after:w-[250px]" },
  { id: "hakkimizda", label: "Hakkımızda", underline: "after:w-[166px]" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function isTabId(value: string): value is TabId {
  return tabs.some((tab) => tab.id === value);
}

export function CompanyProfile() {
  const { tab } = useSearch({ from: "/" });
  const activeTab: TabId = isTabId(tab) ? tab : "urunler";
  const compactSummary = activeTab === "urunler" || activeTab === "referanslar" || activeTab === "hakkimizda";
  const [selectedImage, setSelectedImage] = useState(0);
  const [messageOpen, setMessageOpen] = useState(false);
  const hero = galleryImages[selectedImage] ?? galleryImages[0]!;

  return (
    <>
      <section aria-label="KCR Metal firma özeti" className="grid grid-cols-1 gap-5 min-[1181px]:grid-cols-[31%_minmax(0,1fr)]">
        <div className={`relative overflow-hidden rounded-xl border border-border bg-card shadow-xs ${compactSummary ? "h-[362px]" : "h-[370px]"}`}>
          <div className="flex items-start gap-[18px] p-5 max-2xl:gap-3">
            <div className="flex h-[124px] w-[122px] shrink-0 flex-col items-center justify-center rounded-xl bg-white shadow-[0_2px_8px_oklch(0.2_0.02_250_/_8%)] max-2xl:h-[112px] max-2xl:w-[104px]">
              <span className="text-[32px] font-black leading-none tracking-tight max-2xl:text-[28px]">KCR</span>
              <span className="mt-2 text-[15px] font-medium tracking-[0.28em] max-2xl:text-[13px]">METAL</span>
            </div>
            <div className="min-w-0 pt-1">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-[30px] font-extrabold leading-9 tracking-[-0.03em] max-2xl:text-[25px]">KCR Metal</h1>
                <BadgeCheck className="size-[25px] shrink-0 fill-primary text-white" strokeWidth={1.8} aria-label="Onaylı firma" />
              </div>
              <p className="mt-1 whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] max-2xl:text-[12px]">Çelik Profil · Metal Tedarik · Konstrüksiyon</p>
              <div className="mt-2 flex items-center gap-1.5 whitespace-nowrap text-[14px] max-2xl:text-[12px]">
                <span className="flex gap-0.5 text-gold" aria-label="5 üzerinden 5 yıldız">
                  {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-[18px] fill-current" strokeWidth={1.5} />)}
                </span>
                <strong className="ml-1">5.0</strong>
                <span>(18 Değerlendirme)</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[15px] max-2xl:text-[13px]">
                <MapPin className="size-[19px] text-primary" />
                <span>Balıkesir, Türkiye</span>
              </div>
            </div>
          </div>

          <div className={`absolute left-7 right-7 text-[15px] max-2xl:text-[12px] ${compactSummary ? "top-[166px]" : "top-[174px]"}`}>
            <div className="grid grid-cols-[0.9fr_1.2fr] items-center gap-3">
              <a href="tel:+905051234567" className="flex min-w-0 items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
                <Phone className="size-[20px] shrink-0 text-primary" />
                <span className="truncate">0505 123 45 67</span>
              </a>
              <a href="mailto:kcrmetal@gmail.com" className="flex min-w-0 items-center gap-2 border-l border-border pl-5 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
                <Mail className="size-[20px] shrink-0 text-primary" />
                <span className="truncate">kcrmetal@gmail.com</span>
              </a>
            </div>
            <a href="https://www.kcrmetal.com" target="_blank" rel="noreferrer" className="mt-[22px] flex items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
              <Globe className="size-[20px] text-primary" />
              <span>www.kcrmetal.com</span>
            </a>
          </div>

          <div className="absolute bottom-[70px] left-7 right-7 grid grid-cols-2 gap-3">
            <QuoteLink subject="KCR Metal firması" variant="solid" className="px-2 max-2xl:text-[13px]" />
            <button type="button" onClick={() => setMessageOpen(true)} className="inline-flex h-[43px] items-center justify-center gap-2 rounded-md border border-primary bg-card px-2 text-[16px] font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-2xl:text-[13px]">
              <MessageCircleMore className="size-[22px]" strokeWidth={1.8} />
              <span>Mesaj gönder</span>
            </button>
          </div>
          <WhatsAppLink className="absolute bottom-4 left-7 right-7" />
        </div>

        <div className="min-w-0">
          <div className={`overflow-hidden rounded-xl bg-secondary ${compactSummary ? "h-[249px]" : "h-[251px]"}`}>
            <img key={hero.src} src={hero.src} alt={hero.alt} width={1017} height={251} fetchPriority="high" className="size-full animate-in fade-in-0 object-cover duration-300" />
          </div>
          <div className="mt-[15px] grid grid-cols-5 gap-[15px]">
            {galleryImages.slice(1).map((image, index) => (
              <button
                type="button"
                key={image.src}
                onClick={() => setSelectedImage(selectedImage === index + 1 ? 0 : index + 1)}
                aria-label={`${image.alt} fotoğrafını büyüt`}
                aria-pressed={selectedImage === index + 1}
                className={`overflow-hidden rounded-lg border-2 border-transparent transition-[border-color,transform] hover:-translate-y-0.5 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[active=true]:border-primary ${compactSummary ? "h-[92px]" : "h-[94px]"}`}
                data-active={selectedImage === index + 1}
              >
                <img src={image.src} alt="" width={image.width} height={image.height} className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="Firma profili sekmeleri" className="mt-4 overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
        <div className="grid h-[48px] min-w-[720px] grid-cols-5">
          {tabs.map((item) => {
            const label = item.id === "belgeler" && (activeTab === "belgeler" || activeTab === "hizmetler") ? "Firma Belgeleri" : item.label;
            const active = item.id === activeTab;
            return (
              <Link
                key={item.id}
                to="/"
                search={(previous) => ({ ...previous, tab: item.id })}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center justify-center px-3 text-[18px] font-semibold transition-colors after:absolute after:bottom-0 after:left-1/2 after:h-1 after:-translate-x-1/2 after:bg-primary focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ring ${item.underline} ${active ? "text-primary after:block" : "text-foreground after:hidden hover:bg-secondary/60"}`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className={activeTab === "belgeler" ? "mt-2" : "mt-4"}>
        {activeTab === "urunler" ? <ProductsTab /> : null}
        {activeTab === "hizmetler" ? <ServicesTab /> : null}
        {activeTab === "referanslar" ? <ReferencesTab /> : null}
        {activeTab === "belgeler" ? <DocumentsTab /> : null}
        {activeTab === "hakkimizda" ? <AboutTab /> : null}
      </div>

      <InfoDialog open={messageOpen} onOpenChange={setMessageOpen} title="KCR Metal’e mesaj gönder" description="Size en uygun iletişim kanalını seçin. Mesajınız seçtiğiniz uygulamada hazır olarak açılır.">
        <div className="grid gap-3">
          <a href="mailto:kcrmetal@gmail.com?subject=KCR%20Metal%20-%20Mesaj" className="flex items-center gap-3 rounded-lg border border-border p-4 font-semibold transition-colors hover:border-primary hover:bg-secondary">
            <span className="rounded-md bg-secondary p-2 text-primary"><MessageCircleMore className="size-5" /></span>
            E-posta ile mesaj gönder
          </a>
          <a href={whatsappLink("Merhaba, KCR Metal ile iletişime geçmek istiyorum.")} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-border p-4 font-semibold transition-colors hover:border-primary hover:bg-secondary">
            <span className="rounded-md bg-secondary p-2 text-primary"><WhatsAppIcon className="size-5" /></span>
            WhatsApp ile mesaj gönder
          </a>
          <a href="tel:+905051234567" className="flex items-center gap-3 rounded-lg border border-border p-4 font-semibold transition-colors hover:border-primary hover:bg-secondary">
            <span className="rounded-md bg-secondary p-2 text-primary"><Phone className="size-5" /></span>
            0505 123 45 67 numarasını ara
          </a>
        </div>
      </InfoDialog>
    </>
  );
}
