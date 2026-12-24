# Oyunlar

Göksan Çağrı Tunç'un tarayıcıda oynanan altı oyunu.

**Oyna:** https://gksntn.github.io/oyunlar/

| Oyun | Ne yapıyorsun? |
|---|---|
| **Çöl Süvarisi: At Sürüşü** | Atınla kumullarda dörtnala koş, hazine sandıklarını bul, altını atlı haydutlardan kaçır, at üstünde ok at. Kum fırtınası, gece-gündüz ve dört kamera var. |
| **Yaban Yolu: Arazi Sürüşü** | 4x4'ünle ormanda, çamurda ve dağ yollarında serbestçe sür. Değişen hava, gece-gündüz, dört kamera ve yolunu kesen haydutlar var. |
| **Tamirhane: Laptop Doktoru** | Mahallenin teknik servisi senin. Bozuk laptopları aç, arızayı bul, tamir et, fiyat için pazarlık yap. |
| **Sanayi: Oto Ustası** | Rıfat Usta atölyesini sana devretti. Arabayı lifte kaldır, lastik, akü, fren, yağ ve motor arızalarını bul, tamir et. |
| **Berberhane: Mahalle Berberi** | Kemal Usta yarışmaya gitti, dükkân sana emanet. Makine, makas ve usturayla fade kes, sakal düzelt, kulak kılı yak, kolonya ikram et. |
| **Muayenehane: İnsan Doktoru** | Hastaları dinle, muayene et, doğru teşhisi koy, tedavi et. |

- Türkçe, İngilizce ve Almanca oynanır (oyunun içinde "Dil" menüsü).
- Bilgisayarda, iPad'de ve telefonda çalışır. Telefonda ve iPad'de cihazı yan çevir.
- **Uygulama gibi kurmak için:** iPad/iPhone'da Safari → Paylaş → Ana Ekrana Ekle. Android'de Chrome menüsü → Uygulamayı yükle.
- Bir kere açıldıktan sonra internetsiz de oynanır.

## Klasörler

- `index.html`: Açılış sayfası (oyunların kartları, dil seçimi)
- `col-suvarisi/`: Çöl Süvarisi (Three.js; oyun kodu `index.html` içinde, `d*.js` harita, dokular, at ve binici modeli (parça parça), `LICENSES.txt` kullanılan açık kaynaklar)
- `yaban-yolu/`: Yaban Yolu (Three.js; `game_*.js` oyun kodu, `assets.js` harita ve dokular, `LICENSES.txt` kullanılan açık kaynaklar)
- `tamirhane/`: Tamirhane oyunu (`index.html` + karakter görselleri)
- `sanayi/`: Sanayi oyunu (`index.html` + karakter ve araba görselleri)
- `berberhane/`: Berberhane oyunu (`index.html` + karakter görselleri)
- `muayenehane/`: Muayenehane oyunu (`index.html` + karakter ve tıbbi görseller)
- `fonts/`: Yazı tipleri (Rubik, JetBrains Mono; SIL Open Font License)
- `icons/`, `manifest.webmanifest`, `sw.js`: Uygulama simgesi ve çevrimdışı çalışma
- `og.png`: Link paylaşınca görünen önizleme resmi
