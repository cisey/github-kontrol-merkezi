# Durum — 16 Aralık 2026

v0.1 başlangıç: depo keşfi, arama, son Actions çalışması, proje detayları ve devir özeti, tema. GitHub'a aktarılan sürümün CI, gerçek API ve mobil tarayıcı kabulü henüz doğrulanmadı. Yerelde ayrı geliştirme paketinde 8 birim testi geçti; bu sonuç uzaktaki dosyalar için CI kanıtı değildir.

## v0.1.1
Android Chrome ekran görüntüsünde `Illegal invocation` hatası görüldü. Varsayılan fetch global nesneye bağlandı, HTML ve modül URL'leri sürümlendi. Önceki 8 test çağrı bağlamını sınamıyordu; dokuzuncu test eklendi. Yerel dokuz test geçti. Yerel Chromium navigasyonu ortam tarafından engellendi; CI'a gerçek Chromium ile mobil boyutta sayfa açma, taklit API ile depo yükleme ve Actions taraması eklendi. CI ve canlı Pages kabulü henüz doğrulanmadı.

## Canlı doğrulama
16 Aralık 2026 13:54: Kullanıcı Android Chrome ekran görüntüsünde 13 depo, kalan 58 API isteği ile gerçek depo yüklemesini doğruladı. CI 49779720128: 9/9 birim testi ve sözdizimi kontrolü geçti; Chromium kurulumu ubuntu-latest (26.04) ile Playwright 1.56.1 uyumsuzluğu nedeniyle başarısız, tarayıcı testi çalışmadı. CI için ubuntu-24.04 sabitlenecek. Actions taraması ve detay ekranının canlı kabulü henüz yok.
