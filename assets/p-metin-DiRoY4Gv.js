import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-sesli-harf`,title:`Sesli harf sayacı`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-metin`,outcome:`String üzerinde döngü kurar, karakterleri koşula göre sayar.`,minutes:15,summary:`Bir kelimedeki sesli harfleri say.`,instructions:`Kampüs radyosu kelime oyunu yapıyor.
sesli_say(metin) fonksiyonu metindeki sesli harf sayısını döndürsün.
Sesli harfler: a e ı i o ö u ü
Büyük harfler de sayılsın (metin.lower() işine yarar).`,hint:`for harf in metin.lower(): if harf in "aeıioöuü": sayac += 1`,starter:`def sesli_say(metin):
    sayac = 0
    # her harfe bak
    return sayac


print(sesli_say("kampüs"))
`,tests:[{name:`sesli_say("kampüs") 2 vermeli`,code:`assert sesli_say("kampüs") == 2, "kampüs içinde a ve ü var: 2."`},{name:`Büyük harfler de sayılmalı`,code:`assert sesli_say("ROBOT") == 2, "ROBOT içinde iki O var. lower() kullandın mı?"`},{name:`Boş metin 0 vermeli`,code:`assert sesli_say("") == 0, "Boş metinde sesli harf yok."`},{name:`Türkçe harfler sayılmalı`,code:`assert sesli_say("gökyüzü") == 3, "ö ve ü de sesli harf: gökyüzü içinde 3 tane var."`}],xp:45,bits:22},{id:`py-kelime-sayaci`,title:`Duyuru kelime sayacı`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-metin`,outcome:`split ile metni kelimelere ayırır; kelimeler üzerinde döngüyle en uzun kelimeyi bulur.`,minutes:15,summary:`Duyurudaki kelimeleri say, en uzununu bul.`,instructions:`Okul panosundaki duyurular kısa olmalı.
1) kelime_say(metin): metindeki kelime sayısını döndürsün.
2) en_uzun(metin): en uzun kelimeyi döndürsün; eşitlikte İLK görüleni seç.
Kelimeler boşluklarla ayrılır; fazladan boşluk olabilir.
Metin boşsa kelime_say 0, en_uzun "" döndürsün.`,hint:`metin.split() kelime listesini verir ve fazla boşlukları yok sayar. Eşitlikte ilkini korumak için > kullan.`,starter:`def kelime_say(metin):
    return 0


def en_uzun(metin):
    return ""


print(kelime_say("Bilim fuarı yarın başlıyor"))
`,tests:[{name:`Dört kelimeli duyuru`,code:`assert kelime_say("Bilim fuarı yarın başlıyor") == 4, "Bu duyuruda 4 kelime var."`},{name:`Fazla boşluklar sayılmamalı`,code:`assert kelime_say("  Kantin   bugün kapalı ") == 3, "Fazla boşluklar kelime değildir. split() parametresiz kullan."`},{name:`En uzun kelime bulunmalı`,code:`assert en_uzun("Kod yazmak çok eğlenceli") == "eğlenceli", "En uzun kelime eğlenceli."`},{name:`Eşitlikte ilk kelime seçilmeli`,code:`assert en_uzun("kedi köpek balık") == "köpek", "köpek ve balık eşit uzunlukta; ilk görülen köpek."`},{name:`Boş metin`,code:`assert kelime_say("") == 0 and en_uzun("") == "", "Boş metinde kelime yok."`}],xp:50,bits:25},{id:`py-kulup-kisaltmasi`,title:`Kulüp kısaltması`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-metin`,outcome:`Metni kelimelere ayırır, karakterlere indeksle erişir ve parçaları birleştirerek yeni metin üretir.`,minutes:12,summary:`Kulüp adından baş harf kısaltması üret.`,instructions:`Kulüp rozetlerine kısaltma basılacak.
kisalt(ad) fonksiyonu her kelimenin ilk harfini BÜYÜK harf olarak birleştirip döndürsün.
Örnek: "Bilim Fuarı Kulübü" → "BFK"
Kelimeler arasında fazladan boşluk olabilir.`,hint:`for kelime in ad.split(): sonuc += kelime[0].upper()`,starter:`def kisalt(ad):
    sonuc = ""
    # her kelimenin ilk harfi
    return sonuc


print(kisalt("Bilim Fuarı Kulübü"))
`,tests:[{name:`"Bilim Fuarı Kulübü" → "BFK"`,code:`assert kisalt("Bilim Fuarı Kulübü") == "BFK", f"BFK bekliyordum, {kisalt('Bilim Fuarı Kulübü')} geldi."`},{name:`Küçük harfli ad büyütülmeli`,code:`assert kisalt("genç yazarlar topluluğu") == "GYT", "Baş harfleri upper() ile büyüt."`},{name:`Fazla boşluklar sorun olmamalı`,code:`assert kisalt("  Robot   Takımı ") == "RT", "split() fazla boşlukları atlar."`}],xp:44,bits:22},{id:`py-sifre-kontrol`,title:`Güçlü şifre`,stage:`lise`,grades:[9,10,11],kind:`python`,unit:`p-metin`,outcome:`String metotlarıyla (isdigit, isupper) karakterleri sınıflandırır ve birden çok kuralı birlikte denetler.`,minutes:15,summary:`Bir şifrenin güçlü olup olmadığını denetle.`,instructions:`Okul hesabı şifresi şu üç kuralın HEPSİNE uymalı:
- en az 8 karakter
- en az bir rakam
- en az bir büyük harf
guclu_mu(sifre) uyuyorsa True, uymuyorsa False döndürsün.
(Bu bir alıştırma; gerçek şifreni hiçbir yere yazma.)`,hint:`Karakterlere tek tek bak: k.isdigit() ve k.isupper() işine yarar. any() da kullanabilirsin.`,starter:`def guclu_mu(sifre):
    # üç kuralı denetle
    return len(sifre) >= 8


print(guclu_mu("Kampus2027"))
`,tests:[{name:`"Kampus2027" güçlü`,code:`assert guclu_mu("Kampus2027") is True, "8+ karakter, rakam ve büyük harf var: True olmalı."`},{name:`Büyük harf yoksa güçsüz`,code:`assert guclu_mu("kampus2027") is False, "Büyük harf yok; False olmalı."`},{name:`Kısa şifre güçsüz`,code:`assert guclu_mu("Kamp123") is False, "7 karakter yetmez; False olmalı."`},{name:`Rakam yoksa güçsüz`,code:`assert guclu_mu("KAMPUSOKULU") is False, "Rakam yok; False olmalı."`}],xp:50,bits:25},{id:`py-gizli-mesaj`,title:`Gizli mesaj`,stage:`lise`,grades:[9,10,11],kind:`python`,unit:`p-metin`,outcome:`String dilimleme ya da döngüyle metni ters çevirir ve karşılaştırır.`,minutes:12,summary:`Ters yazılmış mesajları çöz.`,instructions:`Yazılım kulübü mesajları ters yazıyor.
1) ters_cevir(metin) metni tersine çevirsin.
2) aynen_mi(metin) metin tersten de aynı okunuyorsa True döndürsün.`,hint:`metin[::-1] bir metni ters çevirir.`,starter:`def ters_cevir(metin):
    # metni ters çevir
    return metin


def aynen_mi(metin):
    # ters_cevir kullanarak karşılaştır
    return False


print(ters_cevir("tibrof"))
`,tests:[{name:`ters_cevir("kod") "dok" vermeli`,code:`assert ters_cevir("kod") == "dok", "kod tersten dok olmalı."`},{name:`ters_cevir("") boş metin vermeli`,code:`assert ters_cevir("") == "", "Boş metnin tersi de boş."`},{name:`aynen_mi("kazak") True vermeli`,code:`assert aynen_mi("kazak") is True, "kazak tersten de kazak. True döndürmeli."`},{name:`aynen_mi("robot") False vermeli`,code:`assert aynen_mi("robot") is False, "robot tersten tobor; False döndürmeli."`}],xp:40,bits:20},{id:`py-sezar-sifresi`,title:`Kulübün gizli alfabesi`,stage:`lise`,grades:[10,11],kind:`python`,unit:`p-metin`,outcome:`Karakterleri alfabedeki konumlarına göre kaydırır; mod (%) ile başa sarmayı uygular.`,minutes:20,summary:`Türk alfabesiyle kaydırmalı şifre yaz.`,instructions:`Yazılım kulübü mesajlarını kaydırmalı şifreyle gönderiyor.
sifrele(metin, kaydir): ALFABE içindeki her harfi kaydir kadar ileri kaydırsın.
Alfabenin sonuna gelince başa dönsün ("z" bir ileri → "a").
ALFABE'de olmayan karakterler (boşluk, noktalama) aynen kalsın.
kaydir negatifse geri kaydırsın. Metin küçük harflidir.`,hint:`yeni = (ALFABE.index(harf) + kaydir) % len(ALFABE), sonra ALFABE[yeni]`,starter:`ALFABE = "abcçdefgğhıijklmnoöprsştuüvyz"


def sifrele(metin, kaydir):
    sonuc = ""
    # her karakteri kaydır
    return metin


print(sifrele("kod", 1))
`,tests:[{name:`sifrele("abc", 1) "bcç" vermeli`,code:`assert sifrele("abc", 1) == "bcç", "Türk alfabesinde c'den sonra ç gelir."`},{name:`Sondan başa sarmalı`,code:`assert sifrele("z", 1) == "a", "z'den sonra başa dön: % len(ALFABE) kullan."`},{name:`Boşluk ve noktalama aynen kalmalı`,code:`assert sifrele("ab cd!", 2) == "cç df!", "Alfabede olmayan karakterlere dokunma."`},{name:`Geri kaydırma şifreyi çözmeli`,code:`assert sifrele(sifrele("bilim fuarı", 5), -5) == "bilim fuarı", "Negatif kaydırma geri almalı."`}],xp:60,bits:30},t({id:`py-bas-harfler`,title:`Kulüp rozeti`,unit:`p-metin`,grades:[7,8],outcome:`split ile kelimelere ayırır; her kelimenin ilk harfini alıp büyütür.`,minutes:8,summary:`Kelimelerin baş harflerinden rozet yaz.`,instructions:`bas_harfler(metin) fonksiyonu her kelimenin ilk harfini BÜYÜK harfle birleştirip döndürsün.
Örnek: "yapay zeka kulubu" → "YZK"`,hint:`for kelime in metin.split(): ile dön; kelime[0].upper() ilk harfi büyütür.`,starter:`def bas_harfler(metin):
    sonuc = ""
    return sonuc
`,tests:[[`"yapay zeka kulubu" → "YZK"`,`assert bas_harfler("yapay zeka kulubu") == "YZK"`],[`"robot takımı" → "RT"`,`assert bas_harfler("robot takımı") == "RT"`],[`Fazla boşluk sorun olmamalı`,`assert bas_harfler("  kod   lab ") == "KL"`]]}),t({id:`py-palindrom`,title:`Tersten de aynı`,unit:`p-metin`,grades:[9,10],outcome:`Dilimleme ([::-1]) ve lower() ile metni ters çevirip karşılaştırır.`,minutes:8,summary:`Kelime tersten okununca aynı mı?`,instructions:`palindrom_mu(kelime) fonksiyonu kelime tersten de aynı okunuyorsa True döndürsün.
Büyük-küçük harf farkı önemsenmesin: "Kabak" da palindromdur.`,hint:`k = kelime.lower() sonra k == k[::-1]`,starter:`def palindrom_mu(kelime):
    pass
`,tests:[[`"kayak" True`,`assert palindrom_mu("kayak") is True`],[`"Kabak" True`,`assert palindrom_mu("Kabak") is True, "Büyük harfi küçült."`],[`"robot" False`,`assert palindrom_mu("robot") is False`]]}),t({id:`py-harf-sayaci`,title:`Harf sayacı`,unit:`p-metin`,grades:[9,10],outcome:`Metin üzerinde döngüyle bir karakteri büyük-küçük harf ayırmadan sayar.`,minutes:8,summary:`Bir harfin metinde kaç kez geçtiğini say.`,instructions:`harf_sayisi(metin, harf) fonksiyonu harfin metinde kaç kez geçtiğini döndürsün.
Büyük ve küçük harf aynı sayılsın. count() kullanmadan döngüyle yaz.`,hint:`İkisini de lower() ile küçült, sonra her karakteri karşılaştır.`,starter:`def harf_sayisi(metin, harf):
    sayi = 0
    return sayi
`,tests:[[`"Ankara" içinde "a" → 3`,`assert harf_sayisi("Ankara", "a") == 3`],[`"Kod Kulübü" içinde "K" → 2`,`assert harf_sayisi("Kod Kulübü", "K") == 2`],[`Hiç yoksa 0`,`assert harf_sayisi("robot", "z") == 0`]]}),t({id:`py-numara-maskele`,title:`Gizli numara`,unit:`p-metin`,grades:[9,10,11],outcome:`Dilimleme ve metin tekrarı ile kişisel veriyi maskeleyen bir fonksiyon yazar.`,minutes:8,summary:`Numaranın son dört hanesi dışını gizle.`,instructions:`Kişisel veriler ekranda açık görünmemeli.
maskele(no) fonksiyonu son 4 karakter dışındaki tüm karakterleri * yapsın.
Örnek: "5551234567" → "******4567"
4 ya da daha kısa metin olduğu gibi kalsın.`,hint:`"*" * (len(no) - 4) + no[-4:]`,starter:`def maskele(no):
    return no
`,tests:[[`"5551234567" → "******4567"`,`assert maskele("5551234567") == "******4567"`],[`"12345" → "*2345"`,`assert maskele("12345") == "*2345"`],[`"123" olduğu gibi`,`assert maskele("123") == "123"`]]}),e({id:`tah-metin-dilim`,title:`Kampüs dilimleri`,unit:`p-metin`,grades:[9,10],outcome:`Metin dilimleme ve ters çevirme sonucunu hesaplar.`,minutes:4,summary:`Dilimler ne yazar?`,hint:`s[1:4] indeks 1, 2, 3'ü alır. s[::-1] metni ters çevirir.`,code:`s = "KAMPUS"
print(s[1:4], s[::-1])
`,choices:[`KAM SUPMAK`,`AMP SUPMAK`,`AMPU SUPMAK`,`AMP KAMPUS`]}),e({id:`tah-metin-len`,title:`Boşluk da sayılır`,unit:`p-metin`,grades:[7,8],outcome:`len() fonksiyonunun boşluk dahil tüm karakterleri saydığını bilir.`,minutes:3,summary:`Uzunluk ve sayım.`,hint:`Boşluk da bir karakterdir.`,code:`s = "kod lab"
print(len(s), s.count("a"))
`,choices:[`6 1`,`6 2`,`7 2`,`7 1`]}),n({id:`hata-metin-sayi`,title:`Metin artı sayı`,unit:`p-metin`,grades:[7,8],outcome:`TypeError hatasını okuyup int() ile tür dönüşümü yapar.`,minutes:4,summary:`Gelecek yılki yaşı hesaplanamıyor.`,instructions:`Program gelecek yılki yaşı hesaplamalı ama TypeError veriyor.
yas değişkeni metin olarak geliyor. Hesap doğru yapılsın.`,hint:`int(yas) metni sayıya çevirir.`,starter:`yas = "12"
gelecek_yil = yas + 1
print(gelecek_yil)
`,tests:[[`gelecek_yil 13 olmalı`,`assert gelecek_yil == 13, f"{gelecek_yil!r} buldum."`]]}),n({id:`hata-sesli-buyuk`,title:`Büyük harfli sesliler`,unit:`p-metin`,grades:[9,10],outcome:`Büyük-küçük harf duyarlılığından doğan mantık hatasını düzeltir.`,minutes:5,summary:`Büyük harfle başlayan kelimede eksik sayıyor.`,instructions:`sesli_say(metin) sesli harfleri saymalı.
"Ada" için 2 yerine 1 buluyor. Neden? Düzelt.`,hint:`"A" harfi "aeıioöuü" içinde mi?`,starter:`def sesli_say(metin):
    sayi = 0
    for h in metin:
        if h in "aeıioöuü":
            sayi = sayi + 1
    return sayi
`,tests:[[`"Ada" → 2`,`assert sesli_say("Ada") == 2`],[`"robot" → 2`,`assert sesli_say("robot") == 2`],[`"ODA" → 2`,`assert sesli_say("ODA") == 2`]]})];export{r as TASKS};