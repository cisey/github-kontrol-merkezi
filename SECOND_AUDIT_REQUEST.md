# GitHub Kontrol Merkezi v0.8.4 — ikinci bağımsız teknik denetim

- Depo: https://github.com/cisey/github-kontrol-merkezi
- Canlı: https://cisey.github.io/github-kontrol-merkezi/
- Dal: main
- Denetlenecek uygulama kaynak commit'i: `1c593fde739f198bc8408854d6a07ae0bb3903e2`
- İlk denetim commit'i: `8c792563292df6241f6df1e54f0961de4f752eb0`
- Son başarılı kaynak CI: https://github.com/cisey/github-kontrol-merkezi/actions/runs/49793874783
- İlk rapor: GITHUB_KONTROL_MERKEZI_BAGIMSIZ_DENETIM.md (Dot'un kendi ilk raporu; kullanıcıda mevcut).
- Takip/kanıt: [AUDIT_TRACKER.md](AUDIT_TRACKER.md), [STATUS.md](STATUS.md), [DEVIR.md](DEVIR.md), [THIRD_PARTY.md](THIRD_PARTY.md). Bunlar geliştirici beyanlarıdır, bağımsız kanıt değildir. Belgeler sonradan güncellenebilir; uygulama kodunu belirtilen kaynak SHA'dan incele.

## Görev
Önceki 13 bulgunun tamamını GKM-01–13 kimlikleriyle tek tek yeniden değerlendir. Her biri için kapandı/kısmen/açık/test edilemedi, önem, dosya/satır, tekrar adımları, ölçülen kanıt, etki ve çözüm belirt. Yeni bulguları GKM-14'ten itibaren numaralandır. İlk denetim raporundaki testleri ve başarısız senaryoları yeniden üret. Başarılı CI'ı tek başına kabul etme. Uygulama kaynak kodunu ve testleri değiştirme; mutasyonlar yalnız geçici kopyada. Ücretli servis, token, toplu gerçek API isteği, commit, push, deploy yok.

## Yeniden doğrulama
1. GKM-01: iki sekme farklı favori ekle/çıkar, aynı depo, eski anahtar migrasyonu, storage olayları ve reload.
2. GKM-02: iyi Actions sonucu + 503 + başka depo başarısı + offline/reload; aynı depo için gecikmiş farklı denemeler, Web Locks bulunmayan ortam, 24 saat süresi.
3. GKM-03: stop/offline/online/hesap değişimi ve geç yanıt, yeni filtreyle başlatılan tarama, doğru tamamlanma bildirimi.
4. GKM-04: aynı origin iki sekme ve ortak API kuyruğu, 0/1/6/10 bakiye, 5 rezerv, reset ve secondary rate limit. Başka IP/cihaz ve kilitsiz ortam sınırlamalarını belirt. Cache hit'in ağ kotası harcamadığını doğrula.
5. GKM-05: arama/favori/sayfalama ile kapsam düğmesi, filtre eşleşmesi 50'den fazla iken taramanın doğru depoları kapsaması.
6. GKM-06: son çalışmanın dalı, SHA uyumu, stale sonuç, main'in son başarısız çalışmasını başka dal başarısıyla karıştırmama.
7. GKM-07: geçerli JSON fakat bozuk şema HTTP 200; sonraki sağlam 200, null job step, yanlış branch, eksik alanlar, invalid URL.
8. GKM-08: compare için sabit iki SHA, ara push, rapor ve belge kaynağı tutarlılığı.
9. GKM-09: son geçerli owner, filtre sıfırlama, 7 günlük snapshot, hesap izolasyonu, offline reload.
10. GKM-10: Space/Enter/Tab/Shift+Tab/Escape, dialog adı, kapanınca odak, 320/390/768/1440 px ve iki tema, mümkünse ekran okuyucu.
11. GKM-11: v0.8.3→v0.8.4 gerçek önceki worker ile geçişi ve v0.8.4→sentetik sonraki sürüm geçişini ayrı test et. Bekleyen worker, iki açık sekme, offline reload, aktivasyon, eski cache temizliği, diğer Pages uygulamalarının cache/scope güvenliği. Fiziksel Android test edilmediyse açık yaz.
12. GKM-12: upstream lisans kanıtlarını doğrula; bu uygulamanın LICENSE seçilmediğini açık risk olarak koru, kullanıcı adına seçim yapma.
13. GKM-13: 200–500 sentetik repo, 50 kart sınırı ve daha fazla göster, arama/filtre bütün kayıtlar üzerinde, tarama sırasında render/paint/DOM maliyeti ve ölçüm koşulları. CI'ın senkron filtre süresini gerçek telefon performansı sayma.

## Test ve kanıt
- `node --test core.test.mjs` (44 test), `node --check app.mjs`, `node --check sw.js`.
- `node tests/browser-smoke.mjs` ve `node tests/browser-audit.mjs` (Playwright Chromium).
- En az üç yeni negatif/mutasyon testi (özellikle veri kaybı, kota, PWA/şema doğrulaması). Mevcut testlerin koşullarını gevşetme.
- Canlı dosyalar ile sabit commit karşılaştırması, Pages deployment doğrulaması; güncel main farklıysa SHA farkını belirt.
- Test edilemeyen şeylere başarılı deme. Fixture, gerçek tarayıcı, gerçek ağ ve fiziksel cihaz sonuçlarını ayrı tut.
- Tam dosya/satır, komut, çıktı, hata ve test sınırlarıyla raporla.

Teslim: GITHUB_KONTROL_MERKEZI_IKINCI_BAGIMSIZ_DENETIM.md. Günlük kullanım için kabul/şartlı kabul/ret kararını açık gerekçelendir.
