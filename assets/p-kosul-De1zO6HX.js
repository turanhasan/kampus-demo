import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-kapi-kontrol`,title:`Atölye kapısı`,stage:`ortaokul`,grades:[6,7,8],kind:`python`,unit:`p-kosul`,outcome:`if-else ile bir koşula göre farklı sonuç üretir; basit fonksiyon yazar.`,minutes:12,summary:`Seviyeye göre kapı mesajı ver.`,instructions:`Atölye kapısı seviyesi 3 ya da daha yüksek olanlara açılıyor.
kapi_mesaji(seviye) fonksiyonunu tamamla:
- seviye 3 veya daha büyükse "Atölye açık" döndür
- değilse "Biraz daha görev çöz" döndür`,hint:`if seviye >= 3: ile başla, else: kısmını da unutma.`,starter:`def kapi_mesaji(seviye):
    # koşulu yaz ve uygun metni return et
    return ""


print(kapi_mesaji(4))
print(kapi_mesaji(1))
`,tests:[{name:`kapi_mesaji(3) "Atölye açık" vermeli`,code:`assert kapi_mesaji(3) == "Atölye açık", "Seviye tam 3 iken kapı açılmalı. >= kullandın mı?"`},{name:`kapi_mesaji(1) "Biraz daha görev çöz" vermeli`,code:`assert kapi_mesaji(1) == "Biraz daha görev çöz", "Seviye 1 iken kapı kapalı olmalı."`},{name:`kapi_mesaji(7) "Atölye açık" vermeli`,code:`assert kapi_mesaji(7) == "Atölye açık", "Yüksek seviyelerde de kapı açık olmalı."`}],xp:35,bits:18},{id:`py-rozet`,title:`Rozet ver`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-kosul`,outcome:`if-elif-else ile çok seçenekli karar yapısı kurar.`,minutes:12,summary:`Puana göre rozet seç.`,instructions:`rozet(puan) fonksiyonu şu rozeti döndürsün:
- 90 ve üstü: "Altın"
- 70 ve üstü: "Gümüş"
- 50 ve üstü: "Bronz"
- daha azı: "Devam"`,hint:`En büyük sınırdan başla: önce 90, sonra 70, sonra 50.`,starter:`def rozet(puan):
    # if / elif / else ile yaz
    return "Devam"


print(rozet(95))
`,tests:[{name:`rozet(95) "Altın" vermeli`,code:`assert rozet(95) == "Altın", "95 puan Altın rozet almalı."`},{name:`rozet(70) "Gümüş" vermeli`,code:`assert rozet(70) == "Gümüş", "Tam 70 puan Gümüş almalı. >= kullandın mı?"`},{name:`rozet(55) "Bronz" vermeli`,code:`assert rozet(55) == "Bronz", "55 puan Bronz almalı."`},{name:`rozet(30) "Devam" vermeli`,code:`assert rozet(30) == "Devam", "50'nin altı Devam olmalı."`}],xp:40,bits:20},{id:`py-salon-girisi`,title:`Spor salonu girişi`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-kosul`,outcome:`and, or ve not mantıksal işleçleriyle birden çok koşulu birleştirir.`,minutes:12,summary:`Salon kapısının açılıp açılmayacağına karar ver.`,instructions:`Spor salonunun kapısı yalnızca şu durumda açılır:
- öğrencinin kartı var VE
- salonda bir öğretmen var VE
- hafta sonu DEĞİL.
acilir_mi(kart, ogretmen, hafta_sonu) fonksiyonu True ya da False döndürsün.
Üç parametre de True/False değer alır.`,hint:`Üç koşulu and ile bağla; hafta sonu için not kullan.`,starter:`def acilir_mi(kart, ogretmen, hafta_sonu):
    # koşulları birleştir
    return True


print(acilir_mi(True, True, False))
`,tests:[{name:`Kart + öğretmen + hafta içi: açılır`,code:`assert acilir_mi(True, True, False) is True, "Her şey uygun; kapı açılmalı."`},{name:`Öğretmen yoksa açılmaz`,code:`assert acilir_mi(True, False, False) is False, "Salonda öğretmen yokken kapı açılmamalı."`},{name:`Kart yoksa açılmaz`,code:`assert acilir_mi(False, True, False) is False, "Kartı olmayan öğrenci için kapı açılmamalı."`},{name:`Hafta sonu açılmaz`,code:`assert acilir_mi(True, True, True) is False, "Hafta sonu kapı kapalı. not kullandın mı?"`}],xp:39,bits:20},{id:`py-bip-bop`,title:`Bip Bop ritmi`,stage:`lise`,grades:[9,10,11],kind:`python`,unit:`p-kosul`,outcome:`Mod (%) işleci ve koşul sırasıyla bölünebilirlik kuralı uygular.`,minutes:15,summary:`Robot müziğinin ritmini üret.`,instructions:`Robot orkestrası sayılarla çalıyor. ritim(n) fonksiyonu:
- n hem 3'e hem 5'e bölünüyorsa "BipBop"
- yalnızca 3'e bölünüyorsa "Bip"
- yalnızca 5'e bölünüyorsa "Bop"
- hiçbiri değilse sayının kendisini metin olarak (str(n)) döndürsün.`,hint:`İlk önce hem 3 hem 5 durumunu kontrol et: n % 15 == 0.`,starter:`def ritim(n):
    # koşulların sırası önemli!
    return str(n)


for i in range(1, 16):
    print(ritim(i))
`,tests:[{name:`ritim(9) "Bip" vermeli`,code:`assert ritim(9) == "Bip", "9, 3'e bölünür: Bip."`},{name:`ritim(10) "Bop" vermeli`,code:`assert ritim(10) == "Bop", "10, 5'e bölünür: Bop."`},{name:`ritim(30) "BipBop" vermeli`,code:`assert ritim(30) == "BipBop", "30 hem 3'e hem 5'e bölünür. Bu koşulu en başa yaz."`},{name:`ritim(7) "7" vermeli`,code:`assert ritim(7) == "7", "7 için metin olarak \\"7\\" döndür: str(n)."`}],xp:50,bits:25},t({id:`py-cift-mi`,title:`Çift mi, tek mi?`,unit:`p-kosul`,grades:[5,6],outcome:`Kalan (%) işleci ve koşulla True/False döndüren bir fonksiyon yazar.`,minutes:6,summary:`Sayının çift olup olmadığını söyleyen fonksiyon.`,instructions:`cift_mi(sayi) fonksiyonunu tamamla.
Sayı çiftse True, tekse False döndürsün.`,hint:`Bir sayı 2'ye bölündüğünde kalan 0 ise çifttir: sayi % 2 == 0`,starter:`def cift_mi(sayi):
    # buraya yaz
    pass

print(cift_mi(4))
`,tests:[[`cift_mi(4) True olmalı`,`assert cift_mi(4) is True, "4 çift bir sayıdır."`],[`cift_mi(7) False olmalı`,`assert cift_mi(7) is False, "7 tek bir sayıdır."`],[`cift_mi(0) True olmalı`,`assert cift_mi(0) is True, "0 da çifttir."`]]}),t({id:`py-trafik-isigi`,title:`Okul önü trafik ışığı`,unit:`p-kosul`,grades:[5,6],outcome:`if-elif-else ile metin karşılaştırarak farklı sonuçlar döndürür.`,minutes:8,summary:`Işığın rengine göre ne yapacağını söyle.`,instructions:`ne_yap(renk) fonksiyonunu yaz:
"kırmızı" → "Dur"
"sarı" → "Hazırlan"
"yeşil" → "Geç"
başka bir renk → "Bilinmeyen renk"`,hint:`if renk == "kırmızı": ile başla, sonra elif kullan.`,starter:`def ne_yap(renk):
    pass
`,tests:[[`kırmızı → Dur`,`assert ne_yap("kırmızı") == "Dur"`],[`sarı → Hazırlan`,`assert ne_yap("sarı") == "Hazırlan"`],[`yeşil → Geç`,`assert ne_yap("yeşil") == "Geç"`],[`mor → Bilinmeyen renk`,`assert ne_yap("mor") == "Bilinmeyen renk", "Başka renkler için else kullan."`]]}),t({id:`py-karne-harfi`,title:`Karne harfi`,unit:`p-kosul`,grades:[7,8],outcome:`Sınır değerlerine dikkat ederek çok seçenekli karar yapısı kurar.`,minutes:10,summary:`Puanı harf notuna çevir.`,instructions:`harf(puan) fonksiyonunu yaz:
85 ve üstü → "A"
70–84 → "B"
50–69 → "C"
50'nin altı → "D"`,hint:`En yüksek sınırdan başla: if puan >= 85 … elif puan >= 70 …`,starter:`def harf(puan):
    pass
`,tests:[[`85 → A`,`assert harf(85) == "A", "85 sınırda: A olmalı."`],[`84 → B`,`assert harf(84) == "B"`],[`70 → B ve 69 → C`,`assert harf(70) == "B" and harf(69) == "C"`],[`50 → C ve 49 → D`,`assert harf(50) == "C" and harf(49) == "D"`]]}),t({id:`py-artik-yil`,title:`Artık yıl`,unit:`p-kosul`,grades:[9,10],outcome:`İç içe ya da birleşik koşullarla çok kurallı bir karar algoritması yazar.`,minutes:12,summary:`Yılın artık yıl olup olmadığını bul.`,instructions:`artik_mi(yil) fonksiyonu True ya da False döndürsün.
Kurallar:
- 4'e bölünen yıllar artık yıldır,
- ama 100'e bölünenler değildir,
- ama 400'e bölünenler yine artık yıldır.`,hint:`yil % 400 == 0 or (yil % 4 == 0 and yil % 100 != 0)`,starter:`def artik_mi(yil):
    pass
`,tests:[[`2024 artık yıl`,`assert artik_mi(2024) is True`],[`2023 değil`,`assert artik_mi(2023) is False`],[`1900 değil (100'e bölünüyor)`,`assert artik_mi(1900) is False, "100'e bölünen yıllar artık yıl değildir."`],[`2000 artık yıl (400'e bölünüyor)`,`assert artik_mi(2000) is True, "400'e bölünen yıllar artık yıldır."`]]}),t({id:`py-muze-bileti`,title:`Müze bileti`,unit:`p-kosul`,grades:[9,10,11],outcome:`Koşulların sırasının sonucu nasıl etkilediğini düşünerek fiyat kuralı uygular.`,minutes:12,summary:`Yaşa ve öğrencilik durumuna göre bilet fiyatı.`,instructions:`bilet(yas, ogrenci) fonksiyonu fiyatı döndürsün:
- 7 yaşından küçükler: 0 TL
- 65 yaş ve üstü: 20 TL
- öğrenciler (ogrenci True): 25 TL
- diğer herkes: 50 TL
Kurallar bu sırayla uygulanır.`,hint:`İlk uyan kural kazanır: önce yaş kurallarını yaz, sonra öğrenciyi.`,starter:`def bilet(yas, ogrenci):
    pass
`,tests:[[`6 yaş öğrenci → 0`,`assert bilet(6, True) == 0`],[`70 yaş → 20`,`assert bilet(70, False) == 20`],[`15 yaş öğrenci → 25`,`assert bilet(15, True) == 25`],[`30 yaş → 50`,`assert bilet(30, False) == 50`],[`7 yaş öğrenci değil → 50`,`assert bilet(7, False) == 50, "7 yaş artık ücretsiz değil."`]]}),e({id:`tah-if-else`,title:`Hangi yol?`,unit:`p-kosul`,grades:[6,7],outcome:`if-else yapısında hangi bloğun çalışacağını ve girintisiz satırın her zaman çalıştığını izler.`,minutes:4,summary:`Koşul doğru mu, yanlış mı?`,hint:`Girintisi olmayan son print koşuldan bağımsızdır.`,code:`x = 7
if x > 5:
    print("büyük")
else:
    print("küçük")
print("bitti")
`,choices:[`büyük`,`küçük
bitti`,`büyük
bitti`,`bitti`]}),e({id:`tah-elif-sirasi`,title:`İlk uyan kazanır`,unit:`p-kosul`,grades:[7,8],outcome:`elif zincirinde yalnızca ilk doğru koşulun çalıştığını bilir.`,minutes:4,summary:`Birden çok koşul doğruysa ne olur?`,hint:`Bir koşul doğru çıkınca zincirin geri kalanına bakılmaz.`,code:`puan = 90
if puan > 50:
    print("geçti")
elif puan > 80:
    print("çok iyi")
else:
    print("kaldı")
`,choices:[`çok iyi`,`geçti`,`geçti
çok iyi`,`kaldı`]}),e({id:`tah-and-or`,title:`ve, veya, değil`,unit:`p-kosul`,grades:[9,10],outcome:`and, or ve not işleçlerinin sonuçlarını hesaplar.`,minutes:4,summary:`Mantıksal işleçlerin sonucu.`,hint:`and: ikisi de doğruysa doğru. or: biri doğruysa doğru. not: tersine çevirir.`,code:`a = True
b = False
print(a and b, a or b, not b)
`,choices:[`False True True`,`True True False`,`False False True`,`True False True`]}),n({id:`hata-esittir`,title:`Bir eşittir mi, iki mi?`,unit:`p-kosul`,grades:[6,7],outcome:`Atama (=) ile karşılaştırma (==) işlecini ayırt eder.`,minutes:4,summary:`Koşul satırında sözdizimi hatası var.`,instructions:`kontrol(sayi) fonksiyonu sayı 10 ise "On", değilse "On değil" döndürmeliydi.
Program hata veriyor. Düzelt.`,hint:`Karşılaştırma için == kullanılır; = değişkene değer verir.`,starter:`def kontrol(sayi):
    if sayi = 10:
        return "On"
    return "On değil"
`,tests:[[`kontrol(10) "On" olmalı`,`assert kontrol(10) == "On"`],[`kontrol(3) "On değil" olmalı`,`assert kontrol(3) == "On değil"`]]}),n({id:`hata-kosul-sirasi`,title:`Herkes bronz alıyor`,unit:`p-kosul`,grades:[7,8],outcome:`Koşulların sırasından doğan mantık hatasını bulur ve düzeltir.`,minutes:6,summary:`Program çalışıyor ama yanlış rozet veriyor.`,instructions:`rozet(puan) fonksiyonu 90+ için "Altın", 75+ için "Gümüş", 50+ için "Bronz", diğerlerine "Yok" vermeli.
Ama 95 puan alan da "Bronz" alıyor! Mantık hatasını bul.`,hint:`puan 95 iken hangi koşul ilk doğru oluyor?`,starter:`def rozet(puan):
    if puan >= 50:
        return "Bronz"
    elif puan >= 75:
        return "Gümüş"
    elif puan >= 90:
        return "Altın"
    return "Yok"
`,tests:[[`95 → Altın`,`assert rozet(95) == "Altın", f"95 için {rozet(95)!r} geldi."`],[`80 → Gümüş`,`assert rozet(80) == "Gümüş"`],[`60 → Bronz ve 10 → Yok`,`assert rozet(60) == "Bronz" and rozet(10) == "Yok"`]]})];export{r as TASKS};