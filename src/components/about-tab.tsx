import { Boxes, Clock3, Globe, Layers3, Mail, MapPin, Phone, Truck, Wrench } from "lucide-react";
import { aboutImage } from "@/lib/company-data";

const activities = [
  { icon: Boxes, title: "Çelik profil imalatı", description: "Kutu, IPE/HEA, U ve özel profillerde ihtiyaca uygun imalat." },
  { icon: Wrench, title: "Metal konstrüksiyon", description: "Endüstriyel ve yapısal çelik konstrüksiyon üretimi." },
  { icon: Truck, title: "Çelik ürün tedariki", description: "Sac, levha, boru ve çeşitli çelik profillerin güvenilir tedariki." },
  { icon: Layers3, title: "Proje bazlı çözümler", description: "Uygulama ihtiyacına göre kesim, hazırlık ve toplu tedarik desteği." },
];

export function AboutTab() {
  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2.3fr)_minmax(360px,1fr)]">
      <section className="rounded-xl border border-border bg-card p-8 shadow-xs max-2xl:p-6" aria-labelledby="about-title">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(300px,1fr)]">
          <div>
            <h2 id="about-title" className="text-[32px] font-extrabold leading-tight tracking-[-0.03em]">KCR Metal hakkında</h2>
            <p className="mt-4 text-[18px] leading-[1.45] max-2xl:text-[16px]">
              KCR Metal, çelik profil imalatı, metal konstrüksiyon üretimi ve çelik ürün tedariki alanlarında faaliyet gösteren, sanayi ve inşaat sektörlerine çözüm sunan bir metal firmasıdır. İhtiyaca uygun, kaliteli ve zamanında tedarik anlayışıyla projelerinize güvenilir çelik çözümleri sağlar.
            </p>
          </div>
          <img src={aboutImage.src} alt="KCR Metal üretim tesisinde çalışan usta" width={aboutImage.width} height={aboutImage.height} loading="lazy" className="h-[210px] w-full rounded-xl object-cover md:mt-1" />
        </div>

        <h3 className="mb-3 mt-3 text-[24px] font-extrabold tracking-[-0.02em]">Faaliyet alanları</h3>
        <div className="grid gap-2">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.title} className="grid grid-cols-[56px_minmax(210px,0.75fr)_1px_minmax(0,1.5fr)] items-center gap-4 rounded-lg border border-border px-3 py-2 text-[16px] max-md:grid-cols-[48px_minmax(0,1fr)] max-2xl:gap-3 max-2xl:text-[14px]">
                <span className="flex size-[46px] items-center justify-center rounded-lg bg-success-soft">
                  <Icon className="size-[26px] text-primary" strokeWidth={1.7} />
                </span>
                <h4 className="font-bold">{activity.title}</h4>
                <span className="h-6 w-px bg-border max-md:hidden" />
                <p>{activity.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <aside className="rounded-xl border border-border bg-card p-7 shadow-xs" aria-labelledby="company-info-title">
        <h2 id="company-info-title" className="text-[26px] font-extrabold tracking-[-0.025em]">Firma bilgileri</h2>
        <div className="mt-4">
          <div className="flex gap-4 border-b border-border py-4">
            <MapPin className="mt-1 size-[25px] shrink-0 text-primary" />
            <div><h3 className="text-[18px] font-bold">Şehir</h3><p className="mt-1 text-[16px]">Balıkesir, Türkiye</p></div>
          </div>
          <div className="flex gap-4 border-b border-border py-4">
            <Phone className="mt-1 size-[25px] shrink-0 text-primary" />
            <div><h3 className="text-[18px] font-bold">İletişim</h3><a href="tel:+905051234567" className="mt-1 block text-[16px] hover:text-primary">0505 123 45 67</a></div>
          </div>
          <div className="flex gap-4 border-b border-border py-4">
            <Mail className="mt-1 size-[25px] shrink-0 text-primary" />
            <div><h3 className="text-[18px] font-bold">E-posta</h3><a href="mailto:kcrmetal@gmail.com" className="mt-1 block break-all text-[16px] hover:text-primary">kcrmetal@gmail.com</a></div>
          </div>
          <div className="flex gap-4 border-b border-border py-4">
            <Globe className="mt-1 size-[25px] shrink-0 text-primary" />
            <div><h3 className="text-[18px] font-bold">Web sitesi</h3><a href="https://www.kcrmetal.com" target="_blank" rel="noreferrer" className="mt-1 block text-[16px] hover:text-primary">www.kcrmetal.com</a></div>
          </div>
          <div className="flex gap-4 py-4">
            <Clock3 className="mt-1 size-[25px] shrink-0 text-primary" />
            <div>
              <h3 className="text-[18px] font-bold">Çalışma saatleri</h3>
              <p className="mt-1 text-[16px] leading-[1.4]">Pazartesi – Cuma: 08:00 – 18:00<br />Cumartesi: 08:00 – 13:00<br />Pazar: Kapalı</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
