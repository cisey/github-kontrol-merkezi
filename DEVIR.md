# Proje devri

## 18 Aralık 2026 · Kod lisansı

Sahibinin isteğiyle özgün uygulama koduna [MIT lisansı](LICENSE) eklendi. Üçüncü taraf içeriklerin koşulları değişmedi. Değişiklik belge ve lisans dosyalarıyla sınırlı; uygulama ve veri dosyaları değişmedi.

## 18 Aralık 2026 · README bağlantısı

Canlı site adresi README’de URL olarak görünür ve tıklanabilir hâle getirildi. Uygulama ve sürüm değişmedi.

Bağımlılıksız HTML/CSS/JavaScript, REST API yalnız GET. Varsayılan kullanıcı cisey. Bilinmeyen durum başarı değildir. İlk sürümün API ve tarayıcı kabulü henüz yapılmadı. README, STATUS ve bu belge her aşamada güncellenecek.

## v0.1.1
Tarayıcıda fetch metot olarak yanlış this ile çağrılıyordu. Varsayılan fetch globalThis'e bağlandı. Yeni bağlam regresyon testi ve Chromium smoke testi eklendi. Canlı telefon kabulü bekleniyor.

## v0.1.2
Gerçek Android Chrome ile depo keşfi ve Actions taraması doğrulandı. CI 49780028901 geçti. Kompakt arayüzde sayaçlar tüm depoları kapsar, tıklama filtreler; elle Actions taraması taze veri ister. Yeni sürümün CI sonucunu kontrol et. Sonraki iş dal bazlı detay, devir belgelerinin içeriği ve kota optimizasyonu.

## v0.2.0
Detay ekranında ilk 100 dal, varsayılan dal otomatik seçilir; commit/Actions/belge sorguları seçilen dala göre yapılır. Sürümler depo geneli. Dal ucu son commit sorgusundan, Actions SHA ayrı. Eski async yanıtlar seçim değişince gösterilmez. CI ve canlı detay doğrulaması bekliyor. Belge içeriği henüz okunmuyor.

## v0.3.0
v0.2.0 CI başarılı. Akıllı tarama saklanan Actions sonucunu ancak push ve süre koşulu sağlanırsa atlar; tümünü yenile zorla sorgular. localStorage yalnız public Actions özeti, anahtar yok. Sonuç 24 saatten eskiyse geri yüklenmez. Dal karşılaştırması varsayılan dala göre canlı; belge içeriği seçili dalın commit SHA'sından ve sınırlı uzunlukta okunur. Rapor alıntıları veri olarak işaretlenir. CI ve canlı kabul bekliyor. Sonraki: denetim dizini, sağlık kontrolü, PWA, API hata ve erişilebilirlik denetimi.

## v0.4.0
v0.3.0 CI geçti. Sağlık kontrolleri puan üretmez; bilinmeyen, dikkat ve mevcut sinyaller ayrılır. Denetim dizini kullanıcı isteğiyle seçilen commitin tree SHA üzerinden okunur, kısmi sonuç belirtilir. Belge içeriği seçilen committen alınır. PWA yalnız aynı scope statik kabuğu önbelleğe alır, API isteklerini yakalamaz. Gerçek cihaz kurulum ve yeni CI kabulü bekliyor. Sırada offline depo listesi, Pages/yayın kontrolü, dış kod lisans denetimi ve bağımsız teknik denetim.

## v0.5.0
Favoriler ve public depo snapshot ayrı hesap anahtarlarıyla localStorage'da; snapshot 7 gün, Actions özeti 24 saat sınırı. Offline liste açıkça tarihli, canlı değildir. Pages /pages uç noktası isteğe bağlı; canlı HTTP erişim testi değildir. Release varlıkları GitHub bağlantısıyla. CI ve gerçek cihaz kabulü bekleniyor. Sonraki: bağımsız denetim, dış lisans kaynakları ve hata/erişilebilirlik iyileştirmesi.

## v0.6.0
Actions iş listesi run ID ve varsa run_attempt ile sorgulanır; kısmi liste belirtilir. Açık Issue ve PR /issues yanıtındaki pull_request alanıyla ayrılır; dal kapsamlı değildir. İki özellik de isteğe bağlıdır, salt okunur. Tam log yerine GitHub bağlantısı. v0.5.0 CI geçti. v0.6.0 CI bekliyor. Sonraki: proje hareketleri görünümü, API ve PWA güvenilirliği, dış kaynak lisans incelemesi, bağımsız denetim.

## v0.7.0
v0.6.0 CI geçti. Hareketler yerel mevcut verilerden, ek API isteği olmadan hesaplanır. Rust taraması açık kullanıcı eylemiyle dalları okur; ilk 100 dal sınırı ve hata ayrı gösterilir. Dala git düğmesi detayda ilgili dalı seçer. Snapshot zaman etiketi diğer bildirimlerden bağımsız. v0.7.0 CI bekliyor. Sonraki: harici kaynak lisans incelemesi, güvenilirlik ve bağımsız denetim.

## v0.8.0
v0.7.0 CI geçti. API client doğrulama ve kota koruması güçlendirildi; yeni CI sonucunu kontrol et. PWA güncelleme davranışı iyileştirildi, çok sürümlü gerçek cihaz geçişi henüz doğrulanmadı. Bağımsız denetim için AUDIT_REQUEST.md kullan. Dış projelerden kod alınmadı, lisans incelemesi açık.

## v0.8.1
Bağımsız raporun 13 bulgusu AUDIT_TRACKER.md içinde. İlk paket yüksek veri kaybı senaryolarını, tarama kimliğini, filtreli düğme kapsamını, son owner ve odak davranışını hedefler. Önceki 35 birim testi korunuyor; yeni testler eklendi. CI ve yeniden bağımsız denetim bekliyor. Dış lisanslar ve GKM-12 için kullanıcı lisans seçimi yapılmadı. Kalan bulguları atlama.

## v0.8.2
İkinci paket GKM-04/06/07/08 için düzeltme adayı. Tek client kuyruk ve rezerv; başka sekme veya ortak IP harcamasını bilemez. Cache öncesi bilinen uç doğrulama, dal karşılaştırması SHA sabitleme. Yeni CI sonucu kontrol edilmeden bulgu kapatma. GKM-11/12/13 ve ekran okuyucu kabulü açık.

## v0.8.3
v0.8.1 Chromium başarısızlığı hesap değişiminden kalan filtre nedeniyle; v0.8.3 adayında filtreler hesaplar arası sıfırlanır. Yeni kuyruk testinde ikinci GET ilk tamamlanana kadar beklemelidir, eski tüketici sonuç uygulamamalıdır. Test sonucu bekleniyor.

## v0.8.4
v0.8.3 CI başarılı. v0.8.4 ortak kota/Web Locks, PWA güncelleme kontrolü, 50 kartlık gösterim ve ölçek testleri eklendi. Yeni CI ve bağımsız denetim bekliyor. Ortak IP'nin başka kullanıcılarından gelen istekler kontrol edilemez. Fiziksel Android/ekran okuyucu ve lisans seçimi açık.

## v0.8.4 doğrulama — 16 Aralık 2026
Kaynak commit: `1c593fde739f198bc8408854d6a07ae0bb3903e2`. CI [49793874783](https://github.com/cisey/github-kontrol-merkezi/actions/runs/49793874783), job 153408150560: başarılı; 44/44 birim testi, app.mjs/sw.js sözdizimi, browser-smoke.mjs ve browser-audit.mjs geçti. Chromium, kontrollü API fixture'ları ile çalıştı; gerçek GitHub uçtan uca kabulü değildir. 500 sentetik depoda ilk 50 kart, daha fazla gösterme ve son kaydı arama doğrulandı. 320/390/768/1440 piksel × açık/koyu tema yatay taşma kontrolü geçti; senkron filtre işlem ölçümleri 1,9–4,6 ms (CI ortamı, paint/frame ve tüm tarama maliyeti değil). Ortak Web Locks ile 6 istek bakiyesinde iki sekme arasından yalnız bir toplu GET çıktı, 5 istek rezerv kaldı. PWA testinde v0.8.4→sentetik v0.8.5-test, iki sekme, kullanıcı aktivasyonu, offline yeniden açılış ve yabancı cache korunması geçti. Fiziksel Android, ekran okuyucu, eski v0.8.3 worker'dan geçiş, gerçek ortak IP kotası ve Web Locks olmayan tarayıcılar bu testle doğrulanmadı. Bağımsız yeniden kabul bekleniyor; 13 bulgu gerekçesiz kapatılmadı.

İkinci bağımsız denetim için SECOND_AUDIT_REQUEST.md kullan. Denetlenen kaynak kod commit'i sabit; bu belge güncellemesi uygulama kodunu değiştirmez. Projeye LICENSE eklenmedi: sahibin açık lisans seçimi bekleniyor. Ücretli hizmet veya dış kaynak kodu alınmadı.

## v0.8.5
İkinci bağımsız denetim (v0.8.4, 1c593fde) şartlı kabul, yeni GKM-14/15. Düzeltme adayı ve regresyonlar main'e eklendi. Paylaşılan GET bilinçli olarak korunuyor ve kullanıcıya gösteriliyor; yeni ağ isteği vaat edilmiyor. GKM-14 bozuk kaydı okuma/yazma ve ağ cache öncesi reddetme. Yeni CI/bağımsız kabul bekleniyor. Açık cihaz/uyumluluk/lisans sınırlarını koru.

## v0.8.6
GKM-14/15 v0.8.5 CI başarılı. v0.8.6 Rust paneli ölçek, iptal, ek şema doğrulaması ve SHA güncellik iyileştirmeleri. Üçüncü bağımsız denetim öncesi kesin kaynak SHA ve yeni CI kaydedilmeli; cihaz ve lisans açık. Yeni framework/ücretli hizmet yok.

Üçüncü denetim: THIRD_AUDIT_REQUEST.md. Kaynak SHA a128723c40b2d2020bc40472162a731d718aa82e, CI 49805674694. Sonuç tamamlanmadan başarı iddia etme. Uygulama lisansı ve fiziksel cihaz kabulü açık.

## v0.8.6 kesin CI doğrulaması — 16 Aralık 2026
Kaynak commit: `a128723c40b2d2020bc40472162a731d718aa82e`. CI [49805674694](https://github.com/cisey/github-kontrol-merkezi/actions/runs/49805674694), job 153449013967: başarıyla tamamlandı. 49/49 birim testi, sıfır hata, app/sw sözdizimi, browser-smoke.mjs ve browser-audit.mjs başarılı. 500 sentetik depoda ana ve Rust paneli 50 kart, devam ve tüm liste araması; 8 ekran/tema kombinasyonu; ortak kota ve iki sürüm PWA testi geçti. Ana liste senkron filtre süresi 1,7–2,3 ms (CI, paint veya fiziksel cihaz ölçümü değil). Önceki 48 test ve regresyonlar korunuyor. Üçüncü bağımsız denetim için kaynak donduruldu. Gerçek cihaz, ekran okuyucu, lisans tercihi ve Web Locks olmayan ortam/başka IP sınırları açık. Canlı Pages bayt eşitliği bu adımda doğrulanmadı.

## v0.8.7 — üçüncü bağımsız denetim sonrası dar bakım
Dot'un v0.8.6 üçüncü raporu kişisel salt okunur günlük kullanım için kabul verdi. 49/49, iki Chromium, üç mutasyon ve canlı dokuz dosya eşitliği bağımsız doğrulandı. GKM-01/02/03/05/06/08/09/14/15 kapandı; GKM-04/07/10/11/13 kısmi; GKM-12 açık. Yeni GKM-16 (orta): Rust özetinde 503 ayrımı; GKM-17 (düşük): Rust güncellenirken klavye odağı. v0.8.7 adayında Rust denenen/doğrulanan/kısmi/başarısız/denenmeyen sayaçları ve kota ön kontrol kodu; odak ve scroll koruma, kart yoksa Rust arama alanına dönüş; Actions SHA 40 hex biçim kontrolü (eksik/null/boş ayrı bilinmeyen). SHA fixture'ları gerçek biçime yükseltildi, assertion gevşetilmedi. Yeni 2 birim ve Chromium regresyonu CI bekliyor. Dördüncü kapsamlı denetim önerilmedi. Fiziksel Android, ekran okuyucu, lisans, farklı IP/kilitsiz tarayıcı ve mobil performans sınırları açık.

## v1.0.0 sürüm hazırlığı — 16 Aralık 2026
v0.8.7 kaynak `0cc8e45286b4ebc50bf285f038572a01a94772d1` CI 49811349262/job 153468933262: 51/51 birim, iki Chromium, 8 ekran/tema ve 500 sentetik repo; GKM-16/17 regresyonları geçti. Üçüncü bağımsız kabul yalnız v0.8.6 için; v0.8.7 sonraki geliştirici CI'ı. v1.0.0 sürüm etiketi ve PWA cache sürümü, kullanım/README/CHANGELOG/ROADMAP/RELEASE_NOTES düzenlendi; işlev değiştirilmedi. v1.0.0 CI sonucu henüz bekleniyor. Release job yalnız main push commit mesajı 'Release v1.0.0' ve test başarı şartıyla, GitHub geçici GITHUB_TOKEN (yalnız release job contents:write) kullanır; uygulama token almaz. Fiziksel Android/ekran okuyucu, lisans ve Web Locks/başka IP sınırları açık. Eski denetim belgeleri korunur.

## Alt bilgi bağlantıları
Ana proje sayfası bağlantısı alt bilgiye eklendi. Mevcut depo bağlantısı ve README’deki canlı uygulama adresi korundu. Daha önce kurulmuş uygulamaların yeni alt bilgiyi alabilmesi için yalnızca PWA kabuk önbelleğinin anahtarı yenilendi; uygulama sürümü ve verileri değişmedi.

## 2026-12-18 — Depo temizliği

v1.0.0 için tek seferlik yayın işi kaldırıldı; [yayımlanan sürüm ve notları](https://github.com/cisey/github-kontrol-merkezi/releases/tag/v1.0.0) yerinde. Ayrı yol haritasındaki bakım öncelikleri README’ye alındı. Uygulama dosyaları, test adımları ve tarihsel denetim belgeleri değişmedi.

## 26 Aralık 2026 – v1.0.1 denetim düzeltmeleri (aday)
Bağımsız rapor 80810b8 üzerindeki 10 bulgu ayrı dalda ele alındı. [Ayrıntılı kabul matrisi](AUDIT_FIXES_20261226.md). Önceki denetim ve sürüm kayıtları korunur. Onaylı yayın, fiziksel Android ve gerçek GitHub kotası kabulü ayrı.

## 29 Aralık 2026 – repo grupları / tasarım pilotu
**Kullanıcı amacı:** GitHub Control Center'da ilgilenilen projeleri kişisel koleksiyonlara ayırmak; UI ortak tasarım standardına uymalı. Kaynak fikir: [dear-github #74](https://github.com/dear-github/dear-github/issues/74); mevcut uygulamanın genişletilmesidir, oradan kod kopyalanmadı ve talep ödeme garantisi değildir.
**Kod:** `core.mjs` yerel etiket şeması/normalizasyon/filtre, `app.mjs` UI ve hesap/ID deneyimi, `index.html` etiket dialog/filtre, `style.css` semantik tema ve 44px hedefler. Sürüm kabuğu index/app/sw ve test fixture birlikte 1.1.0. `tests/browser-groups.mjs` sentetik tam kullanım senaryosu. Mevcut 60 birim teste 4 eklendi; hiçbir eski test kaldırılmadı.
**Karar:** Uygulama yalnız açık repoları okur; etiketler GitHub topics değiştirmez. Uygulama içinden dışa aktar/aktar, toplu etiket düzenleme ve cihazlar arası senkron bu pilotun kapsamı dışında.
**Doğrulama:** 64 birim, dört Chromium senaryosu başarılı; canlı Pages ve fiziksel kabul bekliyor. Ayrı dalda tut, ana dalı kullanıcının onayı olmadan birleştirme.
