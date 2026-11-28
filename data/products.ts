export type Category = "zeytin" | "zeytinyagi" | "sabun" | "peynir" | "diger";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  image: string;
  featured: boolean;
  whatsappMsg: string;
  options?: string[]; // e.g. ["1 KG", "2 KG", "3 KG"] or sizes
}

export const products: Product[] = [
  // ZEYTİNLER (1kg, 2kg, 3kg seçenekleri)
  {
    id: "siyah-kuru-sele",
    name: "Siyah Kuru Sele Zeytin",
    category: "zeytin",
    description:
      "Tamamen doğal yöntemlerle kurutulmuş, az tuzlu enfes siyah kuru sele zeytini.",
    image: "/images/category-olives.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Siyah Kuru Sele Zeytin hakkında bilgi ve sipariş için yazıyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "siyah-sele",
    name: "Siyah Sele Zeytin",
    category: "zeytin",
    description:
      "Geleneksel damak tadına uygun, kahvaltılık siyah sele zeytini.",
    image: "/images/category-olives.webp",
    featured: true,
    whatsappMsg: "Merhaba, Siyah Sele Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "siyah-salamura",
    name: "Siyah Salamura Zeytin",
    category: "zeytin",
    description: "Doğal salamura suyunda olgunlaştırılmış siyah zeytin.",
    image: "/images/category-olives.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Siyah Salamura Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "siyah-salamura-premium",
    name: "Siyah Salamura Premium Zeytin",
    category: "zeytin",
    description: "İri taneli, özel seçilmiş premium siyah salamura zeytini.",
    image: "/images/category-olives.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Siyah Salamura Premium Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "yesil-cizik",
    name: "Yeşil Çizik Zeytin",
    category: "zeytin",
    description: "Yeni mahsul, çıtır çıtır, hafif ekşi yeşil çizik zeytin.",
    image: "/images/category-green-olives.webp",
    featured: true,
    whatsappMsg: "Merhaba, Yeşil Çizik Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "yesil-kirma",
    name: "Yeşil Kırma Zeytin",
    category: "zeytin",
    description: "Özenle kırılıp tatlandırılmış, doğal yeşil kırma zeytin.",
    image: "/images/category-green-olives.webp",
    featured: false,
    whatsappMsg: "Merhaba, Yeşil Kırma Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },
  {
    id: "yesil-biberli",
    name: "Yeşil Biberli Zeytin",
    category: "zeytin",
    description: "İçi tatlı kırmızı biber dolgulu özel yeşil zeytin.",
    image: "/images/category-green-olives.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Yeşil Biberli Zeytin hakkında bilgi almak istiyorum.",
    options: ["1 KG", "2 KG", "3 KG"],
  },

  // ZEYTİNYAĞLARI - Standartlar
  {
    id: "soguk-sikim-250",
    name: "Soğuk Sıkma Zeytinyağı 250 ml",
    category: "zeytinyagi",
    description:
      "Erken hasat soğuk sıkma serisinden 250 ml şişe zeytinyağı. Güncel ürün bilgisi için bize yazın.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Soğuk Sıkma Zeytinyağı 250 ml siparişi vermek istiyorum.",
  },
  {
    id: "soguk-sikim-500",
    name: "Soğuk Sıkma Zeytinyağı 500 ml",
    category: "zeytinyagi",
    description:
      "Erken hasat soğuk sıkma serisinden 500 ml şişe zeytinyağı. Sofranız için küçük ambalaj seçeneği.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Soğuk Sıkma Zeytinyağı 500 ml siparişi vermek istiyorum.",
  },
  {
    id: "soguk-sikim-1l",
    name: "Soğuk Sıkma Zeytinyağı 1 L",
    category: "zeytinyagi",
    description:
      "Özel naturel sızma soğuk sıkım zeytinyağı, yemekleriniz için lezzetli bir seçenek.",
    image: "/images/category-oil.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Soğuk Sıkma Zeytinyağı 1 L ürününüz hakkında yazıyorum.",
  },
  {
    id: "soguk-sikim-5l-teneke",
    name: "Soğuk Sıkma Zeytinyağı 5 Litre Teneke",
    category: "zeytinyagi",
    description:
      "Ailecek güvenle tüketebileceğiniz 5 litrelik ekonomik soğuk sıkım zeytinyağı tenekesi.",
    image: "/images/category-oil.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Soğuk Sıkma Zeytinyağı 5 Litre Teneke sipariş vermek istiyorum.",
  },

  // ZEYTİNYAĞLARI - 10 Çeşit Cam Şişe
  {
    id: "cam-sise-gurme-erken",
    name: "Gurme Erken Hasat Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Yoğun meyvemsi kokuya sahip çok özel erken hasat gurme zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Gurme Erken Hasat Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-tas-baski",
    name: "Taş Baskı Naturel Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Geleneksel taş baskı yöntemiyle üretilmiş naturel zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Taş Baskı Naturel Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-limon-aromali",
    name: "Limon Aromalı Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Salatalarınıza ferahlık katacak limon çeşnili sızma zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Limon Aromalı Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-sarmisak-aromali",
    name: "Sarımsak Aromalı Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description: "Makarna ve soslar için ideal sarımsak özlü özel zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Sarımsak Aromalı Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-biberiye-aromali",
    name: "Biberiye Aromalı Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description: "Et marine etmek için harika biberiye çeşnili zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Biberiye Aromalı Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-trüf-aromali",
    name: "Trüf Mantarı Aromalı Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Lüks tariflerinize lezzet katacak trüf mantarı aromalı zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Trüf Mantarı Aromalı Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-aci-biberli",
    name: "Acı Biberli Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description: "Acı severler için özenle demlenmiş biberli zeytinyağı.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Acı Biberli Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-organik-seri",
    name: "Organik Seri Sızma Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Cam şişe zeytinyağı serimizden bir seçenek. Ürün içeriği ve varsa sertifika bilgileri için bize ulaşın.",
    image: "/images/category-oil.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Organik Seri Sızma Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-cocuk-serisi",
    name: "Çocuklara Özel Zeytinyağı (Cam)",
    category: "zeytinyagi",
    description:
      "Cam şişede sunulan yumuşak içimli zeytinyağı seçeneği. Ürünün içerik ve hasat bilgilerini bize sorabilirsiniz.",
    image: "/images/category-oil.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Çocuklara Özel Zeytinyağı hakkında bilgi almak istiyorum.",
  },
  {
    id: "cam-sise-polifenol-zengini",
    name: "Polifenol Zeytinyağı Premium (Cam)",
    category: "zeytinyagi",
    description:
      "Premium cam şişe zeytinyağı serimiz. Hasat ve ürün analiz bilgileri için sipariş öncesinde bize yazın.",
    image: "/images/category-oil.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Polifenol Serisi Zeytinyağı hakkında bilgi almak istiyorum.",
  },

  // PEYNİRLER (2 Çeşit)
  {
    id: "ezine-peyniri",
    name: "Hakiki Ezine Peyniri",
    category: "peynir",
    description:
      "Kazdağları'nın bitki örtüsüyle beslenen inek, koyun, keçi sütlerinden geleneksel tam yağlı Ezine peyniri.",
    image: "/images/category-cheese.webp",
    featured: true,
    whatsappMsg: "Merhaba, Hakiki Ezine Peyniri siparişi vermek istiyorum.",
  },
  {
    id: "sepet-peyniri",
    name: "Köy Yapımı Sepet Peyniri",
    category: "peynir",
    description:
      "Geleneksel örme sepet biçimlerinde basılmış, az tuzlu taptaze köy sepet peyniri.",
    image: "/images/category-cheese.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Köy Yapımı Sepet Peyniri hakkında bilgi almak istiyorum.",
  },

  // SABUNLAR (10 Çeşit)
  {
    id: "sabun-saf-zeytinyagli",
    name: "Saf Zeytinyağlı Doğal Sabun",
    category: "sabun",
    description:
      "Zeytinyağlı sabun çeşidimiz. İçerik ve kullanım bilgilerini ürün etiketinden kontrol edebilirsiniz.",
    image: "/images/category-soap.webp",
    featured: true,
    whatsappMsg:
      "Merhaba, Saf Zeytinyağlı Doğal Sabun hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-lavanta",
    name: "Lavanta Çiçekli Zeytinyağı Sabunu",
    category: "sabun",
    description: "Lavanta kokusunu sevenler için zeytinyağlı sabun çeşidi.",
    image: "/images/category-soap.webp",
    featured: true,
    whatsappMsg: "Merhaba, Lavanta Çiçekli Sabun sipariş vermek istiyorum.",
  },
  {
    id: "sabun-defne",
    name: "Defne Yapraklı Geleneksel Sabun",
    category: "sabun",
    description:
      "Defne yapraklı geleneksel sabun çeşidi. İçerik ve kullanım bilgileri için bize yazın.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Defne Sabunu hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-bittim",
    name: "Hakiki Bıttım Sabunu",
    category: "sabun",
    description:
      "Geleneksel bıttım sabunu çeşidi. Kullanım öncesinde ürünün içerik bilgisini inceleyin.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Bıttım Sabunu hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-kecisutu",
    name: "Keçi Sütlü Zeytinyağı Sabunu",
    category: "sabun",
    description:
      "Keçi sütü ve zeytinyağı içeren sabun çeşidi. İçerik bilgilerini ürün etiketinden kontrol edin.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Keçi Sütlü Sabun sipariş vermek istiyorum.",
  },
  {
    id: "sabun-kukurt",
    name: "Kükürtlü Bakım Sabunu",
    category: "sabun",
    description:
      "Kükürt içeren sabun çeşidi. İçerik ve kullanım bilgileri için bize ulaşın.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Kükürtlü Sabun hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-aktif-karbon",
    name: "Aktif Karbon Siyah Sabun",
    category: "sabun",
    description:
      "Aktif karbon içeren siyah sabun çeşidi. Ürün içeriği hakkında bilgi alabilirsiniz.",
    image: "/images/category-soap.webp",
    featured: true,
    whatsappMsg: "Merhaba, Aktif Karbon Sabunu hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-papatya",
    name: "Papatya Özlü Doğal Sabun",
    category: "sabun",
    description:
      "Papatya özlü sabun çeşidi. Kullanım ve içerik bilgilerini ürün etiketinden kontrol edin.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Papatya Özlü Sabun hakkında bilgi almak istiyorum.",
  },
  {
    id: "sabun-ese-sutu",
    name: "Eşek Sütü & Zeytinyağı Sabunu",
    category: "sabun",
    description:
      "Eşek sütü ve zeytinyağı içeren sabun çeşidi. Ürün bilgilerini sipariş öncesinde sorabilirsiniz.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg: "Merhaba, Eşek Sütü Sabunu sipariş vermek istiyorum.",
  },
  {
    id: "sabun-karanfil-tarcin",
    name: "Tarçın & Karanfil Sabunu",
    category: "sabun",
    description:
      "Tarçın ve karanfil kokularını bir araya getiren sabun çeşidi.",
    image: "/images/category-soap.webp",
    featured: false,
    whatsappMsg:
      "Merhaba, Tarçın & Karanfil Sabunu hakkında bilgi almak istiyorum.",
  },
];
