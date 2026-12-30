# GitHub Kontrol Merkezi

Türkçe, mobil öncelikli, ücretsiz ve salt okunur kişisel GitHub takip paneli. Sürüm adayı: **v1.1.0-pilot** (ana dal yayını değildir). Uygulama yalnız herkese açık depoları okur; varsayılan hesap cisey. Sunucu, ücretli servis ve kullanıcı token'ı gerektirmez.

🌐 **Canlı site:** [https://cisey.github.io/github-kontrol-merkezi/](https://cisey.github.io/github-kontrol-merkezi/)

[Sürümler](https://github.com/cisey/github-kontrol-merkezi/releases) · [Kullanım kılavuzu](KULLANIM.md) · [Değişiklik geçmişi](CHANGELOG.md)

## Ne işe yarar?

Bu, GitHub depoların için tek ekranda bir durum tablosu. Örneğin Türkiye Atlası ve Yemek’i favoriye ekle. **Favoriler → Akıllı tara** ile bu iki deponun son otomatik işi (GitHub Actions) başarılı mı, hata mı vermiş, devam mı ediyor görebilirsin. Bir sorun varsa karttaki **Son çalışma** bağlantısından GitHub kaydını aç. **Detay / devir** ile istersen dalı, commit’i ve devir belgelerini inceleyebilirsin.

**Tarama kodu denetlemez ve hiçbir şeyi değiştirmez.** Yeşil rozet yalnızca son Actions çalışması içindir; sitenin canlı olduğunu, ana dalın sağlam olduğunu veya tüm testlerin geçtiğini tek başına göstermez.

### Kalan istek ne demek?

Panel bu bilgileri doğrudan GitHub’ın REST API’sinden alır. GitHub, kötüye kullanımı önlemek için hesapsız sorguları IP adresi başına normalde **saatte 60 istekle** sınırlar. Son Actions durumunu yenilemek, sorgulanan her depo için genelde bir istek kullanır. **Akıllı tara** yakın zamanda bakılan ve değişmemiş depoları atlar. **Depoları yenile** bu kontrolü atlayıp filtredeki depoları tekrar sorgular; toplu tarama ayrıntılar için son 5 isteği ayırır. Bu bir ücret, ChatGPT kotası veya saat başına 60 tarama demek değildir. [GitHub kota belgesi](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## Özellikler

- Depo arama, durum filtreleri, favoriler ve seçili hesap hatırlama.
- Kişisel repo grupları: kartta Etiketle ile birden fazla etiket ekle, Tüm gruplar menüsünden filtrele; etiketleri düzenle veya boş bırakarak kaldır. Gruplar yalnız bu tarayıcıda, hesap ve gerçek repo ID bazında saklanır; GitHub üzerinde topic/etiket değişikliği veya ek API isteği yapmaz. Seçili grup, arama, Actions durumu ve favorilerle birlikte çalışır.
- Akıllı Actions taraması, son geçerli kayıt ve hata uyarısı, dal/commit SHA kapsamı.
- Dal, commit, Actions iş/adımları, açık Issue/PR, Release ve Pages detayları.
- Sabit SHA karşılaştırması, devir ve denetim belgeleri, kopyalanabilir Markdown özet.
- Hareketler ve Rust migration dal keşfi; büyük listelerde ilk 50 kart ve devam.
- Açık/koyu tema, PWA ve tarihli çevrimdışı snapshot.

## Başlatma

`python -m http.server 8000` ardından http://localhost:8000 . GitHub Pages: Settings → Pages → Deploy from a branch → main / root. Uygulamayı dosya:// üzerinden açmak yerine HTTP(S) kullan.

## Sınırlar

Aynı origin ve Web Locks destekli sekmeler ortak kota bilgisini paylaşır, başka cihaz/IP veya kilitsiz tarayıcı için atomik garanti yoktur. Actions son çalışma rozeti main veya bütün workflow'ların sağlığı değildir; kritik karar için GitHub dalı, SHA ve gerçek yayın kontrol edilir. Depo snapshot kayıtlarının okuma sınırı 7 gün, Actions kayıtlarının 24 saattir. Panel açıldığında ve açık/görünürken süresi dolan kendi kayıtlarını seçici temizler (kapalıyken temizlik çalışmaz). Eski kimliksiz Actions ve görünürlüğü kanıtlanmamış önceki snapshot tekrar doğrulanana kadar kullanılmaz; çevrimiçi Yükle ve Akıllı tara gerekir. Favoriler korunur; kısmi liste son doğrulanmış snapshot’ı ezmez. Ayrıntı ve Rust sorguları güncel ağ verisini ister ve gözlem zamanını gösterir; eski açık devir raporu güncel kabul edilmez. PWA kurulumu destekleyen tarayıcıya bağlıdır; fiziksel Android ve ekran okuyucu kabulü yapılmadı. Özel depo, OAuth, workflow tetikleme ve depo yazma kapsam dışı.

## Geliştirme ve bakım

[Durum](STATUS.md) · [Devir](DEVIR.md) · [Ajan talimatları](AGENTS.md) · [Üçüncü taraflar](THIRD_PARTY.md)

Bakım önceliği yeni özellik değil, gerçek kullanımda görülen hatalar. Fiziksel Android’de kurulum, güncelleme ve çevrimdışı kullanım ile ekran okuyucu kontrolü açık. [Bilinen sınırlamalar](AUDIT_TRACKER.md).

Test: `node --test core.test.mjs`, `node --check app.mjs`, `node --check sw.js`. Chromium: `npm install --no-save --package-lock=false playwright@1.56.1`, `npx playwright install chromium`, `node tests/browser-smoke.mjs`, `node tests/browser-audit.mjs`, `node tests/browser-regression.mjs`, `node tests/browser-groups.mjs`. CI kontrollü API yanıtlarıyla çalışır; fiziksel cihaz veya canlı uçtan uca test değildir.

## Denetim ve lisans

[Bulgu takibi](AUDIT_TRACKER.md) · [İlk denetim](AUDIT_REQUEST.md) · [İkinci](SECOND_AUDIT_REQUEST.md) · [Üçüncü](THIRD_AUDIT_REQUEST.md). v0.8.6 üçüncü bağımsız denetimde kişisel salt okunur günlük kullanım için kabul edildi; v0.8.7 son dar düzeltmelerin CI'ı başarılı. v1.0.0 aynı işlevleri sürüm ve belge düzeniyle sunar. Bağımsız kabulün kapsamı v0.8.6'dır, sonraki sürümler için aynı raporun yeniden yürütüldüğü iddia edilmez.

Uygulamanın özgün kodu [MIT lisansı](LICENSE) ile yayımlanır. Üçüncü taraf içerikler, API verileri ve marka unsurları bu lisansa dahil değildir. Kaynak ve lisans notları için [THIRD_PARTY.md](THIRD_PARTY.md).
