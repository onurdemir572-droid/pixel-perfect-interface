import * as Dialog from "@radix-ui/react-dialog";
import { FileText, MessageCircle, Phone, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)} aria-hidden="true">
      <MessageCircle className="size-full" strokeWidth={1.8} />
      <Phone className="absolute size-[48%]" strokeWidth={2.2} />
    </span>
  );
}

export function whatsappLink(message: string) {
  return `https://wa.me/905051234567?text=${encodeURIComponent(message)}`;
}

type QuoteLinkProps = {
  subject?: string;
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
};

export function QuoteLink({ subject = "KCR Metal", label = "Teklif iste", variant = "outline", className }: QuoteLinkProps) {
  return (
    <a
      href={whatsappLink(`Merhaba, ${subject} için fiyat ve teklif bilgisi almak istiyorum.`)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-[43px] items-center justify-center gap-2 rounded-md border border-primary px-4 text-[16px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "solid" ? "bg-primary text-primary-foreground hover:bg-primary-hover" : "bg-card text-primary hover:bg-secondary",
        className,
      )}
    >
      <FileText className="size-[22px]" strokeWidth={1.8} />
      <span>{label}</span>
    </a>
  );
}

export function WhatsAppLink({ subject = "KCR Metal", className }: { subject?: string; className?: string }) {
  return (
    <a
      href={whatsappLink(`Merhaba, ${subject} hakkında bilgi almak istiyorum.`)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-[43px] items-center justify-center gap-2 rounded-md bg-whatsapp px-4 text-[16px] font-semibold text-primary-foreground transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <WhatsAppIcon className="size-[25px]" />
      <span>WhatsApp ile iletişime geç</span>
    </a>
  );
}

export function InfoDialog({ open, onOpenChange, title, description, children, trigger }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; children: ReactNode; trigger?: ReactNode }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/45 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85dvh] w-[calc(100%_-_32px)] max-w-[480px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-2xl focus:outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <Dialog.Close className="absolute right-4 top-4 rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring" aria-label="Pencereyi kapat">
            <X className="size-5" />
          </Dialog.Close>
          <Dialog.Title className="pr-8 text-2xl font-bold tracking-tight">{title}</Dialog.Title>
          {description ? <Dialog.Description className="mt-2 text-[15px] leading-6 text-muted-foreground">{description}</Dialog.Description> : null}
          <div className="mt-6">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
