# GitHub Kontrol Merkezi

**Dil / Language:** [Türkçe](#tr) | [English](#en)

---

<a id="tr"></a>

## Türkçe

Türkçe, mobil öncelikli, ücretsiz ve salt okunur kişisel GitHub takip paneli. Sürüm adayı: **v1.1.0-pilot** (ana dal yayını değildir). Uygulama yalnız herkese açık depoları okur; varsayılan hesap cisey. Sunucu, ücretli servis ve kullanıcı token'ı gerektirmez.

🌐 **Canlı site:** [https://cisey.github.io/github-kontrol-merkezi/](https://cisey.github.io/github-kontrol-merkezi/)

[Sürümler](https://github.com/cisey/github-kontrol-merkezi/releases) · [Kullanım kılavuzu](KULLANIM.md) · [Değişiklik geçmişi](CHANGELOG.md)

### Ne işe yarar?

Bu, GitHub depoların için tek ekranda bir durum tablosu. Örneğin Türkiye Atlası ve Yemek’i favoriye ekle. **Favoriler → Akıllı tara** ile bu iki deponun son otomatik işi (GitHub Actions) başarılı mı, hata mı vermiş, devam mı ediyor görebilirsin. Bir sorun varsa karttaki **Son çalışma** bağlantısından GitHub kaydını aç. **Detay / devir** ile istersen dalı, commit’i ve devir belgelerini inceleyebilirsin.

**Tarama kodu denetlemez ve hiçbir şeyi değiştirmez.** Yeşil rozet yalnızca son Actions çalışması içindir; sitenin canlı olduğunu, ana dalın sağlam olduğunu veya tüm testlerin geçtiğini tek başına göstermez.

#### Kalan istek ne demek?

Panel bu bilgileri doğrudan GitHub’ın REST API’sinden alır. GitHub, kötüye kullanımı önlemek için hesapsız sorguları IP adresi başına normalde **saatte 60 istekle** sınırlar. Son Actions durumunu yenilemek, sorgulanan her depo için genelde bir istek kullanır. **Akıllı tara** yakın zamanda bakılan ve değişmemiş depoları atlar. **Depoları yenile** bu kontrolü atlayıp filtredeki depoları tekrar sorgular; toplu tarama ayrıntılar için son 5 isteği ayırır. Bu bir ücret, ChatGPT kotası veya saat başına 60 tarama demek değildir. [GitHub kota belgesi](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

### Özellikler

- Depo arama, durum filtreleri, favoriler ve seçili hesap hatırlama.
- Kişisel repo grupları: kartta Etiketle ile birden fazla etiket ekle, Tüm gruplar menüsünden filtrele; etiketleri düzenle veya boş bırakarak kaldır. Gruplar yalnız bu tarayıcıda, hesap ve gerçek repo ID bazında saklanır; GitHub üzerinde topic/etiket değişikliği veya ek API isteği yapmaz. Seçili grup, arama, Actions durumu ve favorilerle birlikte çalışır.
- Akıllı Actions taraması, son geçerli kayıt ve hata uyarısı, dal/commit SHA kapsamı.
- Dal, commit, Actions iş/adımları, açık Issue/PR, Release ve Pages detayları.
- Sabit SHA karşılaştırması, devir ve denetim belgeleri, kopyalanabilir Markdown özet.
- Hareketler ve Rust migration dal keşfi; büyük listelerde ilk 50 kart ve devam.
- Açık/koyu tema, PWA ve tarihli çevrimdışı snapshot.

### Başlatma

`python -m http.server 8000` ardından http://localhost:8000 . GitHub Pages: Settings → Pages → Deploy from a branch → main / root. Uygulamayı dosya:// üzerinden açmak yerine HTTP(S) kullan.

### Sınırlar

Aynı origin ve Web Locks destekli sekmeler ortak kota bilgisini paylaşır, başka cihaz/IP veya kilitsiz tarayıcı için atomik garanti yoktur. Actions son çalışma rozeti main veya bütün workflow'ların sağlığı değildir; kritik karar için GitHub dalı, SHA ve gerçek yayın kontrol edilir. Depo snapshot kayıtlarının okuma sınırı 7 gün, Actions kayıtlarının 24 saattir. Panel açıldığında ve açık/görünürken süresi dolan kendi kayıtlarını seçici temizler (kapalıyken temizlik çalışmaz). Eski kimliksiz Actions ve görünürlüğü kanıtlanmamış önceki snapshot tekrar doğrulanana kadar kullanılmaz; çevrimiçi Yükle ve Akıllı tara gerekir. Favoriler korunur; kısmi liste son doğrulanmış snapshot’ı ezmez. Ayrıntı ve Rust sorguları güncel ağ verisini ister ve gözlem zamanını gösterir; eski açık devir raporu güncel kabul edilmez. PWA kurulumu destekleyen tarayıcıya bağlıdır; fiziksel Android ve ekran okuyucu kabulü yapılmadı. Özel depo, OAuth, workflow tetikleme ve depo yazma kapsam dışı.

### Geliştirme ve bakım

[Durum](STATUS.md) · [Devir](DEVIR.md) · [Ajan talimatları](AGENTS.md) · [Üçüncü taraflar](THIRD_PARTY.md)

Bakım önceliği yeni özellik değil, gerçek kullanımda görülen hatalar. Fiziksel Android’de kurulum, güncelleme ve çevrimdışı kullanım ile ekran okuyucu kontrolü açık. [Bilinen sınırlamalar](AUDIT_TRACKER.md).

Test: `node --test core.test.mjs`, `node --check app.mjs`, `node --check sw.js`. Chromium: `npm install --no-save --package-lock=false playwright@1.56.1`, `npx playwright install chromium`, `node tests/browser-smoke.mjs`, `node tests/browser-audit.mjs`, `node tests/browser-regression.mjs`, `node tests/browser-groups.mjs`. CI kontrollü API yanıtlarıyla çalışır; fiziksel cihaz veya canlı uçtan uca test değildir.

### Denetim ve lisans

[Bulgu takibi](AUDIT_TRACKER.md) · [İlk denetim](AUDIT_REQUEST.md) · [İkinci](SECOND_AUDIT_REQUEST.md) · [Üçüncü](THIRD_AUDIT_REQUEST.md). v0.8.6 üçüncü bağımsız denetimde kişisel salt okunur günlük kullanım için kabul edildi; v0.8.7 son dar düzeltmelerin CI'ı başarılı. v1.0.0 aynı işlevleri sürüm ve belge düzeniyle sunar. Bağımsız kabulün kapsamı v0.8.6'dır, sonraki sürümler için aynı raporun yeniden yürütüldüğü iddia edilmez.

Uygulamanın özgün kodu [MIT lisansı](LICENSE) ile yayımlanır. Üçüncü taraf içerikler, API verileri ve marka unsurları bu lisansa dahil değildir. Kaynak ve lisans notları için [THIRD_PARTY.md](THIRD_PARTY.md).

---

<a id="en"></a>

## English

A Turkish, mobile-first, free and read-only personal GitHub dashboard. Release candidate: **v1.1.0-pilot** (not a main-branch release). The app reads public repositories only; the default account is cisey. It requires no server, paid service or user token.

🌐 **Live site:** [https://cisey.github.io/github-kontrol-merkezi/](https://cisey.github.io/github-kontrol-merkezi/)

[Releases](https://github.com/cisey/github-kontrol-merkezi/releases) · [User guide](KULLANIM.md) · [Changelog](CHANGELOG.md)

### What does it do?

This is a single-screen status dashboard for your GitHub repositories. For example, add Türkiye Atlası and Yemek to Favorites. Use **Favoriler → Akıllı tara** (Favorites → Smart scan) to see whether the most recent automated run (GitHub Actions) for those repositories passed, failed or is in progress. If there is a problem, open the GitHub record via **Son çalışma** (Latest run) on the card. Use **Detay / devir** (Details / handoff) to examine the branch, commit and handoff documents if desired.

**Scanning does not audit code or change anything.** A green badge concerns only the last Actions run; on its own, it does not show that the website is live, the main branch is healthy or all tests have passed.

#### What does the remaining-request count mean?

The dashboard retrieves this information directly from the GitHub REST API. To prevent abuse, GitHub normally limits unauthenticated queries to **60 requests per hour per IP address**. Refreshing the last Actions status generally consumes one request per queried repository. **Akıllı tara** (Smart scan) skips recently checked, unchanged repositories. **Depoları yenile** (Refresh repositories) bypasses this check and queries the filtered repositories again; batch scanning reserves the last 5 requests for details. This is not a charge, ChatGPT quota or allowance of 60 scans per hour. [GitHub rate-limit documentation](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

### Features

- Repository search, status filters, favorites and remembering the selected account.
- Personal repository groups: add multiple labels with Etiketle (Tag) on the card, filter via Tüm gruplar (All groups); edit labels or leave them blank to remove them. Groups are stored only in this browser, per account and actual repository ID; no GitHub topic or label is modified and no additional API request is made. The selected group works together with search, Actions status and favorites.
- Smart Actions scanning, most recent valid record and error warning, branch/commit SHA scope.
- Branch, commit, Actions jobs/steps, open issues/PRs, release and Pages details.
- Fixed SHA comparison, handoff and audit documents, copyable Markdown summary.
- Activity and Rust migration branch discovery; first 50 cards with more available in large lists.
- Light/dark theme, PWA and dated offline snapshot.

### Getting started

Run `python -m http.server 8000` then open http://localhost:8000 . GitHub Pages: Settings → Pages → Deploy from a branch → main / root. Use HTTP(S) rather than opening the app via file://.

### Limitations

Tabs on the same origin with Web Locks support share rate-limit information; there is no atomic guarantee for another device/IP or browsers without locks. The most recent Actions badge does not indicate the health of main or every workflow; for critical decisions, check the GitHub branch, SHA and actual deployment. Repository snapshots have a 7-day read limit, Actions records a 24-hour limit. The dashboard selectively clears its own expired records on opening and while open/visible (cleanup does not run when closed). Old unidentified Actions records and prior snapshots without verified visibility are not used until revalidated; online Yükle (Load) and Akıllı tara (Smart scan) are required. Favorites are preserved; a partial list does not overwrite the last verified snapshot. Detail and Rust queries request current network data and show observation time; a previously opened handoff report is not considered current. PWA installation depends on browser support; physical Android and screen-reader acceptance have not been tested. Private repositories, OAuth, triggering workflows and repository writes are out of scope.

### Development and maintenance

[Status](STATUS.md) · [Handoff](DEVIR.md) · [Agent instructions](AGENTS.md) · [Third-party components](THIRD_PARTY.md)

Maintenance prioritizes issues observed in actual use rather than new features. Installation, updating and offline use on physical Android, and screen-reader checks remain open. [Known limitations](AUDIT_TRACKER.md).

Tests: `node --test core.test.mjs`, `node --check app.mjs`, `node --check sw.js`. Chromium: `npm install --no-save --package-lock=false playwright@1.56.1`, `npx playwright install chromium`, `node tests/browser-smoke.mjs`, `node tests/browser-audit.mjs`, `node tests/browser-regression.mjs`, `node tests/browser-groups.mjs`. CI uses controlled API responses; it is not physical-device or live end-to-end testing.

### Audit and license

[Finding tracker](AUDIT_TRACKER.md) · [First audit](AUDIT_REQUEST.md) · [Second](SECOND_AUDIT_REQUEST.md) · [Third](THIRD_AUDIT_REQUEST.md). v0.8.6 was accepted in the third independent audit for personal read-only daily use; CI passed for the final narrow v0.8.7 fixes. v1.0.0 presents the same functions with updated release and documentation organization. Independent acceptance covered v0.8.6; it is not claimed that the same audit report was rerun for later versions.

The app's original code is published under the [MIT license](LICENSE). Third-party content, API data and trademarks are not covered by this license. See [THIRD_PARTY.md](THIRD_PARTY.md) for source and license notes.
