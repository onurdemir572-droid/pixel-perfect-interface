import { Building2, ChevronDown, FileText, Store } from "lucide-react";
import { Link } from "@tanstack/react-router";
import headerLogo from "@/assets/header-logo.png.asset.json";
import profileAvatar from "@/assets/profile-avatar.png.asset.json";

export function SiteHeader() {
  return (
    <header className="h-[58px] bg-header text-header-foreground">
      <div className="relative mx-auto flex h-full items-center justify-between px-[clamp(24px,4vw,64px)]">
        <Link to="/" search={{ tab: "urunler" }} aria-label="İnşaat Çevrem ana sayfa" className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-header-foreground">
          <img src={headerLogo.url} alt="inşaatÇevrem" width={214} height={37} className="h-[37px] w-[214px] object-contain" fetchPriority="high" />
        </Link>

        <nav aria-label="Ana menü" className="absolute left-[48%] flex -translate-x-1/2 items-center gap-10 text-[16px] font-medium max-md:gap-5 max-sm:hidden">
          <Link to="/" search={{ tab: "urunler" }} className="flex items-center gap-2 rounded-sm px-1 py-2 transition-colors hover:text-primary-foreground/75 focus-visible:outline-2 focus-visible:outline-header-foreground">
            <Store className="size-[21px]" strokeWidth={1.7} />
            <span>Pazaryeri</span>
          </Link>
          <a href="mailto:kcrmetal@gmail.com?subject=KCR%20Metal%20-%20Talep" className="flex items-center gap-2 rounded-sm px-1 py-2 transition-colors hover:text-primary-foreground/75 focus-visible:outline-2 focus-visible:outline-header-foreground">
            <FileText className="size-[20px]" strokeWidth={1.7} />
            <span>Talepler</span>
          </a>
          <Link to="/" search={{ tab: "urunler" }} aria-current="page" className="flex items-center gap-2 rounded-sm px-1 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-header-foreground">
            <Building2 className="size-[21px]" strokeWidth={1.7} />
            <span>Firmalar</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3 border-l border-header-foreground/25 pl-4 max-sm:border-0 max-sm:pl-0">
          <img src={profileAvatar.url} alt="Kullanıcı profili" width={42} height={42} className="size-[40px] rounded-full border border-header-foreground/70 object-cover" />
          <ChevronDown className="size-4" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
