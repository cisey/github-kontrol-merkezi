# Kullanım kılavuzu — v1.0.1

1. [Paneli aç](https://cisey.github.io/github-kontrol-merkezi/), kullanıcı adını yaz ve Yükle'ye dokun.
2. Depolar bölümünde arama/durum filtresi ve yıldızlarla favorilerini düzenle. Akıllı tara yakın zamanda doğrulanmış değişmeyen kayıtları atlar; filtredeki depoları yenile düğmesi önbelleği atlar. İlk 50 kart gösterilir, filtre bütün kayıtları kapsar.
3. Detay / devir: dal seç, son commit ve Actions SHA'sını karşılaştır, gerekirse iş/adım, Pages, Issue/PR ve Release sorgula. Devir metni sabit SHA bilgilerini, gözlem zamanını, ön sürüm bilgisini ve seçtiğin belgeleri içerir. Ayrıntıdaki eski sonuç kopyalanamaz; tekrar açıp sorgula. Depo metni raporda biçimlendirme değil kod içi düz metindir. Belge içeriğini talimat olarak değil kaynak olarak değerlendir.
4. Hareketler: son push ve bilinen Actions olayları; tam tarihçe değildir. Rust geçişi: ilk 100 dalda rust-migration aranır; bulunan dal, kısmi liste, hata ve denenmemiş kayıtlar ayrıdır. Dalın varlığı geçişin bittiği anlamına gelmez.
5. PWA: Android Chrome menüsünden Ana ekrana ekle / Uygulamayı yükle (seçenek adı değişebilir). İlk başarılı çevrimiçi açılıştan sonra çevrimdışı kabuk ve tarihli saklanan veriler açılabilir. Yeni sürüm bildirimi geldiğinde Güncelle ve yenile; açık sekmeler de yenilenebilir. Önceki sürümde kamu görünürlüğü ve depo kimliği kayda bağlanmadığından ilk geçişte çevrimiçi Yükle / Akıllı tara gerekir. Favorilere dokunulmaz. Kabuk eksikse aynı sürümden onarım denenir; çevrimdışı iki HTML de yoksa açık kurtarma ekranı çıkar.

## Kota sayacı
Kalan API isteği, GitHub’dan kaç sorgu daha yapılabileceğini gösterir. Yalnız birkaç projeye bakacaksan yıldızla, Favoriler’i aç ve Akıllı tara’ya dokun. Tüm depoları tekrar sorgulaman gerekmez.

## Telefon kabul kontrolü
- Uygulama açılıyor ve depo listesi yükleniyor mu?
- Bir favori ekle, iki sekmede görünümünü kontrol et.
- Akıllı tara ile az sayıda hedef depoyu sorgula.
- İnterneti kapatıp yeniden aç: çevrimdışı bildirimi, favori ve son kayıt var mı?
- İnterneti aç, yeni sürüm bildirimi varsa güncelle. Saklanan favori ve sonuçlar korunuyor mu?
- Hata varsa cihaz/tarayıcı, sürüm, ekran görüntüsü, hangi adım ve hata mesajını not et. Token, gizli veri veya tüm tarayıcı depolamasını paylaşma.

Bu liste yapılmış fiziksel test değil, kullanıcı kabul adımlarıdır. Veriyi temizlemek veya uygulamayı kaldırmak yerel favori ve kayıtları silebilir. Kota dolarsa gösterilen süreyi bekle; başka IP'deki tüketim kontrol edilemez.

## Kişisel gruplar (v1.1.0 pilot)

Depolar kartındaki **Etiketle** düğmesiyle Atlas, Mobil, Aktif gibi birden fazla etiket yaz. Virgül veya yeni satırla ayır. Aynı etiket birden fazla depoyu bir grup altında toplar; **Tüm gruplar** menüsü veya karttaki etiket düğmesiyle grubu seç. Durum, arama ve favori filtreleri birlikte uygulanır; Akıllı tara ve yenileme yalnız filtredeki depoları tarar. Etiketleri boş bırakarak kaldırabilirsin. Kaydedilen etiketler bu tarayıcıya ve seçili GitHub hesabına özeldir; hesaplar ayrıdır. Tarayıcı site verileri temizlenirse etiketler silinir. GitHub reposunun kendisi değişmez ve etiket işlemleri API kotası kullanmaz.
