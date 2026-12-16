# Durum — 16 Aralık 2026

v0.1 başlangıç: depo keşfi, arama, son Actions çalışması, proje detayları ve devir özeti, tema. GitHub'a aktarılan sürümün CI, gerçek API ve mobil tarayıcı kabulü henüz doğrulanmadı. Yerelde ayrı geliştirme paketinde 8 birim testi geçti; bu sonuç uzaktaki dosyalar için CI kanıtı değildir.

## v0.1.1
Android Chrome ekran görüntüsünde `Illegal invocation` hatası görüldü. Varsayılan fetch global nesneye bağlandı, HTML ve modül URL'leri sürümlendi. Önceki 8 test çağrı bağlamını sınamıyordu; dokuzuncu test eklendi. Yerel dokuz test geçti. Yerel Chromium navigasyonu ortam tarafından engellendi; CI'a gerçek Chromium ile mobil boyutta sayfa açma, taklit API ile depo yükleme ve Actions taraması eklendi. CI ve canlı Pages kabulü henüz doğrulanmadı.
