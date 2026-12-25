import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-tezahurat`,title:`Spor bayramı tezahüratı`,stage:`ortaokul`,grades:[5,6],kind:`python`,unit:`p-dongu`,outcome:`Bir komutu belirli sayıda tekrarlamak için for döngüsü ve range kullanır.`,minutes:6,summary:`Tezahüratı döngüyle 4 kez yazdır.`,instructions:`Spor bayramında takımını destekle!
for döngüsüyle "Haydi Kampüs!" satırını tam 4 kez yazdır.
Döngü bittikten sonra bir kez "Kazanacağız!" yazdır.`,hint:`for i in range(4): satırının altına girintili bir print yaz.`,starter:`for i in range(1):  # kaç kez dönmeli?
    print("Haydi Kampüs!")

# döngüden sonra:
`,tests:[{name:`"Haydi Kampüs!" 4 kez yazmalı`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
n = satirlar.count("Haydi Kampüs!")
assert n == 4, f"4 kez bekliyordum, {n} kez yazdı. range içindeki sayıyı kontrol et."`},{name:`Son satır "Kazanacağız!" olmalı`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert len(satirlar) == 5 and satirlar[-1] == "Kazanacağız!", "Toplam 5 satır olmalı ve sonuncusu Kazanacağız! olmalı. Bu print döngünün dışında mı?"`}],xp:27,bits:14},{id:`py-geri-sayim`,title:`Roket geri sayımı`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-dongu`,outcome:`for döngüsü ve range ile geriye doğru sayar.`,minutes:10,summary:`5'ten 1'e say, sonra "Kalkış!" yaz.`,instructions:`Robotik kulübünün su roketi fırlatılıyor!
for döngüsüyle 5, 4, 3, 2, 1 sayılarını ayrı satırlara yazdır.
Döngüden sonra Kalkış! yazdır.`,hint:`range(5, 0, -1) 5'ten 1'e kadar geriye sayar.`,starter:`# for döngüsünü yaz:
for sayi in range(1, 2):  # aralığı değiştir
    print(sayi)

# döngüden sonra:
`,tests:[{name:`İlk beş satır 5, 4, 3, 2, 1 olmalı`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar[:5] == ["5", "4", "3", "2", "1"], "İlk beş satır 5, 4, 3, 2, 1 olmalı. Şu an: " + ", ".join(satirlar[:5])`},{name:`Son satır "Kalkış!" olmalı`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert len(satirlar) == 6 and satirlar[-1] == "Kalkış!", "Toplam 6 satır olmalı ve sonuncusu Kalkış! olmalı. print döngünün içinde mi kaldı?"`}],xp:30,bits:15},{id:`py-forma-numaralari`,title:`Forma numaraları`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-dongu`,outcome:`range ile adımlı sayı dizileri üretir ve append ile listeye eleman ekler.`,minutes:10,summary:`Çift forma numaralarını listele.`,instructions:`Voleybol takımına çift numaralı formalar dağıtılacak.
2'den 20'ye kadar (20 dahil) çift sayıları numaralar listesine ekle.
Sonra listeyi yazdır.`,hint:`range(2, 21, 2) 2'den başlar ve ikişer ikişer artar.`,starter:`numaralar = []

for n in range(1, 2):  # başlangıcı, bitişi ve adımı değiştir
    numaralar.append(n)

print(numaralar)
`,tests:[{name:`Liste 2, 4, ..., 20 olmalı`,code:`assert numaralar == [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], f"2'den 20'ye çift sayılar bekliyordum, gelen: {numaralar}"`},{name:`Listede 10 numara olmalı`,code:`assert len(numaralar) == 10, f"10 numara bekliyordum, {len(numaralar)} var. 20 dahil mi?"`}],xp:35,bits:18},{id:`py-kosu-antrenmani`,title:`Koşu antrenmanı`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-dongu`,outcome:`Döngü içinde biriktirici (toplam) değişken kullanarak ardışık sayıları toplar.`,minutes:10,summary:`10 günde koşulan toplam turu hesapla.`,instructions:`Atletizm kulübünde her gün, bir önceki günden 1 tur fazla koşuluyor.
1. gün 1 tur, 2. gün 2 tur, ... 10. gün 10 tur.
for döngüsüyle toplam tur sayısını toplam değişkeninde hesapla ve yazdır.`,hint:`toplam = 0 ile başla; döngünün içinde toplam += gun yaz.`,starter:`toplam = 0

for gun in range(1, 11):
    pass  # toplamı artır

print("Toplam tur:", toplam)
`,tests:[{name:`toplam 55 olmalı`,code:`assert toplam == 55, f"1 + 2 + ... + 10 = 55 olmalı, {toplam} buldum."`},{name:`Ekranda 55 yazmalı`,code:`assert "55" in __cikti__, "Sonucu ekrana yazdırmayı unutma."`}],xp:35,bits:18},{id:`py-carpim-tablosu`,title:`Atölye çarpım tablosu`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-dongu`,outcome:`Döngü değişkenini işlemlerde ve çıktıda kullanır.`,minutes:10,summary:`3'ler tablosunu yazdır.`,instructions:`Atölye tahtasına 3'ler çarpım tablosunu yaz.
1'den 10'a kadar her satır şöyle olsun:
3 x 1 = 3
3 x 2 = 6
...
3 x 10 = 30`,hint:`for i in range(1, 11): içinde print(f"3 x {i} = {3 * i}") yaz.`,starter:`sayi = 3

# 1'den 10'a kadar dön ve her satırı yazdır:
`,tests:[{name:`Tam 10 satır olmalı`,code:`satirlar = __cikti__.strip().splitlines()
assert len(satirlar) == 10, f"10 satır bekliyordum, {len(satirlar)} satır var."`},{name:`"3 x 7 = 21" satırı olmalı`,code:`assert "3 x 7 = 21" in __cikti__, "3 x 7 = 21 satırını bulamadım. Boşluklara dikkat: 3 x 7 = 21"`},{name:`Son satır "3 x 10 = 30" olmalı`,code:`assert __cikti__.strip().splitlines()[-1].strip() == "3 x 10 = 30", "Son satır 3 x 10 = 30 olmalı. range(1, 11) kullandın mı?"`}],xp:30,bits:15},{id:`py-pil-sarj`,title:`Şarj istasyonu`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-dongu`,outcome:`while döngüsünü bir koşul sağlanana kadar çalıştırır ve sayaç tutar.`,minutes:12,summary:`Pil dolana kadar kaç şarj gerektiğini bul.`,instructions:`Robotun pili 20. Her şarj pile 15 ekliyor.
Pil 100 ya da daha fazla olana kadar şarj et.
sarj_sayisi kaç kez şarj ettiğini tutsun, pil de son değeri göstersin.`,hint:`while pil < 100: içinde hem pil'i hem sarj_sayisi'ni artır.`,starter:`pil = 20
sarj_sayisi = 0

# while döngüsünü yaz:


print("Şarj sayısı:", sarj_sayisi)
print("Pil:", pil)
`,tests:[{name:`sarj_sayisi 6 olmalı`,code:`assert sarj_sayisi == 6, f"6 şarj bekliyordum, {sarj_sayisi} buldum. Döngü koşulunu kontrol et."`},{name:`pil 110 olmalı`,code:`assert pil == 110, f"Son pil 110 olmalı, {pil} buldum."`}],xp:35,bits:18},{id:`py-yildiz-merdiven`,title:`Yıldız merdiveni`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-dongu`,outcome:`Döngü değişkenine bağlı olarak değişen bir metin örüntüsü üretir.`,minutes:12,summary:`Döngüyle yıldızlardan merdiven çiz.`,instructions:`Tasarım Stüdyosu için bir yıldız merdiveni çiz.
n = 5 için çıktı şöyle olmalı:
*
**
***
****
*****
n değişkenini kullan; n değişirse merdiven de değişmeli.`,hint:`"*" * 3 ifadesi "***" verir. Döngü değişkeni i her satırdaki yıldız sayısıdır.`,starter:`n = 5

for i in range(1, n + 1):
    print("*")  # her satırda i tane yıldız olmalı
`,tests:[{name:`Tam 5 satır olmalı`,code:`satirlar = __cikti__.strip().splitlines()
assert len(satirlar) == 5, f"5 satır bekliyordum, {len(satirlar)} var."`},{name:`Satırlar 1'den 5'e yıldız içermeli`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar == ["*", "**", "***", "****", "*****"], f"Merdiven beklenenden farklı: {satirlar}"`}],xp:39,bits:20},{id:`py-sayi-tahmin`,title:`Sayı tahmin oyunu`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-dongu`,outcome:`while döngüsüyle bir koşul gerçekleşene kadar listeyi dolaşır ve her adımda karar verir.`,minutes:15,summary:`Tahminlere ipucu ver, kaçıncı denemede bulunduğunu say.`,instructions:`Kampüs radyosunda sayı tahmin oyunu var. Gizli sayı 37.
tahminler listesindeki sayılara SIRAYLA bak (while döngüsüyle):
- tahmin gizliden büyükse "Daha küçük"
- küçükse "Daha büyük"
- eşitse "Buldun!" yazdır ve döngüyü bitir.
deneme değişkeni, sayının kaçıncı tahminde bulunduğunu tutsun.`,hint:`i = 0 ile başla. Döngüde tahminler[i] ile gizli sayıyı karşılaştır; bulunca break kullan.`,starter:`gizli = 37
tahminler = [50, 25, 37, 40]

deneme = 0
# while döngüsünü yaz

print("Deneme sayısı:", deneme)
`,tests:[{name:`İpuçları doğru sırada olmalı`,code:`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar[:3] == ["Daha küçük", "Daha büyük", "Buldun!"], f"İlk üç satır beklenenden farklı: {satirlar[:3]}"`},{name:`deneme 3 olmalı`,code:`assert deneme == 3, f"37, üçüncü tahminde bulundu; deneme = {deneme}."`},{name:`Bulunca döngü durmalı`,code:`assert __cikti__.count("Daha") == 2, "Sayı bulunduktan sonra 40 tahminine bakılmamalı."`}],xp:45,bits:22},t({id:`py-cift-dolaplar`,title:`Çift numaralı dolaplar`,unit:`p-dongu`,grades:[5,6],outcome:`range(başla, bitir, adım) ile adımlı sayı dizisi üretir.`,minutes:6,summary:`2'den 20'ye kadar çift sayıları yazdır.`,instructions:`Spor salonunda çift numaralı dolaplar boyanacak.
2'den 20'ye kadar (20 dahil) tüm çift sayıları alt alta yazdır.`,hint:`range(2, 21, 2) 2'den başlar, ikişer artar, 21'e gelmeden durur.`,starter:`for no in range(1, 5):  # sınırları ve adımı değiştir
    print(no)
`,tests:[[`2, 4, …, 20 yazmalı`,`satirlar = __cikti__.split()
assert satirlar == [str(i) for i in range(2, 21, 2)], f"Çıktı: {satirlar}"`]]}),t({id:`py-yuze-kadar`,title:`1'den 100'e`,unit:`p-dongu`,grades:[6,7],outcome:`Döngüde biriktirici değişkenle bir aralıktaki sayıları toplar.`,minutes:8,summary:`1'den 100'e kadar sayıların toplamı.`,instructions:`Matematikçi bir öğrenci 1'den 100'e kadar sayıları kafadan topladı.
Sen döngüyle topla: toplam değişkeni sonucu tutsun ve yazdırılsın.`,hint:`Döngüden önce toplam = 0, döngüde toplam = toplam + i.`,starter:`toplam = 0
for i in range(1, 101):
    pass  # toplamı büyüt

print(toplam)
`,tests:[[`toplam 5050 olmalı`,`assert toplam == 5050, f"{toplam} buldum."`],[`Ekranda 5050 yazmalı`,`assert "5050" in __cikti__`]]}),t({id:`py-bakteri`,title:`Bakteri kolonisi`,unit:`p-dongu`,grades:[7,8],outcome:`while döngüsünü bir eşik aşılana kadar çalıştırır; sayaç ve değişen değeri birlikte izler.`,minutes:10,summary:`Koloni kaç saatte 1000'i geçer?`,instructions:`Fen laboratuvarındaki bakteri kolonisi her saat iki katına çıkıyor.
Başlangıçta koloni = 1.
while döngüsüyle koloni 1000'e ulaşana ya da geçene kadar ikiye katla.
saat değişkeni kaç saat geçtiğini tutsun.`,hint:`while koloni < 1000: içinde koloni = koloni * 2 ve saat = saat + 1`,starter:`koloni = 1
saat = 0

# while döngüsünü yaz

print(saat, "saatte", koloni)
`,tests:[[`saat 10 olmalı`,`assert saat == 10, f"{saat} buldum."`],[`koloni 1024 olmalı`,`assert koloni == 1024, f"{koloni} buldum."`]]}),t({id:`py-sayi-ucgeni`,title:`Sayı üçgeni`,unit:`p-dongu`,grades:[7,8],outcome:`İç içe döngü ya da biriken metinle satır satır büyüyen bir örüntü üretir.`,minutes:10,summary:`1, 12, 123, … diye büyüyen üçgen.`,instructions:`Şu beş satırı yazdır:
1
12
123
1234
12345`,hint:`Dıştaki döngü satırı, içteki döngü o satırdaki sayıları üretir. print(…, end="") yan yana yazar.`,starter:`for satir in range(1, 6):
    print(satir)
`,tests:[[`Beş satır doğru olmalı`,`assert __cikti__.split() == ["1", "12", "123", "1234", "12345"], f"Çıktı: {__cikti__.split()}"`]]}),t({id:`py-collatz`,title:`Collatz yolculuğu`,unit:`p-dongu`,grades:[9,10],outcome:`Koşula göre değişen bir kuralı while döngüsüyle uygular ve adım sayar.`,minutes:12,summary:`Bir sayının 1'e kaç adımda ulaştığını bul.`,instructions:`Kural: sayı çiftse ikiye böl, tekse 3 ile çarpıp 1 ekle. 1'e gelince dur.
adim_sayisi(n) fonksiyonu kaç adım gerektiğini döndürsün.
Örnek: 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 (8 adım)`,hint:`while n != 1: döngüsünde kuralı uygula ve sayacı artır. Tam bölme için // kullan.`,starter:`def adim_sayisi(n):
    adim = 0
    # döngüyü yaz
    return adim
`,tests:[[`adim_sayisi(6) 8 olmalı`,`assert adim_sayisi(6) == 8, f"{adim_sayisi(6)} buldum."`],[`adim_sayisi(1) 0 olmalı`,`assert adim_sayisi(1) == 0`],[`adim_sayisi(27) 111 olmalı`,`assert adim_sayisi(27) == 111, "27 uzun bir yolculuk yapar: 111 adım."`]]}),e({id:`tah-range`,title:`range nereden başlar?`,unit:`p-dongu`,grades:[5,6],outcome:`range(n)'nin 0'dan başlayıp n-1'de bittiğini bilir.`,minutes:3,summary:`Döngü hangi sayıları yazar?`,hint:`range(3) üç sayı üretir ama 0'dan başlar.`,code:`for i in range(3):
    print(i)
`,choices:[`1
2
3`,`0
1
2
3`,`0
1
2`,`3`]}),e({id:`tah-range-adim`,title:`Geriye sayım`,unit:`p-dongu`,grades:[6,7],outcome:`Negatif adımlı range dizisini hesaplar.`,minutes:4,summary:`Üçer üçer geriye.`,hint:`10'dan başla, her seferinde 3 çıkar; 0'a gelmeden dur.`,code:`for i in range(10, 0, -3):
    print(i, end=" ")
`,choices:[`10 7 4 1`,`10 7 4`,`9 6 3`,`10 7 4 1 -2`]}),e({id:`tah-while-carpim`,title:`Üçle çarp`,unit:`p-dongu`,grades:[7,8],outcome:`while döngüsünün koşul yanlış olunca durduğunu ve son değeri izler.`,minutes:4,summary:`Döngü bitince n kaç olur?`,hint:`n: 1 → 3 → 9 → … Koşul her turun başında denetlenir.`,code:`n = 1
while n < 20:
    n = n * 3
print(n)
`,choices:[`9`,`20`,`27`,`81`]}),n({id:`hata-range-siniri`,title:`Beşinci nerede?`,unit:`p-dongu`,grades:[6,7],outcome:`range'in bitiş değerini dahil etmediğini fark ederek bir-eksik hatasını düzeltir.`,minutes:4,summary:`1'den 5'e yazmalı ama 5 eksik.`,instructions:`Program 1'den 5'e kadar sayıları yazmalı.
Ama çıktıda 5 yok! Hatayı düzelt.`,hint:`range(1, 5) 5'i içermez.`,starter:`for i in range(1, 5):
    print(i)
`,tests:[[`1, 2, 3, 4, 5 yazmalı`,`assert __cikti__.split() == ["1", "2", "3", "4", "5"], f"Çıktı: {__cikti__.split()}"`]]}),n({id:`hata-girinti-toplam`,title:`Fazla konuşan döngü`,unit:`p-dongu`,grades:[7,8],outcome:`Girintinin bir satırı döngünün içine ya da dışına koyduğunu anlar.`,minutes:5,summary:`Toplam bir kez yazılmalıydı.`,instructions:`Program listedeki sayıların toplamını yalnızca BİR kez, en sonda yazmalı.
Ama her turda yazıyor. Düzelt.`,hint:`print satırının girintisine bak.`,starter:`toplam = 0
for s in [3, 5, 7]:
    toplam = toplam + s
    print(toplam)
`,tests:[[`Yalnızca 15 yazmalı`,`assert __cikti__.split() == ["15"], f"Çıktı: {__cikti__.split()}"`]]})];export{r as TASKS};