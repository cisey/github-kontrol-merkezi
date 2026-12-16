# GitHub Kontrol Merkezi — bağımsız teknik denetim

Depo: https://github.com/cisey/github-kontrol-merkezi
Dal: main. İnceleme başında tam commit SHA sabitle. Önceki CI: 49785383763 (v0.7.0). Güncel CI sonucunu kendin doğrula.

## Görev
Salt okunur denetim yap; kod değiştirme, push/deploy yapma. Bulguları önem derecesi, dosya/satır, tekrarlanabilir kanıt, gerçek etki ve öneriyle yaz. Başarılı CI'ı tek başına kabul sayma.

- API yolları, redirect, kota/secondary rate limit, retry-after, bozuk JSON, 403/404/429, ağ kesintisi, eşzamanlı istek, cache sınırı ve süre.
- Depo keşfi ve sayfalama; yinelenen kayıtlar, yanlış/eksik yanıtlar, kullanıcı değişimi, taramayı durdurma ve tekrar başlatma.
- Actions durumu, iş/deneme/step kapsamı, branch ve commit uyumu, eksik verinin başarı sayılmaması.
- Dal karşılaştırması, commit SHA'ya sabitlenen dokümanlar, kısmi ağaç, devir raporunda kaynak kapsamı.
- Favori ve snapshot hesap izolasyonu, eski veri uyarısı, saklama hatası, birden fazla sekme.
- Pages ve Releases link güvenliği, XSS ve Markdown/devir metninde güvenilmeyen içerik.
- PWA alt yol, offline açılış, eski-yeni sürüm geçişi, cache temizliği ve başka Pages projelerine müdahale olmaması.
- 320/390/768/1440 px, koyu/açık tema, klavye erişilebilirliği, odak, taşma.
- Gerçek API ile sınırlı sayıda GET; token kullanma veya kota tüketen toplu deneme yapma.
- Birim testlerini ve Chromium senaryolarını bağımsız çalıştır. En az 3 yeni negatif/mutasyon senaryosu ile testlerin gerçekten hatayı yakaladığını doğrula. Testleri gevşetme.

## Teslim
Bulgular tablosu, çalıştırılan komutlar ve gerçek sonuçlar, test edilemeyen noktalar, açık riskler, kabul/ret gerekçesi. Sonucu Markdown olarak ver. Kaynak kodu ve dış lisanslar için kullanım kanıtı yoksa kopyalama yapıldığını varsayma.
