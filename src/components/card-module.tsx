import { useState, type ReactNode } from "react";
import { InfoDialog, QuoteLink, WhatsAppLink } from "./company-actions";
import { cn } from "@/lib/utils";

export function CardModule({ title, image, description, details, className, children }: {
  title: string;
  image: string;
  description: string;
  details?: ReactNode;
  className: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className={cn("relative isolate", className)}>
      <InfoDialog open={open} onOpenChange={setOpen} title={title} description={description}
        trigger={<button type="button" aria-label={`${title} detaylarını aç`} className="absolute inset-0 z-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />}>
        <img src={image} alt={title} width={600} height={360} className="aspect-[5/3] w-full rounded-lg object-cover" />
        {details ? <div className="mt-4 text-[16px] leading-7">{details}</div> : null}
        <div className="mt-5 grid gap-3">
          <QuoteLink subject={title} />
          <WhatsAppLink subject={title} />
        </div>
      </InfoDialog>
      <div className="pointer-events-none relative contents [&_a]:pointer-events-auto [&_a]:relative [&_a]:z-10">{children}</div>
    </article>
  );
}