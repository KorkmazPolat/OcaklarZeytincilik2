# Canlıya alma planı — 7 Ekim 2026

Hazırlanma tarihi: 6 Ekim 2026. Kapsam: yeni özellik eklemek yerine mevcut siteyi ekonomik biçimde canlıya almak. Bu belge bir çalışma planıdır; otomasyon kurulmadı, hosting hesabı açılmadı, satın alma veya yayın yapılmadı.

## Önerilen başlangıç

İlk tercih Netlify Free. Düşük trafikli bir başlangıç için hosting ödemeden deneyebiliriz; bu uygunluk değerlendirmesi mevcut kataloğun küçük olması ve ödeme/veritabanı sunucusu içermemesine dayanır, trafik garantisi değildir. Netlify ticari projeleri Free planında kabul ediyor ve Next.js için otomatik adaptör sağlıyor. Projedeki SSR katalog araması, ürün sayfaları ve next/image nedeniyle framework desteği kullanılacak; klasörü sürükleyip statik yayın yapılmayacak.

Kaynaklar: [Ticari kullanım](https://www.netlify.com/blog/introducing-netlify-free-plan/), [Next.js desteği](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

## Seçenek ve maliyet karşılaştırması

| Seçenek | Hosting başlangıç bedeli | Bu proje için değerlendirme |
| --- | --- | --- |
| Netlify Free | 0 USD/ay | En ekonomik ilk deneme; ayda 300 kredi. Kotada duraklama riski var. |
| Netlify Personal | 9 USD/ay | 1.000 kredi; ücretsiz kotanın yetmediği durumda değerlendirilecek. |
| Vercel Pro | 20 USD/ay başlangıç | Next.js için kolay alternatif; kullanım aşımı ve ilave koltuk maliyetleri ayrıca kontrol edilmeli. |
| Cloudflare Workers | Free veya Paid için 5 USD/ay taban | Alternatif düşük maliyet; runtime uyarlaması ve ayrı doğrulama gerekiyor. |

Fiyatlar 6 Ekim 2026'da kontrol edildi; vergi, kur, alan adı ve ek kullanım bedelleri bu rakamlara dahil değil. Vercel Hobby yalnızca kişisel/ticari olmayan kullanım için; zeytincinin işletme sitesi için seçilmeyecek.

Kaynaklar: [Netlify fiyatları](https://www.netlify.com/pricing/), [Vercel fiyatları](https://vercel.com/pricing), [Hobby kapsamı](https://vercel.com/docs/plans/hobby), [Workers fiyatları](https://developers.cloudflare.com/workers/platform/pricing/).

Cloudflare'ın güncel Next.js rehberi vinext yolunu öneriyor; OpenNext alternatifini de belgeliyor. Bu projede herhangi bir Cloudflare uyarlaması denenmedi. 5 USD fiyatını doğrudan sorunsuz Next.js yayını garantisi olarak kabul etmeyeceğiz. [Cloudflare Next.js rehberi](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).

## Bütçe yaklaşımı

- İlk teknik deneme hostingin verdiği alt alan adıyla yapılabilir; özel alan adı almadan maliyet 0 USD olabilir.
- İşletme yayını için özel alan adı önerilir. Mevcut alan adı olup olmadığı bilinmiyor; aday adların müsaitliği kontrol edilmedi.
- Alan adında yalnızca ilk yıl kampanyası yerine yenileme bedeli, vergi ve transfer koşulları karşılaştırılacak. Hostingden ayrı almak platform değiştirmeyi kolaylaştırır.
- Netlify'da başarılı üretim deploy'u 15 kredi tüketir. Denemeleri Deploy Preview üzerinde birleştirip gereksiz üretim yayınlarını azaltacağız.
- Ücretsiz limit dolduğunda site ve aynı hesaptaki diğer projeler duraklayabilir. Kota bildirimleri izlenecek; beklenmeyen gider için otomatik ek kredi alımı açılmayacak.
- Trafik ölçülmeden “ücretsiz plan kesin yeter” denmeyecek. Kota yaklaşınca Personal veya Cloudflare geçiş maliyeti değerlendirilecek.

Kaynak: [Netlify kredi ve limitleri](https://www.netlify.com/pricing/).

## Yarın uygulanacak sıra

### 1. Yayın öncesi yerel kontrol — yaklaşık 20–30 dakika

1. Git değişikliklerini gözden geçir; mevcut çalışma ve package-lock.json dosyasını koru.
2. npm run check, npm run build, npm run smoke ve npm audit --omit=dev komutlarını çalıştır.
3. Son doğrulanan durumla karşılaştır: 15 test, 50 üretim kontrolü, 33 ürün sayfası.
4. Geliştirme araçlarındaki 5 upstream güvenlik bulgusunu yeniden kontrol et; uyumsuz sürüme zorla dönme.
5. Hostingde çalışacak yayın commit'ini belirle ve bu revizyonu not et.

### 2. Netlify üzerinde kontrollü önizleme — yaklaşık 30–45 dakika

1. İşletmenin/hesap sahibinin kontrolündeki Netlify hesabını kullan.
2. GitHub bağlantısını yalnızca bu depo için kur; yeni hesabın veya ücretli planın sözleşme/ödeme adımları hesap sahibine ait.
3. Projeyi Next.js olarak içe aktar. Node.js 24, kurulum npm ci, derleme npm run build; standart Next.js otomatik ayarlarını kullan.
4. Üretim dalını depodaki gerçek varsayılan daldan seç; adını varsayma.
5. İlk denemeyi önizleme olarak yap. SITE_PREVIEW=true; REQUIRE_PUBLISH_CONFIG=0 yalnızca bu test ortamında.
6. NEXT_PUBLIC_SITE_URL için hostingin gerçekten oluşturduğu HTTPS adresini kullan; hayali alan adı yazma.
7. Yerel .env dosyalarını Git'e yükleme; gerekli işletme değişkenlerini panelden gir.
8. Adaptörün Next.js 16.3.8 ve Node 24 ile gerçek build/SSR çalışmasını doğrula. Yerel testin geçmesi hosting uyumluluğunun kanıtı değildir.

### 3. İşletme bilgileri ve yayın kapısı — yaklaşık 15–30 dakika

Telefon ve mevcut genel adres kullanıcının tercihiyle kodda korunacak. 29 Kasım 2026 tarihli kullanıcı talebiyle normal build, Vercel üretim ortamında da eksik işletme bilgileri için yalnızca uyarı verir. Böylece tasarım güncellemeleri mevcut bilgilerle yayınlanabilir. Bu bilgiler doğrulanmış gerçek müşteri hattı/açık adres olarak kayda geçirilmez. `release:check` ve açıkça seçilen `REQUIRE_PUBLISH_CONFIG=1` sıkı doğrulamayı sürdürür.

Gerçek işletme yayını için gerekli değişkenler:

| Değişken | Değer |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Gerçekte kullanılacak HTTPS ana adres |
| NEXT_PUBLIC_WHATSAPP_NUMBER | Doğrulanmış WhatsApp hedefi, ülke koduyla rakamlar |
| NEXT_PUBLIC_CONTACT_PHONE | Doğrulanmış görünen telefon |
| NEXT_PUBLIC_CONTACT_ADDRESS | Açık adres |
| NEXT_PUBLIC_WORKING_HOURS | Çalışma saatleri |
| NEXT_PUBLIC_MAP_LATITUDE / NEXT_PUBLIC_MAP_LONGITUDE | Dükkânın doğrulanmış koordinatları |
| SITE_PREVIEW | Üretimde false, önizlemede true |
| REQUIRE_PUBLISH_CONFIG | Mevcut bilgilerle yayın için 0; gerçek işletme bilgilerini zorunlu tutmak için 1 |

Mevcut örnek bilgiler korunurken teknik test adresi açılabilir; bu durum gerçek sipariş almaya hazır müşteri yayınıyla aynı değildir. Alan adı ve gerçek WhatsApp hedefi şu an bilinmiyor. Ayrıntılar .env.example ve docs/launch-readiness.md içinde.

### 4. Alan adı, HTTPS ve son deploy — yaklaşık 20–40 dakika + DNS bekleme

1. Alan adı varsa kayıtları yedekle; mevcut e-posta için MX/TXT kayıtlarını koru.
2. Alan adı yoksa müsaitlik ve yıllık yenileme fiyatını karşılaştır; satın alma öncesinde gerçek toplam bedeli kaydet.
3. Netlify panelinin gösterdiği DNS kayıtlarını kullan; IP veya CNAME hedefi tahmin etme.
4. Tek ana adres seç: kök alan adı veya www. Diğerini ana adrese yönlendir.
5. HTTPS sertifikasının oluşmasını ve HTTP → HTTPS yönlendirmesini kontrol et.
6. Üretim değişkenlerini tamamlayıp npm run release:check çalıştır; production ayarlarıyla tekrar derle.
7. Kalite iş akışı başarılı olan revizyonu yayınla. Panelin “yayınlandı” demesinin ardından gerçek URL'yi açarak doğrula.

DNS/sertifika süresi hizmetlere göre değişebilir; aynı gün tamamlanma garantisi verilmez.

### 5. Canlı adres kabul kontrolü — yaklaşık 20–30 dakika

- Ana sayfa, katalog, 33 ürün ve Türkçe karakterli ürün adresi.
- Arama/kategori/sıralama; JavaScript olmadan görünür katalog ve GET araması.
- Mobil menü, ambalaj/adet, sipariş listesi, yenilemede kalıcılık ve geri alma.
- WhatsApp bağlantısının doğru numara ve ürün/metinle açılması; test sırasında gerçek sipariş mesajı gönderilmez.
- Ürün paylaşım görseli, favicon, HTTPS, güvenlik başlıkları.
- Olmayan sayfa ve ürün için HTTP 404.
- robots.txt, sitemap.xml, canonical ve yapılandırılmış ürün verisinin gerçek alan adını kullanması.
- Önizlemenin noindex, gerçek yayının indekslenebilir olması; sipariş listesinin noindex kalması.
- Telefon bağlantısı, harita koordinatı ve haritanın yalnızca açılınca yüklenmesi.
- Gizlilik ve sipariş/teslimat sayfalarının erişimi.

### 6. Geri dönüş ve devir

Yayın revizyonunu, son çalışan deploy'u, alan adı/DNS notunu ve hosting kota ekranını kaydet. Kritik sorun çıkarsa hostingin önceki çalışan deploy'una dön; yeni deploy yoksa hatalı önizlemeyi müşteri adresine bağlama.

Kontrol raporuna gerçek yayın URL'sini, test sonucunu, aylık planı ve alan adı yenileme tarihini ekle. Kota ve hata bildirimleri hesap sahibinin kullandığı e-postaya ulaşmalı.

## Tamamlanma ölçütü

Gerçek HTTPS adresinde bütün kabul kontrolleri geçmeli, iletişim hedefi doğrulanmalı, DNS/sertifika ve yayın revizyonu belgelenmeli. Yalnızca yerel önizleme veya hosting build başarısı canlıya alma tamamlandı anlamına gelmez.

Beklenen aktif çalışma: yaklaşık 2–3 saat; hesap erişimi, DNS ve eksik işletme bilgileri süreyi uzatabilir. Bu plan otomatik olarak yarın başlamaz.
