import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-masa-koridoru`,title:`Fuar masası koridoru`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-fonk`,outcome:`Kalan (%) işleciyle tek-çift ayrımı yapan ve değer döndüren bir fonksiyon yazar.`,minutes:10,summary:`Masa numarasına göre koridoru bul.`,instructions:`Bilim fuarında tek numaralı masalar sol koridorda, çift numaralı masalar sağ koridorda.
koridor(no) fonksiyonu:
- no çiftse "Sağ"
- no tekse "Sol"
döndürsün.`,hint:`Bir sayı 2'ye bölündüğünde kalan 0 ise çifttir: no % 2 == 0`,starter:`def koridor(no):
    # tek mi, çift mi?
    return "Sol"


print(koridor(7))
print(koridor(12))
`,tests:[{name:`koridor(12) "Sağ" vermeli`,code:`assert koridor(12) == "Sağ", "12 çift sayı; sağ koridorda olmalı."`},{name:`koridor(7) "Sol" vermeli`,code:`assert koridor(7) == "Sol", "7 tek sayı; sol koridorda olmalı."`},{name:`koridor(100) "Sağ" vermeli`,code:`assert koridor(100) == "Sağ", "100 de çift sayı."`},{name:`koridor(1) "Sol" vermeli`,code:`assert koridor(1) == "Sol", "1 tek sayı."`}],xp:35,bits:18},{id:`py-bit-kazanc`,title:`Bit kazanç fonksiyonu`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-fonk`,outcome:`Parametre alan ve değer döndüren fonksiyon yazar.`,minutes:10,summary:`Görev ve yıldızdan Bit hesaplayan fonksiyon yaz.`,instructions:`Her görev 10 Bit, her yıldız 5 Bit kazandırıyor.
bit_kazanc(gorev, yildiz) fonksiyonu toplam Bit'i döndürsün.`,hint:`return gorev * 10 + yildiz * 5`,starter:`def bit_kazanc(gorev, yildiz):
    # toplamı hesapla ve return et
    pass


print(bit_kazanc(3, 2))
`,tests:[{name:`bit_kazanc(3, 2) 40 vermeli`,code:`assert bit_kazanc(3, 2) == 40, "3 görev + 2 yıldız = 30 + 10 = 40 olmalı. return yazdın mı?"`},{name:`bit_kazanc(0, 0) 0 vermeli`,code:`assert bit_kazanc(0, 0) == 0, "Hiç görev yoksa 0 Bit olmalı."`},{name:`bit_kazanc(5, 0) 50 vermeli`,code:`assert bit_kazanc(5, 0) == 50, "5 görev 50 Bit etmeli."`}],xp:35,bits:18},t({id:`py-bahce-alani`,title:`Okul bahçesi`,unit:`p-fonk`,grades:[6,7],outcome:`İki parametre alan ve değer döndüren iki fonksiyon yazar.`,minutes:8,summary:`Dikdörtgen bahçenin alanı ve çevresi.`,instructions:`alan(en, boy) dikdörtgenin alanını,
cevre(en, boy) çevresini döndürsün.
Örnek: 5 ve 3 → alan 15, çevre 16`,hint:`Çevre = 2 × (en + boy). print değil return kullan.`,starter:`def alan(en, boy):
    pass

def cevre(en, boy):
    pass
`,tests:[[`alan(5, 3) 15`,`assert alan(5, 3) == 15`],[`cevre(5, 3) 16`,`assert cevre(5, 3) == 16`],[`alan(10, 10) 100 ve cevre 40`,`assert alan(10, 10) == 100 and cevre(10, 10) == 40`]]}),t({id:`py-selamla`,title:`İki dilde selam`,unit:`p-fonk`,grades:[7,8],outcome:`Varsayılan değerli parametre kullanan fonksiyon yazar.`,minutes:8,summary:`Varsayılan dil Türkçe olsun.`,instructions:`selamla(ad, dil="tr") fonksiyonunu yaz:
dil "tr" ise "Merhaba Ada", "en" ise "Hello Ada" döndürsün.
dil verilmezse Türkçe selam versin.`,hint:`def selamla(ad, dil="tr"): satırındaki ="tr" varsayılan değerdir.`,starter:`def selamla(ad, dil="tr"):
    pass
`,tests:[[`selamla("Ada") → "Merhaba Ada"`,`assert selamla("Ada") == "Merhaba Ada"`],[`selamla("Can", "en") → "Hello Can"`,`assert selamla("Can", "en") == "Hello Can"`],[`selamla("Ece", dil="tr")`,`assert selamla("Ece", dil="tr") == "Merhaba Ece"`]]}),t({id:`py-ucun-buyugu`,title:`Üçün en büyüğü`,unit:`p-fonk`,grades:[7,8],outcome:`Karşılaştırmalarla üç değerin en büyüğünü döndüren fonksiyon yazar.`,minutes:8,summary:`max() kullanmadan en büyüğü bul.`,instructions:`en_buyuk(a, b, c) fonksiyonu üç sayının en büyüğünü döndürsün.
max() kullanma; if ile karşılaştır.`,hint:`Önce en = a de; b daha büyükse en = b; c daha büyükse en = c.`,starter:`def en_buyuk(a, b, c):
    pass
`,tests:[[`(3, 9, 4) → 9`,`assert en_buyuk(3, 9, 4) == 9`],[`(7, 2, 7) → 7`,`assert en_buyuk(7, 2, 7) == 7`],[`(-5, -1, -9) → -1`,`assert en_buyuk(-5, -1, -9) == -1`]]}),t({id:`py-kampanya-fiyati`,title:`Kampanya fiyatı`,unit:`p-fonk`,grades:[9,10],outcome:`Girdi doğrulayan ve yuvarlanmış değer döndüren fonksiyon yazar.`,minutes:10,summary:`İndirimli fiyatı hesapla; geçersiz indirimi yok say.`,instructions:`indirimli(fiyat, yuzde) indirimli fiyatı 2 basamağa yuvarlayıp döndürsün.
yuzde 0'dan küçük ya da 100'den büyükse fiyat değişmeden dönsün.`,hint:`round(fiyat * (100 - yuzde) / 100, 2)`,starter:`def indirimli(fiyat, yuzde):
    return 0
`,tests:[[`indirimli(200, 25) → 150`,`assert indirimli(200, 25) == 150`],[`indirimli(19.99, 10) → 17.99`,`assert indirimli(19.99, 10) == 17.99`],[`Geçersiz indirim`,`assert indirimli(80, 120) == 80 and indirimli(80, -5) == 80`]]}),t({id:`py-kareler-toplami`,title:`Fonksiyon fonksiyonu çağırır`,unit:`p-fonk`,grades:[9,10],outcome:`Bir fonksiyonu başka bir fonksiyonun içinden çağırarak problemi parçalara böler.`,minutes:8,summary:`kare() ile kareler toplamı.`,instructions:`kare(x) sayının karesini döndürsün.
kareler_toplami(a, b) a'dan b'ye kadar (ikisi dahil) sayıların karelerinin toplamını döndürsün ve kare() fonksiyonunu kullansın.`,hint:`for x in range(a, b + 1): toplam += kare(x)`,starter:`def kare(x):
    pass

def kareler_toplami(a, b):
    pass
`,tests:[[`kare(7) 49`,`assert kare(7) == 49`],[`kareler_toplami(1, 3) 14`,`assert kareler_toplami(1, 3) == 14`],[`kareler_toplami(4, 4) 16`,`assert kareler_toplami(4, 4) == 16`]]}),t({id:`py-bolme-sonucu`,title:`Bölüm ve kalan`,unit:`p-fonk`,grades:[9,10,11],outcome:`Birden çok değeri demet (tuple) olarak döndürür ve çağıran yerde açar.`,minutes:8,summary:`Bir fonksiyondan iki değer döndür.`,instructions:`bol(a, b) fonksiyonu (bölüm, kalan) demetini döndürsün.
b sıfırsa None döndürsün.
Örnek: bol(17, 5) → (3, 2)`,hint:`return a // b, a % b`,starter:`def bol(a, b):
    pass
`,tests:[[`bol(17, 5) → (3, 2)`,`assert bol(17, 5) == (3, 2)`],[`Açarak kullanma`,`q, r = bol(20, 4)
assert (q, r) == (5, 0)`],[`Sıfıra bölme → None`,`assert bol(3, 0) is None`]]}),e({id:`tah-fonk-return`,title:`İki çağrı`,unit:`p-fonk`,grades:[7,8],outcome:`Fonksiyon çağrılarının döndürdüğü değerlerle ifadeyi hesaplar.`,minutes:3,summary:`f(3) + f(1) kaç?`,hint:`f(3) 6 döndürür.`,code:`def f(x):
    return x * 2

print(f(3) + f(1))
`,choices:[`8`,`6`,`7`,`4`]}),e({id:`tah-fonk-kapsam`,title:`İçerideki x`,unit:`p-fonk`,grades:[9,10],outcome:`Fonksiyon içindeki yerel değişkenin dışarıdakini değiştirmediğini bilir.`,minutes:4,summary:`Hangi x değişti?`,hint:`Fonksiyonun içindeki x yalnızca orada yaşar.`,code:`x = 5

def degistir():
    x = 10
    return x

print(degistir(), x)
`,choices:[`10 10`,`5 5`,`10 5`,`5 10`]}),n({id:`hata-return-yok`,title:`Kayıp sonuç`,unit:`p-fonk`,grades:[7,8],outcome:`return yazılmayan fonksiyonun None döndürdüğünü fark eder.`,minutes:4,summary:`Fonksiyon hesaplıyor ama sonucu vermiyor.`,instructions:`carp(a, b) çarpımı döndürmeli.
Ama carp(3, 4) None veriyor. Düzelt.`,hint:`Hesaplanan değeri dışarı göndermek için return gerekir.`,starter:`def carp(a, b):
    sonuc = a * b

print(carp(3, 4))
`,tests:[[`carp(3, 4) 12`,`assert carp(3, 4) == 12`],[`carp(0, 9) 0`,`assert carp(0, 9) == 0`]]}),n({id:`hata-islem-onceligi`,title:`Yanlış ortalama`,unit:`p-fonk`,grades:[9,10],outcome:`İşlem önceliğinden doğan hatayı parantezle düzeltir.`,minutes:4,summary:`İki sayının ortalaması yanlış çıkıyor.`,instructions:`ortalama(a, b) iki sayının ortalamasını döndürmeli.
ortalama(4, 6) 5 yerine 7.0 veriyor. Neden?`,hint:`Bölme toplamadan önce yapılır.`,starter:`def ortalama(a, b):
    return a + b / 2
`,tests:[[`ortalama(4, 6) 5`,`assert ortalama(4, 6) == 5`],[`ortalama(1, 2) 1.5`,`assert ortalama(1, 2) == 1.5`]]})];export{r as TASKS};