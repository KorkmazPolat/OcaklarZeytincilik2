# Zeytinin yolculuğu: yakın plan sahneler

29 Kasım 2026.

Kullanıcının isteğiyle sayfa geçici olarak yayından kaldırıldı: menü, ana sayfa ve alt bilgi bağlantıları ile sitemap kaydı kaldırıldı; doğrudan adres 404 döner. Sayfa taslağı `components/journey/JourneyPageDraft.tsx` içinde, sahne ve animasyon kodları aynı klasörde korunuyor.

- Uzun üretim hattı yerine her seferinde yalnızca bir istasyon görünür. Kadraj, masaüstünde ve telefonda aktif sahneye göre boyutlanır.
- Aynı çiftçi her sahneye yürüyerek girer, işi yapar ve sağa yürüyerek sonraki aşamaya geçer. Son sahnede şişenin yanında kalır.
- Yedi aşama korunur: hasat, ayıklama, yıkama, kırma, yoğurma, sıkım/ayırma ve dolum. Süre 63 saniyedir; duraklatma, hız, zaman çubuğu ve sahne seçimi kullanılabilir.
- Geniş hat görünümü kaldırıldı; kamera sıfırlama ve masaüstünde sürükleyerek döndürme eklendi.
- Tek tek yapraklar, kıvrımlı gövde ve kökler, örgü sepet, eklemli kollar, taş/kumaş/ahşap yüzey dokuları, metal yansımaları, basınç göstergeleri ve şişe etiketi oluşturuldu.
- Modeller stilize ve temsilidir. Model veya kaplama dosyası üçüncü taraf sitelerden indirilmez; geometriler ve küçük yüzey dokuları uygulamada üretilir. Yapraklar tek bir instanced mesh ile çizilir.
- 3B sayfadaki sabit WhatsApp düğmesi, mobil oynatma kontrollerini kapatmaması için gizlenir; iletişim bağlantıları menü ve alt bilgide kalır.

## Görsel referanslar

- [Elle zeytin toplama ve sepet kullanımı — Atlas Etnográfico de Vasconia](https://atlasetnografico.labayru.eus/index.php/Recoleccion_de_la_oliva)
- [Geleneksel ve modern ekipman fotoğrafları — Rapanelli üretim alanı](https://oleista.com/en/oil-mills/sardegna/frantoio-oleario-sorelle-tangianu-soc-coop-13516)
- [Paslanmaz hazne, motor ve kontrol paneli biçimleri — MORI-TEM Oliomio Stile](https://tem.it/en/product/oliomio-stile/)

## Kontroller

ESLint ve 20 test başarılı. Ayrı test tarayıcısında yedi sahnenin seçimi, yakın plan render, son aşamanın tamamlanması ve 390 piksel mobil görünüm doğrulandı; JavaScript hatası görülmedi.
