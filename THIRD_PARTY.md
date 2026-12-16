# Üçüncü taraf kaynaklar
Gitdeck, DashGit, RepoWrangler ve Actions Dashboard fikir kaynaklarıdır. İlk sürümde bunlardan kod, görsel veya bağımlılık kopyalanmadı. Gelecekte kullanım öncesinde lisans, telif ve NOTICE yükümlülükleri doğrulanacaktır.

## 16 Aralık 2026 — lisans ve mimari ön inceleme
Aşağıdaki LICENSE ve README dosyaları GitHub'dan doğrudan okundu. SHA değerleri dosya blob kimlikleridir, commit kimliği değildir. Kaynak kod dosyaları ve bağımlılık lisansları henüz tek tek incelenmedi; hiçbir kod aktarılmadı.

| Proje | Lisans | LICENSE blob | README blob | Uyum |
|---|---|---|---|---|
| [Gitdeck](https://github.com/debba/gitdeck) | MIT | `6d9840e5780e0e1cfc2490210e00791e459346ac` | `3716383a3f8e40a305330ba877826f169bf447e7` | Node sunucu gerektirir; günlük özet ve filtre fikirleri değerlendirilebilir. |
| [DashGit](https://github.com/javiertuya/dashgit) | MIT | `757858f0098196092161168d87a5c5558ed0978c` | `7efa3b925a8875e38bb0830afe121fb7eccf3755` | Tarayıcı/Pages mimarisi en yakın örnek; OAuth ve yazma işlemleri kapsam dışı. |
| [RepoWrangler](https://github.com/WranglerLabs/repo-wrangler) | Apache-2.0 | `d645695673349e3947e8e5ae42332d0ac3164cd7` | `334221d6021c7de0b7f654ffc03c5fc388d029af` | Salt okunur, dikkat gerektiren işleri öne çıkarma yaklaşımı uygun; sunucu/worker altyapısı alınmayacak. |
| [Pages Actions Dashboard](https://github.com/djredman99-org/pages-actions-dashboard) | MIT | `28a50fa22639e32febe14e4ffc7a732b0ba8c90a` | `c3526044083d29d5799ff478201957a7d66ea53d` | Azure Function/Storage/Key Vault altyapısı bizim sunucusuz kapsamımıza uymuyor. |

Karar: şimdilik mevcut bağımlılıksız uygulamayı koru. Belirli kaynak dosyası alınacaksa tam upstream commit, dosya yolu, telif/lisans ve gerekli NOTICE metni doğrulanıp kaydedilmeden kopyalama yapılmaz. MIT telif/lisans bildirimlerini; Apache-2.0 lisans, değişiklik ve varsa NOTICE yükümlülüklerini koru. Bu ön inceleme tüm depoların her dosyasının aynı lisansla kullanılabileceğini garanti etmez.
