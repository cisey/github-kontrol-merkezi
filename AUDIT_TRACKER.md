# Bağımsız denetim takip kaydı

Denetlenen commit: 8c792563292df6241f6df1e54f0961de4f752eb0. Dot: 13 bulgu, 2 yüksek, 9 orta, 2 düşük. Kaynak: kullanıcının sunduğu GITHUB_KONTROL_MERKEZI_BAGIMSIZ_DENETIM.md. Hiçbir bulgu yeniden doğrulanmadan kapatılmaz.

| ID | Öncelik | Durum / kabul ölçütü |
|---|---|---|
| GKM-01 | Yüksek | Düzeltme adayı: ayrı favori anahtarları + storage olayı; iki sekme ekle/kaldır/reload. |
| GKM-02 | Yüksek | Düzeltme adayı: son geçerli sonuç ve hata ayrımı, depo başına merge; 503 + başarı + offline/reload, yarış. Web Locks olmayan tarayıcıda aynı kayıt atomik değil. |
| GKM-03 | Orta | Düzeltme adayı: ayrı scan epoch, geç yanıt reddi; gecikmiş iki istek testi. |
| GKM-04 | Orta | Açık: ortak API bütçesi, 0/1/10, yenilenme, iş çakışması. |
| GKM-05 | Orta | Düzeltme adayı: görünen depo sayısı ve kapsam etiketi; filtreli test. |
| GKM-06 | Orta | Açık: son dal çalışması vs main sağlığı ve SHA güncelliği; hata halinde eski sonuç ayrı. |
| GKM-07 | Orta | Açık: cache öncesi endpoint doğrulama ve bozuk 200 sonrası iyileşme. |
| GKM-08 | Orta | Açık: compare sabit uç SHA ve rapor tutarlılığı. |
| GKM-09 | Orta | Düzeltme adayı: son geçerli owner, offline reload. |
| GKM-10 | Orta | Kısmi düzeltme: odağı geri yükleme, dialog adı; ekran okuyucu ve klavye kabulü açık. |
| GKM-11 | Orta | Açık: iki sürüm PWA, kullanıcı güncelleme seçimi, Android. |
| GKM-12 | Düşük | Açık: uygulama lisansı sahibinin kararı; upstream kaynak aktarılmadı. |
| GKM-13 | Düşük | Açık: 200–500 kart ölçümü ve bakım sınırı. |

İlk paket testleri henüz çalıştırılmadı; CI sonucunu ayrıca kaydet. Bu tablo bağımsız kabul raporu değildir.
