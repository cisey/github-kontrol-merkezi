# Proje devri
Bağımlılıksız HTML/CSS/JavaScript, REST API yalnız GET. Varsayılan kullanıcı cisey. Bilinmeyen durum başarı değildir. İlk sürümün API ve tarayıcı kabulü henüz yapılmadı. README, STATUS ve bu belge her aşamada güncellenecek.

## v0.1.1
Tarayıcıda fetch metot olarak yanlış this ile çağrılıyordu. Varsayılan fetch globalThis'e bağlandı. Yeni bağlam regresyon testi ve Chromium smoke testi eklendi. Canlı telefon kabulü bekleniyor.
