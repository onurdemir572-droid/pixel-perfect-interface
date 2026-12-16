import { useState } from "react";
import { Award, Check, Clock3, Eye, FileText, Info, Layers3 } from "lucide-react";
import { officialDocuments, qualityDocuments } from "@/lib/company-data";
import { InfoDialog } from "@/components/company-actions";
import { cn } from "@/lib/utils";

type DocumentItem = (typeof officialDocuments)[number];

function DocumentPanel({ title, description, documents, quality = false, onOpen }: { title: string; description: string; documents: DocumentItem[]; quality?: boolean; onOpen: (document: DocumentItem) => void }) {
  const HeadingIcon = quality ? Award : FileText;
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-start gap-4 border-b border-border p-5">
        <HeadingIcon className="mt-1 size-[30px] shrink-0 text-primary" strokeWidth={1.7} />
        <div>
          <h3 className="text-[24px] font-extrabold leading-tight tracking-[-0.025em] max-2xl:text-[21px]">{title}</h3>
          <p className="mt-1 text-[16px] text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="px-5 py-2">
        {documents.map((document) => (
          <div key={document.name} className="grid min-h-[58px] grid-cols-[54px_minmax(0,1fr)_auto_auto] items-center gap-3 border-b border-border py-2 last:border-0 max-2xl:grid-cols-[46px_minmax(0,1fr)_auto] max-2xl:gap-2">
            <span className="flex size-[54px] items-center justify-center rounded-lg bg-secondary max-2xl:size-[44px]">
              <FileText className="size-[27px] text-primary" strokeWidth={1.7} />
            </span>
            <h4 className="text-[18px] font-bold leading-tight max-2xl:text-[15px]">{document.name}</h4>
            <span className={cn("flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-semibold max-2xl:col-start-3 max-2xl:px-2 max-2xl:text-[11px]", document.pending ? "bg-warning text-warning-foreground" : "bg-success-soft text-primary")}>
              {document.pending ? <Clock3 className="size-[16px]" /> : <Check className="size-[17px]" />}
              {document.status}
            </span>
            <button type="button" onClick={() => onOpen(document)} className="inline-flex h-[35px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-primary px-3 text-[14px] font-semibold text-primary transition-colors hover:bg-secondary max-2xl:col-start-2 max-2xl:col-end-4 max-2xl:w-fit max-2xl:justify-self-end max-2xl:text-[12px]">
              <Eye className="size-[19px]" />
              {quality ? "Görüntüle" : "Belge bilgisi"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DocumentsTab() {
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);

  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-xs" aria-labelledby="documents-title">
      <div className="flex items-center justify-between gap-5 px-1 py-2 max-md:flex-col max-md:items-start">
        <div className="flex items-start gap-4">
          <Layers3 className="mt-2 size-[36px] shrink-0 text-primary" strokeWidth={1.7} />
          <div>
            <h2 id="documents-title" className="text-[32px] font-extrabold leading-tight tracking-[-0.03em]">Firma belgeleri</h2>
            <p className="mt-1 text-[18px] text-muted-foreground">Şirketimize ait resmî, yetki ve kalite belgeleri aşağıda yer almaktadır.</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-secondary/50 px-4 py-3 text-[14px] text-muted-foreground">
          <Info className="size-[21px] text-primary" />
          Kişisel ve hassas bilgiler gizlenir.
        </div>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <DocumentPanel title="Resmî firma belgeleri" description="Şirketimizin yasal faaliyetlerine ilişkin temel resmî belgeler." documents={officialDocuments} onOpen={setSelectedDocument} />
        <DocumentPanel title="Yetki ve kalite belgeleri" description="Ürün, hizmet ve faaliyet yeterliliğimizi gösteren belgeler." documents={qualityDocuments} quality onOpen={setSelectedDocument} />
      </div>

      <InfoDialog
        open={selectedDocument !== null}
        onOpenChange={(open) => { if (!open) setSelectedDocument(null); }}
        title={selectedDocument?.name ?? "Belge bilgisi"}
        description="Bu belge KCR Metal’in firma doğrulama kayıtlarında yer almaktadır. Kişisel ve hassas bilgiler güvenlik amacıyla gösterilmez."
      >
        {selectedDocument ? (
          <div className="rounded-lg border border-border bg-secondary/60 p-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">Belge durumu</span>
              <span className={cn("flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold", selectedDocument.pending ? "bg-warning text-warning-foreground" : "bg-success-soft text-primary")}>
                {selectedDocument.pending ? <Clock3 className="size-4" /> : <Check className="size-4" />}
                {selectedDocument.status}
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">Belgenin doğrulanmış ayrıntılarını talep etmek için KCR Metal ile doğrudan iletişime geçebilirsiniz.</p>
            <a href={`mailto:kcrmetal@gmail.com?subject=${encodeURIComponent(`${selectedDocument.name} bilgi talebi`)}`} className="mt-4 inline-flex rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Belge bilgisi talep et</a>
          </div>
        ) : null}
      </InfoDialog>
    </section>
  );
}
