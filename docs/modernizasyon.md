# Beyaz zeminli tasarım yenilemesi

Tarih: 29 Kasım 2026. Çalışma mevcut Next.js 16.3.8 deposuna uygulanmıştır.

## Değişiklikler

- Ana sayfa, üst menü, alt bilgi, ürün kataloğu ve iletişim sayfasında beyaz zemin; koyu zeytin yeşili vurgular, sade tipografi ve ortak düğme stilleri.
- Mobilde metin ve görsel çakışmasını kaldıran iki sütunlu giriş alanı, kategori kısayolları, dört ürünlü seçki, hikâye, sipariş adımları ve erişilebilir soru/cevap alanı.
- Ambalaj ve adet seçimi daha az yer kaplıyor; listeye ekleme birincil işlem. Ekleme geri bildirimi üzerinden listeye erişiliyor.
- Mobil menü Escape ve dışarı tıklama ile kapanıyor. Logo ve ana sayfa bağlantısı sayfa başına dönüyor.
- Ürün listesindeki başlıklardan ürün detayına geçiliyor. Liste özeti beyaz zemin ve sabit üst menüyle uyumlu konum kullanıyor.
- Google Fonts ağ bağımlılığı kaldırıldı. Mevcut derlemenin Playfair Display ve Lato yazı tipleri Türkçe karakter alt kümeleriyle yerelleştirildi. Lisanslar public/fonts altında.
- Katalogdaki 33 eksik ürün görseli yolu, depoda bulunan temsili kategori görsellerine bağlandı. Yeşil ve siyah zeytinler ayrı görsel kullanıyor.
- Yedi yeni temsili görsel WebP biçiminde, toplam yaklaşık 1,35 MB. Sayfadaki görseller Next Image ile uygun boyutta yüklenir; giriş görseli önceden yüklenir.
- Paylaşım görseli, uygulama manifesti ve hata ekranı da beyaz zeminle eşleştirildi.

## Doğrulama

- npm run check: ESLint ve 16 test başarılı.
- npm run build: üretim derlemesi ve 48 statik çıktı başarılı.
- npm run smoke: 58 kontrol başarılı; 33 ürün sayfası, ana sayfalar, filtreli katalog, 404, güvenlik başlıkları, metadata ve görsel optimizasyonu dahil.
- Tarayıcı: 320 ve 390 piksel genişlikte taşma kontrolü; mobil menü/Escape; arama, kategori, sıralama ve filtre temizleme; ambalaj/adet; WhatsApp bağlantısındaki ürün bilgisi; liste kalıcılığı ve silme/geri alma; iletişim mesajı; hikâye bağlantısı ve soru/cevap açma.
- Gerçek WhatsApp mesajı gönderilmedi. Önceden mevcut sipariş listesi korundu.

## Görseller

Görseller yerleşik image_gen aracıyla üretildi; gerçek ürün fotoğrafı veya doğrulanmış işletme zeytinliği değildir. Arayüzde temsili görsel olarak işaretlidir. Kaydedilen yollar ve tam üretim istemleri [image-assets.json](image-assets.json) dosyasındadır.

## Canlı yayın için gerekenler

Gerçek HTTPS alan adı, WhatsApp/telefon, açık adres, çalışma saatleri ve harita koordinatları hâlâ eksik. npm run release:check bu eksiklikleri bildirir; yayın kapısı değiştirilmedi. Gerekli ortam değişkenleri .env.example dosyasında. Kodun GitHub'a gönderilmesi, gerçek iletişim bilgileriyle müşteri yayınının doğrulandığı anlamına gelmez.
