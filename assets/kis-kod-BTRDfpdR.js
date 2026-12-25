import{i as e,n as t,r as n,t as r}from"./_yap-Dr95157s.js";var i=`kis-kod`,a=[t({id:`kart-kis-kar-tanesi`,title:`Kar tanesi topla`,unit:i,grades:[2,3],outcome:`Aynı adımı tekrarlamak için tekrar yapısını kullanır.`,minutes:6,summary:`İki kar tanesini topla, kızağa ulaş.`,instructions:`Yolda iki kar tanesi (mücevher) var.
Robot 5 kare ilerleyip kızağa (bayrağa) ulaşacak.
Yalnızca 4 kart yerin var: tekrar kartlarını kullan.`,hint:`5 adım = "Tekrar 2 + İleri" ve "Tekrar 3 + İleri".`,puzzle:{size:6,start:{x:0,y:3,dir:`D`},goal:{x:5,y:3},walls:[],gems:[{x:2,y:3},{x:4,y:3}],maxCards:4,allowed:[`ileri`,`tekrar2`,`tekrar3`]}}),t({id:`kart-kis-kardan-adam`,title:`Kardan adamın havucu`,unit:i,grades:[2,3],outcome:`Tekrar yapısını yön değiştirme komutuyla birlikte kullanır.`,minutes:7,summary:`Havucu al, kardan adama götür.`,instructions:`Robot yukarı bakıyor.
Dört kare yukarıda bir havuç (mücevher) var.
Havucu al, sonra sağa dön ve dört kare yürüyüp kardan adama (bayrağa) ulaş.
Yalnızca 6 kart yerin var!`,hint:`"Tekrar 4" kartı sonraki kartı dört kez çalıştırır.`,puzzle:{size:6,start:{x:0,y:5,dir:`K`},goal:{x:4,y:1},walls:[{x:1,y:4}],gems:[{x:0,y:1}],maxCards:6,allowed:[`ileri`,`sag`,`tekrar2`,`tekrar4`]}}),t({id:`kart-kis-hediye-merdiven`,title:`Hediye merdiveni`,unit:i,grades:[3,4],outcome:`Tekrar eden adım grubunu fonksiyon olarak tanımlar ve çağırır.`,minutes:9,summary:`Basamaklardaki hediyeleri fonksiyonla topla.`,instructions:`Hediyeler merdiven gibi dizilmiş.
Her basamak aynı: ileri, sola dön, ileri, sağa dön.
Bu dört kartı fonksiyon şeridine koy.
Ana programda yalnızca 4 kart yerin var.`,hint:`Fonksiyon: İleri, Sol, İleri, Sağ. Ana program: Fonk kartı 4 kez.`,puzzle:{size:6,start:{x:0,y:5,dir:`D`},goal:{x:4,y:1},walls:[],gems:[{x:1,y:4},{x:2,y:3},{x:3,y:2}],maxCards:4,allowed:[`ileri`,`sol`,`sag`,`fonk`],funcMax:4}}),t({id:`kart-kis-yilbasi-agaci`,title:`Yılbaşı ağacı süsleri`,unit:i,grades:[4],outcome:`Fonksiyonu tekrar yapısıyla birlikte kullanarak programı kısaltır.`,minutes:10,summary:`Ağacın süslerini toplayıp yıldıza ulaş.`,instructions:`Robot ağacın dibinde. Yıldız (bayrak) en tepede.
Her basamak: iki kare ileri, sola dön, iki kare ileri, sağa dön.
Yolda iki süs (mücevher) var.
Ana programda yalnızca 3 kart yerin var!`,hint:`Basamağı fonksiyona koy. Ana programda "Tekrar 2" kartı da işine yarar.`,puzzle:{size:7,start:{x:0,y:6,dir:`D`},goal:{x:6,y:0},walls:[{x:1,y:5},{x:3,y:3},{x:5,y:1}],gems:[{x:2,y:4},{x:4,y:2}],maxCards:3,allowed:[`ileri`,`sol`,`sag`,`tekrar2`,`fonk`],funcMax:6}}),n({id:`py-kis-kar-deseni`,title:`Kar tanesi deseni`,unit:i,grades:[5,6],outcome:`for döngüsü ve range ile döngü değişkenine bağlı bir desen üretir.`,minutes:10,summary:`Yıldızlarla büyüyüp küçülen bir desen çiz.`,instructions:`boy = 4 iken şu deseni yazdır:
*
**
***
****
***
**
*
Önce 1'den boy'a kadar artan, sonra boy - 1'den 1'e azalan satırlar.
boy değişirse desen de değişmeli: sayıları elle yazma.`,hint:`for i in range(1, boy + 1): print("*" * i) — azalan kısım için range(boy - 1, 0, -1).`,starter:`boy = 4

for i in range(1, 2):  # aralığı değiştir
    print("*" * i)

# azalan kısmı ekle
`,tests:[[`Desen 7 satır olmalı`,`satirlar = __cikti__.strip().splitlines()
assert len(satirlar) == 7, f"boy = 4 iken 7 satır bekliyordum, {len(satirlar)} satır var."`],[`Satırlar 1-2-3-4-3-2-1 yıldız`,`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert [len(s) for s in satirlar] == [1, 2, 3, 4, 3, 2, 1] and all(set(s) == {"*"} for s in satirlar), "Yıldız sayıları 1, 2, 3, 4, 3, 2, 1 olmalı."`]]}),n({id:`py-kis-yilbasi-sayim`,title:`Yılbaşı geri sayımı`,unit:i,grades:[6,7],outcome:`Koşul sağlandığı sürece çalışan while döngüsü yazar ve döngü değişkenini günceller.`,minutes:10,summary:`while ile 10'dan 1'e say, sonra kutla.`,instructions:`Gece yarısına az kaldı!
while döngüsüyle baslangic değerinden 1'e kadar geriye say (her sayı ayrı satırda).
Döngü bitince Mutlu yıllar! yazdır.
baslangic değişirse sayım da değişmeli.`,hint:`while sayi > 0: print(sayi) ve sayi = sayi - 1. Değişkeni azaltmayı unutma, yoksa döngü bitmez!`,starter:`baslangic = 10
sayi = baslangic

# while döngüsünü yaz

print("Mutlu yıllar!")
`,tests:[[`10'dan 1'e sayılar`,`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar[:10] == [str(i) for i in range(10, 0, -1)], "İlk on satır 10, 9, …, 1 olmalı."`],[`Son satır "Mutlu yıllar!"`,`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert len(satirlar) == 11 and satirlar[-1] == "Mutlu yıllar!", "Toplam 11 satır olmalı ve sonuncusu Mutlu yıllar! olmalı."`]]}),n({id:`py-kis-hediye-paketleme`,title:`Hediye paketleme`,unit:i,grades:[6,7,8],outcome:`Bir listeyi dolaşarak yeni bir liste oluşturur ve eleman sayısını hesaplar.`,minutes:12,summary:`Her hediyeye etiket yaz, paketleri say.`,instructions:`hediyeler listesindeki her hediye için "Paket: <hediye>" metnini paketler listesine ekle.
Uzunluğu 5 harften fazla olan hediyeler büyük kutuya girer: bunları buyuk_kutu sayacında say.
Sonra paketler listesini ve buyuk_kutu sayısını yazdır.`,hint:`for h in hediyeler: paketler.append("Paket: " + h); if len(h) > 5: buyuk_kutu += 1`,starter:`hediyeler = ["kalem", "kitap", "top", "eldiven", "atkı", "termos"]
paketler = []
buyuk_kutu = 0

# hediyeleri paketle

print(paketler)
print(buyuk_kutu)
`,tests:[[`Paketler listesi`,`assert paketler == ["Paket: kalem", "Paket: kitap", "Paket: top", "Paket: eldiven", "Paket: atkı", "Paket: termos"], f"Gelen: {paketler}"`],[`Büyük kutu sayısı 2`,`assert buyuk_kutu == 2, f"5 harften uzun 2 hediye var, sayaç {buyuk_kutu}."`]]}),e({id:`tah-kis-kar-birikimi`,title:`Kar birikimi`,unit:i,grades:[5,6,7],outcome:`Döngü içinde biriktirici değişkenin değerini adım adım izler.`,minutes:4,summary:`Üç günde kaç santim kar birikti?`,hint:`Her turda gun * 2 eklenir: 1. gün 2, 2. gün 4, 3. gün 6.`,code:`kar = 0
for gun in range(1, 4):
    kar = kar + gun * 2
print(kar)
`,choices:[`6`,`12`,`8`,`24`]}),r({id:`hata-kis-tatil-sayaci`,title:`Tatil sayacı bir fazla`,unit:i,grades:[7,8],outcome:`while döngüsünün koşulundaki sınır hatasını bulur ve düzeltir.`,minutes:8,summary:`Sayaç 0'ı da yazıyor: düzelt.`,instructions:`Bu program yarıyıl tatiline kalan günleri 5'ten 1'e saymalı, sonra Tatil başladı! yazmalı.
Ama 0'ı da yazıyor. Hatayı bul ve düzelt.`,hint:`Koşulda >= yerine > kullan.`,starter:`gun = 5
while gun >= 0:
    print(gun)
    gun = gun - 1
print("Tatil başladı!")
`,tests:[[`5'ten 1'e sayar`,`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar[:-1] == ["5", "4", "3", "2", "1"], "Sayılar 5, 4, 3, 2, 1 olmalı; 0 yazılmamalı."`],[`Son satır "Tatil başladı!"`,`satirlar = [s.strip() for s in __cikti__.strip().splitlines()]
assert satirlar[-1] == "Tatil başladı!", "Son satır Tatil başladı! olmalı."`]]}),n({id:`py-kis-havai-fisek`,title:`Havai fişek gösterisi`,unit:i,grades:[9,10],outcome:`random modülüyle tohumlu ve sınırlı (aralık, en çok sayı) rastgele veri üretir.`,minutes:12,summary:`Rastgele renk ve yükseklikte en çok 10 fişek.`,instructions:`havai_fisek(n, tohum) önce random.seed(tohum) çağırsın.
Sonra her fişek için sırayla random.choice(RENKLER) ile bir renk ve random.randint(50, 120) ile bir yükseklik seçsin.
(renk, yukseklik) çiftlerinden oluşan bir liste döndürsün.
Güvenlik kuralı: en çok 10 fişek atılır; n 10'dan büyükse 10, negatifse 0 fişek.`,hint:`adet = max(0, min(n, 10)); for _ in range(adet): ...append((random.choice(RENKLER), random.randint(50, 120)))`,starter:`import random

RENKLER = ["kırmızı", "altın", "mavi", "yeşil", "mor"]

def havai_fisek(n, tohum):
    return []
`,tests:[[`3 fişek, aralıkta`,`f = havai_fisek(3, 1)
assert len(f) == 3 and all(r in RENKLER and 50 <= y <= 120 for r, y in f), f"Gelen: {f}"`],[`En çok 10 fişek; negatifte 0`,`assert len(havai_fisek(25, 2)) == 10 and havai_fisek(-4, 2) == []`],[`Tohumlu sonuç beklenenle aynı`,`import random as _r
_r.seed(7)
_b = [(_r.choice(RENKLER), _r.randint(50, 120)) for _ in range(4)]
assert havai_fisek(4, 7) == _b, "Önce random.seed(tohum); her fişekte önce choice, sonra randint."`]]}),n({id:`py-kis-kalan-sure`,title:`Yılbaşına kalan süre`,unit:i,grades:[9,10],outcome:`Tam bölme ve kalan işlemleriyle saniyeyi gün, saat, dakika ve saniyeye ayıran fonksiyon yazar.`,minutes:10,summary:`Saniyeyi (gün, saat, dakika, saniye) yap.`,instructions:`kalan_sure(toplam) toplam saniyeyi (gün, saat, dakika, saniye) demeti olarak döndürsün.
Örnek: kalan_sure(90061) → (1, 1, 1, 1).`,hint:`gun, kalan = divmod(toplam, 86400); sonra 3600 ve 60 ile aynı işlemi tekrarla.`,starter:`def kalan_sure(toplam):
    return (0, 0, 0, toplam)
`,tests:[[`kalan_sure(90061)`,`assert kalan_sure(90061) == (1, 1, 1, 1), f"Gelen: {kalan_sure(90061)}"`],[`kalan_sure(3725)`,`assert kalan_sure(3725) == (0, 1, 2, 5), f"Gelen: {kalan_sure(3725)}"`]]}),n({id:`py-kis-kar-serisi`,title:`En uzun karlı seri`,unit:i,grades:[9,10,11],outcome:`Liste üzerinde dolaşırken ardışık koşulu sağlayan en uzun diziyi bulur.`,minutes:12,summary:`Üst üste kaç gün kar yağdı?`,instructions:`yagis listesinde her gün yağan kar (cm) var; 0 kar yağmadı demek.
en_uzun_seri(yagis) üst üste kar yağan (0'dan büyük) en uzun gün sayısını döndürsün.
Boş liste için 0.`,hint:`Bir sayaç tut: kar yağdıysa artır, yağmadıysa sıfırla; her adımda en büyüğü güncelle.`,starter:`def en_uzun_seri(yagis):
    return 0
`,tests:[[`Örnek ay`,`assert en_uzun_seri([0, 2, 3, 0, 1, 1, 1, 0]) == 3`],[`Boş liste ve hiç kar yok`,`assert en_uzun_seri([]) == 0 and en_uzun_seri([0, 0]) == 0`]]}),n({id:`py-kis-dallanma`,title:`Kar tanesi dallanması`,unit:i,grades:[10,11,12],outcome:`Kendini çağıran (özyinelemeli) bir fonksiyonla büyüyen bir yapıyı sayar.`,minutes:12,summary:`Her dal üç yeni dala ayrılır: kaç dal var?`,instructions:`Bir kar tanesi kolu her seviyede ucundan üç yeni dala ayrılıyor.
dallar(0) = 1 ve dallar(n) = 1 + 3 * dallar(n - 1).
dallar(n) fonksiyonunu özyinelemeli (kendini çağıran) yaz.`,hint:`if n == 0: return 1 — değilse return 1 + 3 * dallar(n - 1).`,starter:`def dallar(n):
    return 1
`,tests:[[`dallar(1) ve dallar(2)`,`assert dallar(1) == 4 and dallar(2) == 13, f"dallar(1)={dallar(1)}, dallar(2)={dallar(2)}"`],[`dallar(0)`,`assert dallar(0) == 1`]]}),n({id:`py-kis-hediye-cekilisi`,title:`Yılbaşı hediye çekilişi`,unit:i,grades:[10,11,12],outcome:`Sözlük ve küme kullanarak bir eşleştirmenin kurallara uygunluğunu denetler.`,minutes:14,summary:`Çekiliş kurallara uygun mu?`,instructions:`cekilis sözlüğünde her anahtar hediye veren, değeri hediye alan kişi.
gecerli(cekilis) şu kuralların hepsi sağlanırsa True döndürsün:
- kimse kendine hediye vermez,
- herkes tam bir hediye alır (alanlar, verenlerle aynı kişiler ve tekrar yok).`,hint:`set(cekilis.values()) == set(cekilis) ve len(set(cekilis.values())) == len(cekilis); kendine verme için her k, v çiftine bak.`,starter:`def gecerli(cekilis):
    return True
`,tests:[[`Döngüsel çekiliş geçerli`,`assert gecerli({"Ada": "Can", "Can": "Ece", "Ece": "Ada"}) is True`],[`Kendine hediye geçersiz`,`assert gecerli({"Ada": "Ada", "Can": "Ece", "Ece": "Can"}) is False`],[`İki kez hediye alan geçersiz`,`assert gecerli({"Ada": "Can", "Can": "Ada", "Ece": "Can"}) is False`]]})];export{a as TASKS};