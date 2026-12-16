import factoryHero from "@/assets/factory-hero.png.asset.json";
import galleryBoxProfiles from "@/assets/gallery-box-profiles.png.asset.json";
import galleryWelding from "@/assets/gallery-welding.png.asset.json";
import gallerySteelFrame from "@/assets/gallery-steel-frame.png.asset.json";
import galleryIpeBeams from "@/assets/gallery-ipe-beams.png.asset.json";
import gallerySteelPipes from "@/assets/gallery-steel-pipes.png.asset.json";
import serviceSteelConstruction from "@/assets/service-steel-construction.png.asset.json";
import serviceRoofSystems from "@/assets/service-roof-systems.png.asset.json";
import serviceCanopy from "@/assets/service-canopy.png.asset.json";
import referenceFactory from "@/assets/reference-factory.png.asset.json";
import referenceWarehouse from "@/assets/reference-warehouse.png.asset.json";
import referenceCanopy from "@/assets/reference-canopy.png.asset.json";
import aboutProduction from "@/assets/about-production.png.asset.json";
import productBoxProfile from "@/assets/product-box-profile.png.asset.json";
import productIpeProfile from "@/assets/product-ipe-profile.png.asset.json";
import productSheet from "@/assets/product-sheet.png.asset.json";
import productPipe from "@/assets/product-pipe.png.asset.json";

export const galleryImages = [
  { src: factoryHero.url, alt: "KCR Metal endüstriyel üretim tesisi", width: 1017, height: 251 },
  { src: galleryBoxProfiles.url, alt: "Kutu çelik profiller", width: 189, height: 94 },
  { src: galleryWelding.url, alt: "Metal kaynak uygulaması", width: 191, height: 94 },
  { src: gallerySteelFrame.url, alt: "Çelik konstrüksiyon iskeleti", width: 191, height: 94 },
  { src: galleryIpeBeams.url, alt: "IPE çelik profiller", width: 194, height: 94 },
  { src: gallerySteelPipes.url, alt: "Çelik borular", width: 191, height: 94 },
];

export const services = [
  {
    title: "Çelik konstrüksiyon",
    image: serviceSteelConstruction.url,
    width: 479,
    height: 154,
    features: ["Çelik taşıyıcı sistem imalatı", "Saha montajı"],
  },
  {
    title: "Çelik çatı sistemleri",
    image: serviceRoofSystems.url,
    width: 468,
    height: 154,
    features: ["Çatı imalatı ve kaplama", "Yalıtım ve montaj"],
  },
  {
    title: "Sundurma ve kanopi",
    image: serviceCanopy.url,
    width: 481,
    height: 154,
    features: ["Ölçüye özel üretim", "Metal sundurma montajı"],
  },
];

export const references = [
  {
    title: "Sanayi tesisi çelik konstrüksiyonu",
    city: "Balıkesir",
    description: "Üretim alanı için çelik konstrüksiyon taşıyıcı sistem imalatı ve montajı, çatı ve cephe kaplamalarının uygulanması.",
    image: referenceFactory.url,
    width: 477,
    height: 253,
  },
  {
    title: "Depo çatı sistemi",
    city: "Bursa",
    description: "Depo yapısı için çelik çatı sistemi imalatı ve montajı, aşık ve kaplama detaylarıyla birlikte ana çatı örtüsünün tamamlanması.",
    image: referenceWarehouse.url,
    width: 469,
    height: 253,
  },
  {
    title: "Endüstriyel sundurma",
    city: "İzmir",
    description: "Tesis sevkiyat alanı için endüstriyel sundurma çelik konstrüksiyon imalatı ve montajı, çatı kaplaması ve tamamlayıcı metal işleri.",
    image: referenceCanopy.url,
    width: 473,
    height: 253,
  },
];

export type Product = {
  name: string;
  image: string;
  category: string;
  material: string;
  inStock: boolean;
};

export const products: Product[] = [
  { name: "Kutu Profil 40x40x2 mm", image: productBoxProfile.url, category: "Kutu Profiller", material: "S235", inStock: true },
  { name: "IPE 160 Profil", image: productIpeProfile.url, category: "IPE / HEA Profiller", material: "S275", inStock: true },
  { name: "Galvanizli Trapez Sac 0,50 mm", image: productSheet.url, category: "Sac Levhalar", material: "Galvanizli", inStock: true },
  { name: "Çelik Boru Ø60,3x3,2 mm", image: productPipe.url, category: "Boru Profiller", material: "S355", inStock: true },
  { name: "Kutu Profil 60x40x2 mm", image: galleryBoxProfiles.url, category: "Kutu Profiller", material: "S235", inStock: true },
  { name: "IPE 200 Profil", image: galleryIpeBeams.url, category: "IPE / HEA Profiller", material: "S275", inStock: true },
  { name: "Galvanizli Trapez Sac 0,70 mm", image: productSheet.url, category: "Sac Levhalar", material: "Galvanizli", inStock: true },
  { name: "Çelik Boru Ø88,9x3,2 mm", image: gallerySteelPipes.url, category: "Boru Profiller", material: "S355", inStock: true },
  { name: "Kutu Profil 100x100x3 mm", image: productBoxProfile.url, category: "Kutu Profiller", material: "S355", inStock: false },
  { name: "HEA 240 Profil", image: productIpeProfile.url, category: "IPE / HEA Profiller", material: "S275", inStock: false },
];

export const officialDocuments = [
  { name: "Vergi levhası", status: "Yüklendi", pending: false },
  { name: "Ticaret sicil belgesi", status: "Yüklendi", pending: false },
  { name: "Oda faaliyet belgesi", status: "İnceleme bekliyor", pending: true },
  { name: "İşyeri açma ve çalışma ruhsatı", status: "Yüklendi", pending: false },
];

export const qualityDocuments = [
  { name: "ISO 9001 kalite yönetim belgesi", status: "Yüklendi", pending: false },
  { name: "Yetkili satıcılık belgesi", status: "Yüklendi", pending: false },
  { name: "Mesleki yeterlilik belgesi", status: "İnceleme bekliyor", pending: true },
];

export const aboutImage = {
  src: aboutProduction.url,
  width: 445,
  height: 210,
};
