# coast_loading

![Coast Loading](.github/cover.jpg)

FiveM için yükleme ekranı. Haberler, kurallar, ekip, tuşlar, galeri ve müzik çalar tek ekranda. Framework gerektirmez.

[English](README.md)

## Kurulum

1. [Releases](https://github.com/coastscripts/coast_loading/releases/latest) sayfasından `coast_loading.zip` dosyasını indir, `coast_loading` klasörünü `resources` içine at.
2. `server.cfg` içine `ensure coast_loading` yaz.
3. Eski yükleme ekranını kapat. Aynı anda yalnızca biri çalışır.
4. `config.js` dosyasını kendi sunucuna göre doldur ve sunucuyu yeniden başlat.

## Ayarlar

| Ayar | Ne yapar |
|---|---|
| `ServerName`, `Logo`, `About` | Sunucu adı, logosu ve ipuçlarıyla birlikte görünen kısa cümle. Logo boşsa yıldız görünür |
| `Language` | `en`, `tr`, `de`, `es`, `fr`, `pt`, `it`, `pl`, `nl`, `ro`, `cs`, `sv`. Arayüzü çevirir. Haber, kural gibi içerikler `config.js` içinde nasıl yazdıysan öyle görünür |
| `Accent` | Vurgu rengi |
| `Backgrounds` | Resim, `.webm` video veya YouTube linki. Birden fazlaysa sırayla değişir |
| `BackgroundTime` | Arka planın kaç saniyede bir değişeceği |
| `Effect` | `none`, `snow`, `rain` |
| `PressToEnter` | Yükleme bitince oyuncunun tuşa basmasını bekler |
| `AutoEnter` | Basmazsa kaç saniye sonra oyuna girileceği |
| `PlayerName` | Oyuncuyu FiveM adıyla karşılar. `false` yaparsan yalnızca karşılama yazısı görünür |
| `Volume`, `Shuffle`, `Music` | Ses seviyesi, karışık çalma, şarkılar ve kapakları |
| `Links` | `discord`, `instagram`, `youtube`, `tiktok`, `x-twitter`, `twitch`, `store`, `globe` |
| `Events`, `TimeZone` | Geri sayımlı etkinlikler. Her hafta için `day: 'friday'`, tek seferlik için `date: '2027-01-15'` yaz. `TimeZone` UTC farkıdır, Türkiye için 3 |
| `News`, `Rules`, `Team`, `Keys`, `Commands`, `Gallery` | Sekmelerin içeriği. Boş sekme görünmez |
| `Tips` | Karşılamanın altındaki ipuçları. Boşsa hazır olanlar kullanılır |

Resimleri `web/img`, şarkıları `web/music` içine koy ve `img/resim.jpg`, `music/sarki.ogg` şeklinde yaz. Müzikte `.ogg`, videoda `.webm` kullan.

## Haberleri Discord'dan çek

İsteğe bağlı. Kanaldaki son duyurular Haberler sekmesinde görünür.

1. Discord Developer Portal'da bir bot oluştur ve **Message Content Intent** ayarını aç.
2. Botu sunucuna ekle, kanalı ve mesaj geçmişini görme izni ver.
3. `server.cfg` içine, `ensure coast_loading` satırının üstüne yaz:

```
set coast_loading_token "bot tokeni"
set coast_loading_channel "kanal id"
```

Tokeni `setr` ile yazma ve `config.js` içine koyma, oyuncular görebilir.

## Bilmen gerekenler

- Karakter seçim ekranın yükleme ekranını kendisi kapatıyorsa tuşa basma adımı atlanabilir.

## Müzik

[Autonymous](https://freemusicarchive.org/music/beat-mekanik/single/autonymous/), [Dance the Night Away II](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away-ii/), [Drift Away](https://freemusicarchive.org/music/beat-mekanik/single/drift-away/), [Senseless](https://freemusicarchive.org/music/beat-mekanik/single/senseless/), JMHBM (Beat Mekanik), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). OGG biçimine çevrildi. Şarkıları kullandığın sürece bu bilgiyi silme.

## Görseller

Oyun içi ekran görüntüleri, script için yeniden boyutlandırıldı.

| Dosyalar | Yapan | Lisans |
|---|---|---|
| `background` | Rockstar Games | Resmi GTA V görseli, tüm hakları saklıdır. Bu lisansa dahil değildir |
| `showroom` | [Dzokii](https://www.flickr.com/photos/dzokiii/19655741578/) | CC BY 2.0 |
| `police`, `meet` | [K2NK](https://www.flickr.com/photos/k2nk/31871676173/) | CC BY 2.0 |
| `housing`, `beach`, `pier` | [Noncom_](https://www.flickr.com/photos/183802147@N04/50125910892/) | CC0 |
| `freeway`, `race`, `sunset`, `hills`, `coast`, `forest` | [NSTWNR](https://www.flickr.com/photos/nastywinn3r/42155699854/) | CC BY-SA 2.0 |

[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Görselleri kullanıyorsan bu tabloyu silme.

## Lisans

Copyright (C) 2026 Coast Scripts. Kod GPL-3.0 ile yayınlandı, ayrıntılar [LICENSE](LICENSE) dosyasında. Sunucunda kullanabilir ve düzenleyebilirsin. Paylaşırsan Coast Scripts adını ve bu bilgiyi koru, değiştirdiğini belirt, kaynağı GPL-3.0 ile açık paylaş. Coast Scripts adı ve logosu lisansa dahil değildir. Şarkı ve görsellerin lisansları yukarıdadır.

İkonlar Font Awesome Free (CC BY 4.0), yazı tipi Plus Jakarta Sans (OFL).
