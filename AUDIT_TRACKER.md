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
