# GitHub Kontrol Merkezi — üçüncü bağımsız teknik denetim

Depo: https://github.com/cisey/github-kontrol-merkezi
Canlı: https://cisey.github.io/github-kontrol-merkezi/
Sürüm: v0.8.6
Uygulama kaynak commit'i: `a128723c40b2d2020bc40472162a731d718aa82e`
Kaynak CI: https://github.com/cisey/github-kontrol-merkezi/actions/runs/49805674694
Önceki başarılı CI: https://github.com/cisey/github-kontrol-merkezi/actions/runs/49805116739 (v0.8.5, 48 birim + iki Chromium)
İlk iki bağımsız denetim: v0.8.0 ve v0.8.4; raporlar kullanıcıda ve Dot'un önceki çalışma bağlamında. AUDIT_TRACKER.md, STATUS.md, DEVIR.md geliştirici kayıtlarıdır, bağımsız kanıt değil.

## Kabul görevi
Önceki GKM-01–15 bulgularının tamamını tek tek yeniden değerlendir; özellikle GKM-14/15, GKM-03/04/06/07/10/11/13 kalan risklerini incele. GKM-12 lisansını kullanıcı adına seçme. Yeni bulgu varsa GKM-16'dan itibaren numaralandır. Her bulgu için kapandı/kısmi/açık/test edilemedi, dosya/satır, tekrar adımı, etki, kanıt ve öneri. CI sonucunu tek başına kabul etme.

- GKM-14: sayısal SHA ve diğer yanlış tipte run alanları HTTP 200, sonraki iyi yanıt, API cache dışı, localStorage bozuk kayıt, başka deponun devam etmesi, reload/offline, son iyi sonuç ve favori korunması, kontrollerin finally ile geri açılması.
- GKM-15: aynı depo bekleyen GET, durdur ve yeniden başlat, açık bekleme/sonuç bildirimi, tek GET ve özgün başlangıç zamanı; farklı depo/hesap ve offline yarışları.
- GKM-06: farklı dal başarısı main hatasını örtüyor mu? Rozet dal adı, eski hareket, bilinmeyen veya farklı commit SHA uyarısı ve sayaç kapsamını denetle.
- GKM-07: Pages, jobs/steps, issues, release, dosya iç alan türleri bozuk 200, cache ve sonraki geçerli yanıt. Normal GitHub sözleşmesindeki opsiyonel alanları yanlış reddetme.
- GKM-13: 500 kayıt hem Depolar hem Rust; 50 başlangıç, devam, tüm liste araması, Rust tarama iptal/yeniden başlatma/offline, render/paint ve gerçek cihaz sınırları. Sayfa gösterimi tarama kapsamını yanlış daraltmamalı.
- Önceki veri kaybı, kota rezervi/Web Locks, sabit karşılaştırma, owner, klavye, iki sürüm PWA testlerini tekrar çalıştır. Fiziksel Android ve ekran okuyucu yoksa açık belirt; lisans tercihi ve farklı IP/cihaz kotasını sınır olarak koru.
- 49 birim testi, app/sw syntax, iki mevcut Chromium testini bağımsız çalıştır. En az üç yeni mutasyon/negatif senaryo, özellikle GKM-14/15 ve Rust paneli. Assertion koşullarını gevşetme. Başarı, hata, test edilemeyen noktaları ayrı yaz.
- Canlı kaynak baytları, Pages deployment ve kaynak SHA eşitliği; main'de belge güncellemesi varsa farkı açıklama.

Kaynak kodunu değiştirme, commit/push/deploy yapma. Mutasyonlar geçici kopyalarda. Ücretli servis, token, toplu gerçek API isteği yok.
Teslim: GITHUB_KONTROL_MERKEZI_UCUNCU_BAGIMSIZ_DENETIM.md. Kişisel günlük kullanım için kabul/şartlı kabul/ret ve kalan gerçek riskler.

Güncel CI kanıtı: 49805674694 tamamlandı, 49/49 ve iki Chromium başarılı. Bu geliştirici CI kanıtıdır, bağımsız test yerine geçmez.
