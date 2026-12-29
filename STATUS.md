# Durum — 16 Aralık 2026

## 18 Aralık 2026 · Kod lisansı

Sahibinin isteğiyle özgün uygulama koduna [MIT lisansı](LICENSE) eklendi. Üçüncü taraf içeriklerin koşulları değişmedi. Değişiklik belge ve lisans dosyalarıyla sınırlı; uygulama ve veri dosyaları değişmedi.

## 18 Aralık 2026 · README bağlantısı

Canlı site adresi README’de URL olarak görünür ve tıklanabilir hâle getirildi. Uygulama ve sürüm değişmedi.


v0.1 başlangıç: depo keşfi, arama, son Actions çalışması, proje detayları ve devir özeti, tema. GitHub'a aktarılan sürümün CI, gerçek API ve mobil tarayıcı kabulü henüz doğrulanmadı. Yerelde ayrı geliştirme paketinde 8 birim testi geçti; bu sonuç uzaktaki dosyalar için CI kanıtı değildir.

## v0.1.1
Android Chrome ekran görüntüsünde `Illegal invocation` hatası görüldü. Varsayılan fetch global nesneye bağlandı, HTML ve modül URL'leri sürümlendi. Önceki 8 test çağrı bağlamını sınamıyordu; dokuzuncu test eklendi. Yerel dokuz test geçti. Yerel Chromium navigasyonu ortam tarafından engellendi; CI'a gerçek Chromium ile mobil boyutta sayfa açma, taklit API ile depo yükleme ve Actions taraması eklendi. CI ve canlı Pages kabulü henüz doğrulanmadı.

## Canlı doğrulama
16 Aralık 2026 13:54: Kullanıcı Android Chrome ekran görüntüsünde 13 depo, kalan 58 API isteği ile gerçek depo yüklemesini doğruladı. CI 49779720128: 9/9 birim testi ve sözdizimi kontrolü geçti; Chromium kurulumu ubuntu-latest (26.04) ile Playwright 1.56.1 uyumsuzluğu nedeniyle başarısız, tarayıcı testi çalışmadı. CI için ubuntu-24.04 sabitlenecek. Actions taraması ve detay ekranının canlı kabulü henüz yok.

## v0.1.2
16 Aralık 2026 13:56 Android Chrome: 14/14 depo Actions taraması, 11 başarılı, 0 başarısız, 1 devam eden, 2 diğer/kayıt olmayan durum; kalan 42 API isteği. CI 49780028901 başarılı (Ubuntu 24.04, Chromium, taklit API). Yeni sürüm: kompakt üst alan, 8 durum sayacı, sayaçlarla filtreleme, elle Actions taramasında taze istek. Yeni birim ve Chromium kontrolleri eklendi; bu commit için CI ve canlı kabul henüz bekleniyor. Dal bazlı detaylar sonraki aşama.

## v0.2.0
16 Aralık 2026 14:00 Android Chrome: v0.1.2 canlı 14/14, 12 başarılı, 1 başarısız, 1 kayıt yok, kalan 27 API isteği. v0.1.2 CI 49780410571 başarılı. Dal seçimi, seçilen dala ait commit/Actions/kök belgeleri, güncel dal ucu ile son Actions commit farkı, depo geneli sürüm etiketi ve dal kapsamlı devir özeti eklendi. Yeni testler CI bekliyor; canlı detay kabulü henüz yok. Belge içerikleri, dal karşılaştırması ve kota optimizasyonu sonraki iş.

## v0.3.0
v0.2.0 CI 49781161243 başarılı. Yeni: hesap bazında 24 saatlik public Actions sonuç deposu, başarılı/başarısız vb. son sorgu zamanı, 5 dk akıllı tarama (çalışan iş 30 sn), push değişimi ile yenileme, tümünü yenile seçeneği. Dal karşılaştırması isteğe bağlı; devir belgeleri seçili commit SHA üzerinden UTF-8 olarak okunur (100 KB üst sınır, 12.000 karakter önizleme ve rapor). Yeni testler CI bekliyor. Gerçek API ve mobil kabul henüz yapılmadı. Depo listesi her açılışta canlı alınır; offline PWA henüz yok.

## v0.4.0
v0.3.0 CI 49781683147 başarılı. Yeni: seçili commit SHA ile tutarlı kök belge listesi, sınırlı proje sağlık göstergeleri, isteğe bağlı commit dosya ağacı üzerinden denetim/kabul belgeleri keşfi (100 gösterim, kısmi ağaç uyarısı), içeriği rapora ekleme. PWA manifesti, SVG ikonları, sürümlü service worker ve çevrimdışı uygulama kabuğu eklendi. GitHub API çevrimdışı çalışmaz; depo listesi offline saklanmıyor. Yeni CI ve gerçek cihaz PWA kurulum kabulü bekliyor. Denetim belge adı eşleşmesi gerçek denetim sonucu değildir.

## v0.5.0
v0.4.0 CI 49783319629 başarılı. Favoriler hesap bazında yerel saklanır ve öne alınır; favori filtresi eklendi. Public depo listesi 7 güne kadar saklanır, ağ/kota hatasında veya offline tarihli liste kullanılır. Offline Actions yenileme kapalıdır. Sürüm varlıkları doğrudan GitHub bağlantısı ve boyutla gösterilir. Pages sorgusu isteğe bağlı, 404/403 gibi hatalar doğrulanamadı olarak gösterilir. Yeni birim ve tarayıcı testleri CI bekliyor. Gerçek cihaz kabulü bekliyor.

## v0.6.0
v0.5.0 CI 49783786063 başarılı (23 birim ve Chromium). Yeni: seçilen dalın Actions çalışmalarına ait iş/adım detayları, çalışma denemesi sabitleme, GitHub job bağlantıları, depo genelinde açık Issue/PR ayrımı (ilk 100 kayıt), ikisinin devir özetine eklenmesi. Tam Actions logu ve tüm sayfaların çekilmesi yok. 4 yeni birim testi ve Chromium senaryoları eklendi; CI ve canlı kabul bekliyor.

## v0.7.0
v0.6.0 CI 49784512978 başarılı (27 birim testi, Chromium). Yeni: Depolar/Hareketler/Rust geçişi görünümleri. Hareketler mevcut push ve son Actions zamanlarına göre sıralanır; tam commit geçmişi değildir. Rust keşfi isteğe bağlı ilk 100 dalı sorgular, rust-migration dalı varsa doğrudan dal detayını açar. Yok/kısmi/doğrulanamadı ayrımı; ilerleme yüzdesi uydurulmaz. Çevrimdışı snapshot uyarısı ayrı kalıcı satırda. 2 yeni birim testi ve tarayıcı senaryosu eklendi. Yeni CI ve canlı cihaz kabulü bekliyor.

## v0.8.0
v0.7.0 CI 49785383763 başarılı (29 birim testi + Chromium). API yolu/origin, depo ve Actions yanıtı doğrulaması; tekrar eden depo kayıtlarını birleştirme, secondary rate limit beklemesi, JSON/ağ hata ayrımı, 120 kayıt bellek sınırı; snapshot ile akıllı tarama sonucu atlanmaması; belge tekrar önizleme ve eski modal yanıt koruması; PWA güncelleme cache bypass ve başarısız navigasyon fallback. 6 yeni birim testi. CI ve gerçek cihaz kabulü bekliyor. Üçüncü taraf kod alınmadı. Bağımsız denetim görev belgesi eklendi.

## v0.8.1 — bağımsız denetim düzeltme paketi 1
Denetim 8c792563292df6241f6df1e54f0961de4f752eb0, CI 49788153836 başarılı. GKM-01/02/03/05/09 ve GKM-10 odak/ad düzeltmeleri uygulandı; henüz kapatılmadı. Favori depo başına ayrı anahtar ve storage senkronu; Actions son geçerli sonuç/son hata ayrı, depo başına yazım ve Web Locks varsa sıra; tarama kimliği, düğme kapsamı, son owner, odak geri yükleme. Yeni 3 birim ve çok sekmeli Chromium regresyonları CI bekliyor. GKM-04/06/07/08/11/12/13 açık; GKM-10 ekran okuyucu kabulü açık. Web Locks olmayan tarayıcılarda aynı depo için tam atomik yarış önleme garanti değil.

## v0.8.2 — bağımsız denetim düzeltme paketi 2
v0.8.1 birim ve sözdizimi adımları geçti; Chromium henüz doğrulanmadı. GKM-04: tek API kuyruğu, toplu taramada 5 istek rezerv, istek üst sınırı önizlemesi; tek sekme/istemci kapsamı (sekme ve ortak IP genel kotası garanti değil). GKM-06: dal/SHA ve güncellik görünür; farklı SHA veya eskimiş kayıt nötr/uyarı durumu. GKM-07: bilinen endpoint yanıtları cache öncesi doğrulanır, bozuk HTTP 200 cache dışı. GKM-08: karşılaştırma iki sabit commit SHA ile; rapora SHA. Beş yeni birim testi eklendi. CI bekliyor. GKM-11/12/13 ve GKM-10 ekran okuyucu, fiziksel cihaz, bağımsız yeniden kabul açık.

## v0.8.3
v0.8.1 CI 49793002238: 38 birim ve sözdizimi geçti; Chromium son hesap değiştirme senaryosunda Custom görünürlüğü için zaman aşımı. Önceki arama yeni hesaba taşınıyordu. Hesap değişiminde arama/durum/favori filtresi sıfırlanır. Ortak kuyruk regresyonu sıra beklemesini doğrular; iki gecikmiş çağrı testi sınırlı bekleme kullanır. v0.8.3 CI bekliyor; hiçbir bulgu kapatılmadı.

## v0.8.4 — denetim düzeltme paketi 4
v0.8.3 CI 49793455797 tümü başarılı (43 birim ve çok sekmeli Chromium). GKM-04 ortak tarayıcı originindeki sekmeler için Web Locks API kuyruğu ve tarihli kota verisi paylaşımı; başka cihaz/IP ve Web Locks yoksa atomik garanti yok. GKM-11 sürüm tutarlı cache, bekleyen worker için açık güncelleme seçimi, açık sekmeler controllerchange ile yenilenir. GKM-13 50 kartlık gösterim, arama/filtre/tarama tüm eşleşen kayıtları kapsar. Ek Chromium kabul senaryoları: iki sürüm, yabancı cache, 500 kayıt, dört genişlik ve iki tema, iki sekme kota. Yeni CI bekliyor. Ekran okuyucu ve fiziksel Android kabulü yok. Uygulama lisansı sahibinin kararı; dış kod aktarılmadı.

## v0.8.4 doğrulama — 16 Aralık 2026
Kaynak commit: `1c593fde739f198bc8408854d6a07ae0bb3903e2`. CI [49793874783](https://github.com/cisey/github-kontrol-merkezi/actions/runs/49793874783), job 153408150560: başarılı; 44/44 birim testi, app.mjs/sw.js sözdizimi, browser-smoke.mjs ve browser-audit.mjs geçti. Chromium, kontrollü API fixture'ları ile çalıştı; gerçek GitHub uçtan uca kabulü değildir. 500 sentetik depoda ilk 50 kart, daha fazla gösterme ve son kaydı arama doğrulandı. 320/390/768/1440 piksel × açık/koyu tema yatay taşma kontrolü geçti; senkron filtre işlem ölçümleri 1,9–4,6 ms (CI ortamı, paint/frame ve tüm tarama maliyeti değil). Ortak Web Locks ile 6 istek bakiyesinde iki sekme arasından yalnız bir toplu GET çıktı, 5 istek rezerv kaldı. PWA testinde v0.8.4→sentetik v0.8.5-test, iki sekme, kullanıcı aktivasyonu, offline yeniden açılış ve yabancı cache korunması geçti. Fiziksel Android, ekran okuyucu, eski v0.8.3 worker'dan geçiş, gerçek ortak IP kotası ve Web Locks olmayan tarayıcılar bu testle doğrulanmadı. Bağımsız yeniden kabul bekleniyor; 13 bulgu gerekçesiz kapatılmadı.

## v0.8.5 — ikinci bağımsız denetim düzeltmeleri
Dot v0.8.4 için şartlı kabul verdi; GKM-01/02/05/08/09 kapandı, GKM-03/04/06/07/10/11/13 kısmi, GKM-12 açık. Yeni GKM-14 yüksek: sayısal Actions SHA ile kalıcı render hatası; GKM-15 orta: aynı bekleyen GET tekrar kullanımı açıklanmıyor. Aday düzeltme: ağ ve yerel kayıt run alan türleri, bozuk kaydı izole etme, render SHA güvenliği, finally ile tarama kontrolleri, mevcut isteğin başlangıcı ve açık bekleme/sonuç bildirimi. Dal etiketi rozette, sayaçların son kayıt kapsamı açıklanır. 4 ek birim ve Chromium senaryoları; yeni CI bekliyor. Fiziksel Android/ekran okuyucu/lisans açık.

## v0.8.6
v0.8.5 CI 49805116739, job 153447080097: başarıyla tamamlandı (48 birim, iki Chromium). GKM-14/15 regresyonları geçti; bağımsız tekrar kabul bekliyor. v0.8.6: Rust paneli ilk 50 kart, tüm liste araması, daha fazla gösterme, tarama durdurma/çevrimdışı nesil iptali; ilave API iç alan kontrolü, Actions SHA bilinmiyor ve eski hareket vurgusu. 49 birim ve iki Chromium senaryosu için CI bekleniyor. Kalan fiziksel Android, ekran okuyucu, lisans seçimi ve Web Locks olmayan/başka IP ortamları bağımsız doğrulanmadı.

Üçüncü denetim talimatı THIRD_AUDIT_REQUEST.md; kaynak v0.8.6 a128723c40b2d2020bc40472162a731d718aa82e. CI 49805674694 birim ve sözdizimi geçti, Chromium henüz kesinleşmedi (bu kayıt anında). Kaynak kodu değişmeden denetim belgeleri güncellendi.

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

## 29 Aralık 2026 · v1.1.0-pilot · Kişisel gruplar ve ortak tasarım
- Taban: ana dal 66a483e; geliştirme ayrı pilot dalında. Canlı yayın / kullanıcı kabulü henüz yapılmadı.
- Kullanım senaryosu: kartta **Etiketle** → Atlas/Mobil/Aktif gibi bir veya birden çok etiket → grubun menüden veya kart etiketinden seçilmesi; arama, durum ve favori ile bileşik filtre; tarama filtredeki depolarla sınırlı.
- API yazma, ek API isteği, token, dış bağımlılık veya ücretli hizmet eklenmedi. Etiketler hesap + repo ID bazında yerel tarayıcı verisidir; yeniden adlandırma korunur, yeniden oluşturulan depo eski etiketi almaz. Çok sekmeli güncelleme ve çakışma uyarısı mevcut; Web Locks olmayan ortamda atomik yazma garantisi yoktur. Tarayıcı verileri silinirse etiketler kaybolur.
- Tasarım standardı: mevcut mavi vurgu, iki tema, 44px etkileşim, belirgin odak, 320/390 mobil tek sütun ve 1366 masaüstü çift sütun. API hata/kota açıklamaları, PWA ve mevcut filtreler korunur.
- Yerel doğrulama: 64/64 Node birim testi; Chromium Playwright 1.56.1 ile smoke, audit (500 depo, kota, iki sürüm PWA), regression (01–10) ve groups (filtre, hesap/ID, çevrimdışı, çok sekme, klavye/odak, altı ekran/tema) başarılı. Önce/sonra görselleri sentetik veri, gerçek kullanıcı bağımsız kabulü değil. Özel hesap ve fiziksel telefon testi yapılmadı.
- Ana dal birleştirme ve Pages yayını için kullanıcı onayı gerekir.
