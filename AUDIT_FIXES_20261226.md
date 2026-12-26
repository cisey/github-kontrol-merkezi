# 26 Aralık 2026 bağımsız denetim kapatma matrisi

Kaynak rapor: `github-kontrol-merkezi-bagimsiz-denetim.md`, ana dal `80810b846387210d5f4988f366babdfb0088f90f` (5 P2, 5 P3). Aşağıdaki kimlikler yalnız bu rapordaki 01–10 bulgularıdır; eski AUDIT_TRACKER kimlikleri/kanıtları değiştirilmedi.

| Bulgu | Aday düzeltme | Kanıt / kabul |
|---|---|---|
| 01 P2 | Dal/commit/Actions ve Rust dal listesi taze ağ GET; kart yenilemesi depo bellek girdilerini ve açık eski raporu geçersiz kılar; bekleyen eski istek yeniden cache yazamaz. Gözlem zamanı ayrı. | Audit 01 birim + Chromium A başarı → B hata, Rust kaldırıldı, yeni GET, B raporu. |
| 02 P2 | Sayısal pozitif ID ile Actions v3 kayıt anahtarı; önceden kimliksiz kayıt taze sayılmaz. Aynı adın ID değişimi bellek/saklanan sonuçtan yalıtılır. | Audit 02: aynı pushed_at ile başka ID, iki ayrı kayıt, gecikmiş eski yazma; Chromium yeni kimlik önce bilinmiyor. Favoriler ad bazlı eski anahtarlarla korunur. |
| 03 P2 | Service Worker v1.0.1 aynı sürüm ikinci HTML anahtarından eksik kopyayı onarır; gerekirse çevrimiçi sürümü doğrular; sürüm karışması veya çevrimdışı iki eksikte anlaşılır 503 HTML. | Chromium aynı sürüm kardeş/çevrimiçi onarım; çevrimdışı çift eksik ve farklı sürüm reddi, geri gelen ağda kurtarma. |
| 04 P2 | Actions total_count türü ve ilk sayfa tutarlılığı; geçerli çalışma/durum/sonuç, eksik çalışma taze değil; boş saklanan kayıt açık total_count=0 kanıtı ister. Hata son iyi sonucu ezmez. | Audit 04 birim ve Chromium bozuk total_count, geçerli boş liste ve saklanan çalışmasız başarı. |
| 05 P2 | Dış metin tek satır güvenli Markdown kod spanı; ayrı doğrulanmış bağlantı, ön sürüm ve gözlem zamanı. | Audit 05 saldırgan başlık + dış URL, ön sürüm, Chromium gerçek kopyalama akışı (sahte pano). |
| 06 P3 | API: private === false, varsa visibility === public, sayısal ID; doğrulanmış snapshot v2. Kimliksiz/görünürlüğü kanıtlanmamış eski snapshot değil. | Audit 06 birim; Chromium çelişkili yanıt eski kamu snapshot'ı ezmiyor. Özel depo sızıntısı gözlenmedi; yalnız sentetik örnek. |
| 07 P3 | Kota ayrı canlı metin; API/sekme/zaman/görünürlük; yerel tazelik eşiği ağ isteği olmadan güncellenir. | Chromium son başlık sayısı, 301 saniye sanal saat, tahmin 0→1 ve eski rozet; ağ yok. |
| 08 P3 | Başlangıçta, görünürlük dönüşü ve açık panelde 30 saniyede süresi dolmuş depo/Actions anahtarlarını seçici temizle; favori ve dış anahtarlar korunur. | Audit 08, Chromium 8 gün; anahtarlar yok, eski başarı yok, favori kalıcı. Kapalı sekmede fiziksel silme zaman garantisi yok. |
| 09 P3 | Mevcut tema/tokenlar korunarak uzun dal durum etiketi esneyip sarılır, kartı büyütmez. | Chromium tarama sonrası 320/390/768/1366 px × açık/koyu; scrollWidth <= innerWidth. |
| 10 P3 | Sayfalarda tekrar ID/ad görülünce kısmi uyarı, kararsız sonuç güvenilir tam snapshot'ı ezmez; Yükle ile yeniden sorgu. | Audit 10: 101 kayıt hareketi → 100 ve kısmi; Chromium görünür uyarı/önceki snapshot korunur. |

## Test sınırları

`node --test core.test.mjs` (51 önceki + 9 yeni), gerçek yerel Chromium `tests/browser-smoke.mjs`, `tests/browser-audit.mjs`, `tests/browser-regression.mjs`. CI aynı komutları koşturur. Taklit API, yeni boş tarayıcı bağlamları, gerçek yerel HTML/JS/CSS ve Service Worker. Dış ağ, gerçek hesap, gerçek IP kotası, fiziksel Android ve ekran okuyucu sınanmadı. Web Locks olmayan tarayıcıda atomik garanti yoktur. GitHub Pages ve sürüm yayını kullanıcı onayına tabidir. Eski v1 snapshot/kimliksiz Actions tekrar doğrulanana kadar yok sayılır; favoriler ve diğer same-origin verileri silinmez. Her zaman en güncel dal/commit bilgisi için GitHub kaydını ayrıca doğrulayın.
