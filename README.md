# GitHub Kontrol Merkezi

Türkçe, mobil öncelikli, salt okunur GitHub paneli. Varsayılan kullanıcı cisey. Herkese açık depolar GitHub REST API üzerinden okunur. Ücretli sunucu ve token yoktur.

## Çalıştırma

Python: `python -m http.server 8000`; http://localhost:8000. GitHub Pages: Settings → Pages → Deploy from a branch → main / root.

## Geliştirme

[Durum](STATUS.md) · [Yol haritası](ROADMAP.md) · [Devir](DEVIR.md) · [Ajan talimatları](AGENTS.md) · [Üçüncü taraflar](THIRD_PARTY.md)

Actions son çalışma durumu bütün iş akışlarının sağlığı değildir. Kimlik doğrulamasız API kotası genellikle saatte 60 istektir. İlk sürüm yalnızca herkese açık depoları okur.

## PWA
Destekleyen tarayıcılarda ana ekrana eklenebilir. İlk başarılı çevrimiçi yükleme sonrası statik kabuk çevrimdışı açılabilir; GitHub API verileri için internet gerekir. Özel depo veya token desteği yoktur.

## Bağımsız denetim
İlk denetimin 13 bulgusu [AUDIT_TRACKER.md](AUDIT_TRACKER.md) içinde izlenir. İkinci denetim görevi [SECOND_AUDIT_REQUEST.md](SECOND_AUDIT_REQUEST.md). Başarılı CI, bağımsız kabul veya fiziksel cihaz testi yerine geçmez.

[Üçüncü bağımsız denetim talimatları](THIRD_AUDIT_REQUEST.md).
