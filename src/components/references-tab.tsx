import { MapPin } from "lucide-react";
import { references } from "@/lib/company-data";
import { CardModule } from "@/components/card-module";

export function ReferencesTab() {
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-xs" aria-labelledby="references-title">
      <h2 id="references-title" className="text-[32px] font-extrabold leading-tight tracking-[-0.03em]">Referanslar</h2>
      <p className="mt-0.5 text-[18px]">Tamamladığımız seçili projelerden örnekler.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {references.map((reference) => (
          <CardModule key={reference.title} title={reference.title} image={reference.image} description={reference.city} details={<p>{reference.description}</p>} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={reference.image} alt={reference.title} width={reference.width} height={reference.height} loading="lazy" className="aspect-[1.88] w-full object-cover" />
            <div className="p-4">
              <h3 className="text-[23px] font-extrabold leading-tight tracking-[-0.025em] max-2xl:text-[20px]">{reference.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-[16px]">
                <MapPin className="size-[20px] text-primary" />
                {reference.city}
              </p>
              <p className="mt-2 text-[16px] leading-[1.4]">{reference.description}</p>
            </div>
          </CardModule>
        ))}
      </div>
    </section>
  );
}
