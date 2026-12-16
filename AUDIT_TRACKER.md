# Bağımsız denetim takip kaydı

Denetlenen commit: 8c792563292df6241f6df1e54f0961de4f752eb0. Dot: 13 bulgu, 2 yüksek, 9 orta, 2 düşük. Kaynak: kullanıcının sunduğu GITHUB_KONTROL_MERKEZI_BAGIMSIZ_DENETIM.md. Hiçbir bulgu yeniden doğrulanmadan kapatılmaz.

| ID | Öncelik | Durum / kabul ölçütü |
|---|---|---|
| GKM-01 | Yüksek | Düzeltme adayı: ayrı favori anahtarları + storage olayı; iki sekme ekle/kaldır/reload. |
| GKM-02 | Yüksek | Düzeltme adayı: son geçerli sonuç ve hata ayrımı, depo başına merge; 503 + başarı + offline/reload, yarış. Web Locks olmayan tarayıcıda aynı kayıt atomik değil. |
| GKM-03 | Orta | Düzeltme adayı: ayrı scan epoch, geç yanıt reddi; gecikmiş iki istek testi. |
| GKM-04 | Orta | Düzeltme adayı: tek istemci kuyruğu, toplu taramaya 5 istek rezerv; 0/1/10 ve yenilenme testi. Sekme/ortak IP ortak bütçesi açık. |
| GKM-05 | Orta | Düzeltme adayı: görünen depo sayısı ve kapsam etiketi; filtreli test. |
| GKM-06 | Orta | Düzeltme adayı: son çalışma dal/SHA ve eski durum uyarısı, dal detayında SHA uyumsuzluğu; main genel sağlığı iddiası yok. |
| GKM-07 | Orta | Düzeltme adayı: bilinen endpoint şema kontrolü cache öncesi; bozuk 200, yanlış dal, null step testleri. |
| GKM-08 | Orta | Düzeltme adayı: compare sabit SHA uçları ve rapor alanları; tarayıcı fixture güncellendi. |
| GKM-09 | Orta | Düzeltme adayı: son geçerli owner, offline reload. |
| GKM-10 | Orta | Kısmi düzeltme: odağı geri yükleme, dialog adı; ekran okuyucu ve klavye kabulü açık. |
| GKM-11 | Orta | Açık: iki sürüm PWA, kullanıcı güncelleme seçimi, Android. |
| GKM-12 | Düşük | Açık: uygulama lisansı sahibinin kararı; upstream kaynak aktarılmadı. |
| GKM-13 | Düşük | Açık: 200–500 kart ölçümü ve bakım sınırı. |

İlk paket testleri henüz çalıştırılmadı; CI sonucunu ayrıca kaydet. Bu tablo bağımsız kabul raporu değildir.

Paket 2: v0.8.2; ilk paketin birim testleri geçti, Chromium sonucu henüz doğrulanmadı. İkinci paket testleri CI bekliyor.

Paket 3: v0.8.1 CI 49793002238 birim 38/38, Chromium hesap değişimi son senaryosunda başarısız. GKM-09 için hesap değişiminde filtre sıfırlama v0.8.3'e eklendi. GKM-03/04 ortak sıra testi iki istek arasındaki gerçek sıralamayı denetliyor. Son CI bekleniyor.

Paket 4: v0.8.3 CI 49793455797 başarılı (43 birim + genişletilmiş Chromium). GKM-04 aynı origin sekmelerinde ortak Web Locks ve kota bilgisi; GKM-11 sürüm tutarlı kabuk, kullanıcı aktivasyonu, diğer sekmelerin yenilenmesi; GKM-13 50 kart sınırı ve 500 kayıt kabul testi. v0.8.4 CI bekleniyor. GKM-12 açık, GKM-10 ekran okuyucu ve GKM-11 fiziksel Android açık; hiçbir bulgu bağımsız yeniden kabul olmadan kapatılmadı.

## v0.8.4 doğrulama — 16 Aralık 2026
Kaynak commit: `1c593fde739f198bc8408854d6a07ae0bb3903e2`. CI [49793874783](https://github.com/cisey/github-kontrol-merkezi/actions/runs/49793874783), job 153408150560: başarılı; 44/44 birim testi, app.mjs/sw.js sözdizimi, browser-smoke.mjs ve browser-audit.mjs geçti. Chromium, kontrollü API fixture'ları ile çalıştı; gerçek GitHub uçtan uca kabulü değildir. 500 sentetik depoda ilk 50 kart, daha fazla gösterme ve son kaydı arama doğrulandı. 320/390/768/1440 piksel × açık/koyu tema yatay taşma kontrolü geçti; senkron filtre işlem ölçümleri 1,9–4,6 ms (CI ortamı, paint/frame ve tüm tarama maliyeti değil). Ortak Web Locks ile 6 istek bakiyesinde iki sekme arasından yalnız bir toplu GET çıktı, 5 istek rezerv kaldı. PWA testinde v0.8.4→sentetik v0.8.5-test, iki sekme, kullanıcı aktivasyonu, offline yeniden açılış ve yabancı cache korunması geçti. Fiziksel Android, ekran okuyucu, eski v0.8.3 worker'dan geçiş, gerçek ortak IP kotası ve Web Locks olmayan tarayıcılar bu testle doğrulanmadı. Bağımsız yeniden kabul bekleniyor; 13 bulgu gerekçesiz kapatılmadı.

| Bulgu | İkinci denetim öncesi durum |
|---|---|
| GKM-01–03, 05, 09 | v0.8.3 ve v0.8.4 smoke regresyonları geçti; bağımsız kabul açık. |
| GKM-04 | 6/5 rezerv senaryosu ve ortak sekme kilidi CI'da geçti; gerçek ortak IP ve kilitsiz tarayıcı sınırı açık. |
| GKM-06–08 | Geliştirici regresyonları geçti; stale kapsam ve compare tutarlılığı bağımsız yeniden incelenmeli. |
| GKM-10 | Klavye odak regresyonu ve temel layout geçti; ekran okuyucu ve ek klavye senaryoları açık. |
| GKM-11 | Sentetik iki sürüm geçişi geçti; fiziksel Android ve eski worker geçişi açık. |
| GKM-12 | Uygulama lisansı sahibi kararı açık; uygulama kodu kopyalanmadı. |
| GKM-13 | 500 sentetik kayıt, sınırlı kart render ve filtre ölçümü geçti; gerçek cihaz, paint ve uzun tarama profili açık. |

## İkinci bağımsız denetim (v0.8.4)
Kaynak: GITHUB_KONTROL_MERKEZI_IKINCI_BAGIMSIZ_DENETIM.md, 16 Aralık 2026. Şartlı kabul; bağımsız 44/44, iki Chromium, üç mutasyon. GKM-01/02/05/08/09 kapandı (ilk kusurlar); GKM-03/04/06/07/10/11/13 kısmi, GKM-12 açık. GKM-14 yüksek: sayısal SHA API/cache/disk üzerinden render hatası; v0.8.5 adayında run alan doğrulaması, bozuk kayıt izolasyonu, finally, regresyon. GKM-15 orta: aynı bekleyen GET tekrar kullanımı; v0.8.5 adayında açık bekleme ve sonuç bildirimi, başlangıç zamanı korunur. GKM-06 dal etiketi rozetine taşındı; sayaçlar son kayıt, main sağlığı değil. Yeni CI ve bağımsız kabul bekliyor. GKM-10 fiziksel ekran okuyucu, GKM-11 Android, GKM-12 lisans, GKM-13 Rust paneli ve gerçek cihaz performansı açık.

## v0.8.6 aday
v0.8.5 CI 49805116739 başarıyla tamamlandı. GKM-14/15 yeni regresyonları geçti, bağımsız kapatma bekliyor. GKM-06: bilinmeyen SHA ve eski hareket uyarısı. GKM-07: Pages, iş/adım, release, issue, dosya iç alan tipleri. GKM-13: Rust paneli 50 kart + arama/daha fazla, 500 sentetik kayıt testi; durdurma ve offline iptali. GKM-03: Rust iptal nesli. GKM-04/10/11/12 sınırları korunuyor. Yeni CI bekliyor.

Üçüncü denetim görevi THIRD_AUDIT_REQUEST.md. v0.8.6 kaynak SHA a128723c40b2d2020bc40472162a731d718aa82e. CI 49805674694 birim/syntax başarılı, Chromium bu kayıt anında bekliyor.

## v0.8.6 kesin CI doğrulaması — 16 Aralık 2026
Kaynak commit: `a128723c40b2d2020bc40472162a731d718aa82e`. CI [49805674694](https://github.com/cisey/github-kontrol-merkezi/actions/runs/49805674694), job 153449013967: başarıyla tamamlandı. 49/49 birim testi, sıfır hata, app/sw sözdizimi, browser-smoke.mjs ve browser-audit.mjs başarılı. 500 sentetik depoda ana ve Rust paneli 50 kart, devam ve tüm liste araması; 8 ekran/tema kombinasyonu; ortak kota ve iki sürüm PWA testi geçti. Ana liste senkron filtre süresi 1,7–2,3 ms (CI, paint veya fiziksel cihaz ölçümü değil). Önceki 48 test ve regresyonlar korunuyor. Üçüncü bağımsız denetim için kaynak donduruldu. Gerçek cihaz, ekran okuyucu, lisans tercihi ve Web Locks olmayan ortam/başka IP sınırları açık. Canlı Pages bayt eşitliği bu adımda doğrulanmadı.

## v0.8.7 — üçüncü bağımsız denetim sonrası dar bakım
Dot'un v0.8.6 üçüncü raporu kişisel salt okunur günlük kullanım için kabul verdi. 49/49, iki Chromium, üç mutasyon ve canlı dokuz dosya eşitliği bağımsız doğrulandı. GKM-01/02/03/05/06/08/09/14/15 kapandı; GKM-04/07/10/11/13 kısmi; GKM-12 açık. Yeni GKM-16 (orta): Rust özetinde 503 ayrımı; GKM-17 (düşük): Rust güncellenirken klavye odağı. v0.8.7 adayında Rust denenen/doğrulanan/kısmi/başarısız/denenmeyen sayaçları ve kota ön kontrol kodu; odak ve scroll koruma, kart yoksa Rust arama alanına dönüş; Actions SHA 40 hex biçim kontrolü (eksik/null/boş ayrı bilinmeyen). SHA fixture'ları gerçek biçime yükseltildi, assertion gevşetilmedi. Yeni 2 birim ve Chromium regresyonu CI bekliyor. Dördüncü kapsamlı denetim önerilmedi. Fiziksel Android, ekran okuyucu, lisans, farklı IP/kilitsiz tarayıcı ve mobil performans sınırları açık.

## v1.0.0 sürüm hazırlığı — 16 Aralık 2026
v0.8.7 kaynak `0cc8e45286b4ebc50bf285f038572a01a94772d1` CI 49811349262/job 153468933262: 51/51 birim, iki Chromium, 8 ekran/tema ve 500 sentetik repo; GKM-16/17 regresyonları geçti. Üçüncü bağımsız kabul yalnız v0.8.6 için; v0.8.7 sonraki geliştirici CI'ı. v1.0.0 sürüm etiketi ve PWA cache sürümü, kullanım/README/CHANGELOG/ROADMAP/RELEASE_NOTES düzenlendi; işlev değiştirilmedi. v1.0.0 CI sonucu henüz bekleniyor. Release job yalnız main push commit mesajı 'Release v1.0.0' ve test başarı şartıyla, GitHub geçici GITHUB_TOKEN (yalnız release job contents:write) kullanır; uygulama token almaz. Fiziksel Android/ekran okuyucu, lisans ve Web Locks/başka IP sınırları açık. Eski denetim belgeleri korunur.
