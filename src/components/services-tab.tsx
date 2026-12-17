import { services } from "@/lib/company-data";
import { QuoteLink, WhatsAppLink } from "@/components/company-actions";
import { CardModule } from "@/components/card-module";

export function ServicesTab() {
  return (
    <section aria-label="Hizmetler" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <CardModule key={service.title} title={service.title} image={service.image} description="Hizmet kapsamı ve iletişim seçenekleri" details={<ul className="list-inside list-disc">{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>} className="overflow-hidden rounded-xl border border-border bg-card p-3 shadow-xs">
          <img src={service.image} alt={service.title} width={service.width} height={service.height} loading="lazy" className="h-[154px] w-full rounded-lg object-cover" />
          <div className="px-1 pb-1 pt-2">
            <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.035em] max-2xl:text-[23px]">{service.title}</h2>
            <ul className="mt-3 grid gap-2 text-[18px] max-2xl:text-[16px]">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="size-[9px] shrink-0 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-3">
              <QuoteLink subject={service.title} className="w-full text-[20px] max-2xl:text-[17px]" />
              <WhatsAppLink subject={service.title} className="w-full text-[20px] max-2xl:text-[16px]" />
            </div>
          </div>
        </CardModule>
      ))}
    </section>
  );
}
