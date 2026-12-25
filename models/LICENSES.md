# 3D model lisansları

Bu klasördeki tüm modeller **CC0 1.0 (kamu malı)** lisanslıdır. Atıf zorunlu değildir; yine de teşekkür olarak kaynak belirtilir.
Modeller kendi kökümüzden (`models/...`) yüklenir; dış CDN, çözücü (Draco/meshopt) ya da çalıştırılabilir dosya yoktur.

## Kenney — Nature Kit (sürüm 2.1)

- Yazar: Kenney (www.kenney.nl)
- Kaynak sayfa: https://kenney.nl/assets/nature-kit
- İndirilen paket: Nature Kit ZIP (kenney.nl resmi indirme bağlantısı), 10 537 521 bayt, 2026-12-25
- Lisans: Creative Commons Zero (CC0) — http://creativecommons.org/publicdomain/zero/1.0/
- Paketteki lisans metni (License.txt):

  > Nature Kit (2.1) — Created/distributed by Kenney (www.kenney.nl) — Creation date: 29-04-2020
  > License: (Creative Commons Zero, CC0) http://creativecommons.org/publicdomain/zero/1.0/
  > This content is free to use in personal, educational and commercial projects.
  > Support us by crediting Kenney or www.kenney.nl (this is not mandatory)

- Kullanılan dosyalar (`Models/GLTF format/` klasöründen, değiştirilmeden kopyalandı; renkler çalışma anında verilir):

  | Dosya | Bayt | Kullanım |
  |---|---:|---|
  | flora/tree_oak.glb | 14 644 | yuvarlak yapraklı ağaç (tür 0) |
  | flora/tree_default.glb | 9 428 | yuvarlak ağaç (tür 0), meyve/çiçek ağacı (tür 2) |
  | flora/tree_detailed.glb | 31 412 | kümeli ağaç (tür 0), çiçek ağacı (tür 2) |
  | flora/tree_tall.glb | 7 000 | kayın (tür 3, beyaz gövde) |
  | flora/tree_pineRoundC.glb | 15 332 | çam (tür 1) |
  | flora/tree_pineTallA_detailed.glb | 10 708 | uzun çam (tür 1) |
  | flora/plant_bushLarge.glb | 6 436 | çalı |
  | flora/plant_bushDetailed.glb | 10 172 | çalı |

  Toplam: 105 132 bayt (≈103 KB, gzip öncesi).

## Değerlendirilip kullanılmayanlar (karar kaydı)

- Kenney "Mini Characters" (2.0, CC0, https://kenney.nl/assets/mini-characters) ve "Blocky Characters" (CC0,
  https://kenney.nl/assets/blocky-characters): rigli/animasyonlu karakterler denendi; renkler doku atlasına gömülü olduğu
  için avatar özelleştirmesi (kıyafet/saç rengi) korunamıyor, yüz ifadesi yok ve çizgi film görünümümüzden daha sade.
  Prosedürel karakter (src/game3d/character.ts) korundu. Bu paketlerden dosya projeye eklenmedi.
