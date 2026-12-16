# Proje devri
Bağımlılıksız HTML/CSS/JavaScript, REST API yalnız GET. Varsayılan kullanıcı cisey. Bilinmeyen durum başarı değildir. İlk sürümün API ve tarayıcı kabulü henüz yapılmadı. README, STATUS ve bu belge her aşamada güncellenecek.

## v0.1.1
Tarayıcıda fetch metot olarak yanlış this ile çağrılıyordu. Varsayılan fetch globalThis'e bağlandı. Yeni bağlam regresyon testi ve Chromium smoke testi eklendi. Canlı telefon kabulü bekleniyor.

## v0.1.2
Gerçek Android Chrome ile depo keşfi ve Actions taraması doğrulandı. CI 49780028901 geçti. Kompakt arayüzde sayaçlar tüm depoları kapsar, tıklama filtreler; elle Actions taraması taze veri ister. Yeni sürümün CI sonucunu kontrol et. Sonraki iş dal bazlı detay, devir belgelerinin içeriği ve kota optimizasyonu.

## v0.2.0
Detay ekranında ilk 100 dal, varsayılan dal otomatik seçilir; commit/Actions/belge sorguları seçilen dala göre yapılır. Sürümler depo geneli. Dal ucu son commit sorgusundan, Actions SHA ayrı. Eski async yanıtlar seçim değişince gösterilmez. CI ve canlı detay doğrulaması bekliyor. Belge içeriği henüz okunmuyor.
