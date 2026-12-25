import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-kafe-siparis`,title:`Kafe kasası`,stage:`lise`,grades:[9,10,11],kind:`python`,unit:`p-veri`,outcome:`Sözlükten anahtarla değer okur ve döngüyle toplam hesaplar.`,minutes:15,summary:`Siparişin toplam tutarını sözlükten hesapla.`,instructions:`menu sözlüğü ürünlerin Bit fiyatlarını tutuyor.
hesap(siparis) fonksiyonu, ürün adlarından oluşan listenin toplam fiyatını döndürsün.
Aynı ürün birden çok kez olabilir.`,hint:`for urun in siparis: toplam += menu[urun]`,starter:`menu = {"tost": 12, "limonata": 8, "kurabiye": 5, "meyve": 6}


def hesap(siparis):
    toplam = 0
    # her ürünün fiyatını ekle
    return toplam


print(hesap(["tost", "limonata"]))
`,tests:[{name:`hesap(["tost", "limonata"]) 20 vermeli`,code:`assert hesap(["tost", "limonata"]) == 20, "12 + 8 = 20 olmalı."`},{name:`Boş sipariş 0 vermeli`,code:`assert hesap([]) == 0, "Boş siparişin tutarı 0."`},{name:`Tekrarlanan ürünler sayılmalı`,code:`assert hesap(["kurabiye", "kurabiye", "tost"]) == 22, "İki kurabiye + bir tost = 22."`}],xp:45,bits:22},{id:`py-kantin-stok`,title:`Kantin stoku`,stage:`lise`,grades:[10,11],kind:`python`,unit:`p-veri`,outcome:`Sözlükte anahtar varlığını denetler ve değerleri koşula bağlı olarak günceller.`,minutes:15,summary:`Satış yap, stoğu güncelle.`,instructions:`Kantin stoku bir sözlükte tutuluyor: {"tost": 5, "ayran": 10}
sat(stok, urun, adet) fonksiyonu:
- ürün stokta varsa VE yeterli adet varsa stoktan düşsün ve True döndürsün
- değilse stoğa dokunmadan False döndürsün.`,hint:`if urun in stok and stok[urun] >= adet: ile başla; stok[urun] -= adet ile düş.`,starter:`def sat(stok, urun, adet):
    # koşulu denetle, stoğu güncelle
    return False


stok = {"tost": 5, "ayran": 10}
print(sat(stok, "tost", 2), stok)
`,tests:[{name:`Yeterli stokla satış yapılmalı`,code:`s = {"tost": 5}
assert sat(s, "tost", 2) is True and s["tost"] == 3, f"True dönmeli ve tost 3 kalmalı; stok: {s}"`},{name:`Yetersiz stokta satış olmamalı`,code:`s = {"tost": 1}
assert sat(s, "tost", 2) is False and s == {"tost": 1}, "Stok yetmiyorsa False dön ve stoğa dokunma."`},{name:`Olmayan ürün satılamaz`,code:`s = {"ayran": 3}
assert sat(s, "simit", 1) is False and s == {"ayran": 3}, "Sözlükte olmayan ürün için False dön; yeni anahtar ekleme."`},{name:`Stoğun tamamı satılabilir`,code:`s = {"ayran": 4}
assert sat(s, "ayran", 4) is True and s["ayran"] == 0, "Tam 4 tane varsa 4 tane satılabilir: >= kullan."`}],xp:50,bits:25},{id:`py-logo-oylamasi`,title:`Logo oylaması`,stage:`lise`,grades:[10,11,12],kind:`python`,unit:`p-veri`,outcome:`Sözlükle frekans sayımı yapar.`,minutes:18,summary:`Kulüp logosu oylarını say.`,instructions:`Yazılım kulübü yeni logo rengini oyluyor.
say(oylar) fonksiyonu her rengin kaç oy aldığını sözlük olarak döndürsün.
Örnek: say(["mavi", "yeşil", "mavi"]) → {"mavi": 2, "yeşil": 1}`,hint:`sayim.get(renk, 0) + 1 ile sayacı artırabilirsin.`,starter:`def say(oylar):
    sayim = {}
    # her oyu say
    return sayim


print(say(["mavi", "yeşil", "mavi"]))
`,tests:[{name:`Örnek oylar doğru sayılmalı`,code:`assert say(["mavi", "yeşil", "mavi"]) == {"mavi": 2, "yeşil": 1}, "mavi 2, yeşil 1 oy almalı."`},{name:`Boş liste boş sözlük vermeli`,code:`assert say([]) == {}, "Hiç oy yoksa boş sözlük döndür."`},{name:`Tek renk çok oy`,code:`assert say(["mor"] * 4) == {"mor": 4}, "4 mor oy, mor: 4 olmalı."`}],xp:55,bits:28},{id:`py-sera-raporu`,title:`Sera sıcaklık raporu`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-veri`,outcome:`Liste üzerinde toplam, ortalama ve eşik aşımı sayımı yapan bir rapor fonksiyonu yazar.`,minutes:25,summary:`Akıllı seranın sıcaklık özetini çıkar.`,instructions:`Kampüs serasındaki sensör gün boyu sıcaklık ölçtü.
rapor(olcumler) fonksiyonu şu sözlüğü döndürsün:
{"ortalama": ..., "en_dusuk": ..., "sicak_saat": ...}
- ortalama: bir ondalığa yuvarlanmış ortalama (round(x, 1))
- en_dusuk: en küçük ölçüm
- sicak_saat: 30 derecenin ÜSTÜNDEKİ ölçüm sayısı`,hint:`sum(olcumler) / len(olcumler) ortalamayı verir; sayım için döngü kullan.`,starter:`def rapor(olcumler):
    ortalama = 0
    en_dusuk = 0
    sicak_saat = 0
    # hesapla
    return {"ortalama": ortalama, "en_dusuk": en_dusuk, "sicak_saat": sicak_saat}


print(rapor([22, 27, 31, 34, 29]))
`,tests:[{name:`Ortalama 28.6 olmalı`,code:`assert rapor([22, 27, 31, 34, 29])["ortalama"] == 28.6, "143 / 5 = 28.6. round(..., 1) kullandın mı?"`},{name:`En düşük 22 olmalı`,code:`assert rapor([22, 27, 31, 34, 29])["en_dusuk"] == 22, "En küçük ölçüm 22."`},{name:`Sıcak saat 2 olmalı`,code:`assert rapor([22, 27, 31, 34, 29])["sicak_saat"] == 2, "30'un üstünde 31 ve 34 var: 2."`},{name:`Tam 30 sıcak sayılmamalı`,code:`assert rapor([30, 30, 18])["sicak_saat"] == 0, "Tam 30 sayılmaz; > kullan, >= değil."`}],xp:80,bits:40},{id:`py-geri-donusum-tablosu`,title:`Geri dönüşüm tablosu`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-veri`,outcome:`İki boyutlu listede iç içe döngülerle satır toplamlarını hesaplar ve en büyük toplamın indeksini bulur.`,minutes:22,summary:`Sınıfların haftalık atık tablosunu özetle.`,instructions:`tablo iki boyutlu bir liste: her satır bir sınıfın, her sütun bir günün topladığı atık (kg).
1) satir_toplamlari(tablo): her satırın toplamından oluşan listeyi döndürsün.
2) birinci(tablo): toplamı EN BÜYÜK satırın indeksini döndürsün; eşitlikte küçük indeks.
sum() yerine iç içe döngü kullanmayı dene.`,hint:`Dış döngü satırları, iç döngü o satırdaki değerleri gezsin: for satir in tablo: ... for deger in satir: ...`,starter:`def satir_toplamlari(tablo):
    toplamlar = []
    # her satırı topla
    return toplamlar


def birinci(tablo):
    # satir_toplamlari fonksiyonunu kullanabilirsin
    return 0


tablo = [[2, 3, 1], [4, 0, 5], [1, 1, 1]]
print(satir_toplamlari(tablo))
print(birinci(tablo))
`,tests:[{name:`Satır toplamları doğru olmalı`,code:`r = satir_toplamlari([[2, 3, 1], [4, 0, 5], [1, 1, 1]])
assert r == [6, 9, 3], f"[6, 9, 3] bekliyordum, {r} geldi."`},{name:`Boş satırın toplamı 0`,code:`assert satir_toplamlari([[], [7]]) == [0, 7], "Boş satırın toplamı 0 olmalı."`},{name:`En çok toplayan sınıfın indeksi`,code:`assert birinci([[2, 3, 1], [4, 0, 5], [1, 1, 1]]) == 1, "9 kg ile 1. indeksteki sınıf birinci."`},{name:`Eşitlikte küçük indeks`,code:`assert birinci([[1], [5], [5]]) == 1, "1 ve 2. sınıflar eşit; küçük indeks olan 1 dönmeli."`}],xp:64,bits:32},t({id:`py-kulup-rehberi`,title:`Kulüp rehberi`,unit:`p-veri`,grades:[9,10],outcome:`Sözlüğe kayıt ekler ve anahtar yoksa varsayılan sonuç döndürür.`,minutes:10,summary:`Rehbere ekle ve rehberde ara.`,instructions:`ekle(rehber, ad, oda) sözlüğe ad → oda kaydını eklesin (aynı ad varsa güncellesin).
bul(rehber, ad) odayı döndürsün; kayıt yoksa "Kayıt yok" döndürsün.`,hint:`rehber[ad] = oda ile eklenir; rehber.get(ad, "Kayıt yok") güvenli okur.`,starter:`def ekle(rehber, ad, oda):
    pass

def bul(rehber, ad):
    pass
`,tests:[[`Ekle ve bul`,`r = {}
ekle(r, "Robotik", "Atölye")
assert bul(r, "Robotik") == "Atölye"`],[`Güncelleme`,`r = {"Satranç": "Kafe"}
ekle(r, "Satranç", "Kütüphane")
assert r == {"Satranç": "Kütüphane"}`],[`Olmayan kayıt`,`assert bul({}, "Drama") == "Kayıt yok"`]]}),t({id:`py-harf-frekansi`,title:`Harf frekansı`,unit:`p-veri`,grades:[9,10,11],outcome:`Sözlükle frekans tablosu kurar; boşlukları atlar.`,minutes:10,summary:`Her harfin kaç kez geçtiğini say.`,instructions:`frekans(metin) her karakterin kaç kez geçtiğini veren sözlüğü döndürsün.
Boşluklar sayılmasın.
Örnek: "ana na" → {"a": 3, "n": 2}`,hint:`d[h] = d.get(h, 0) + 1`,starter:`def frekans(metin):
    d = {}
    return d
`,tests:[[`"ana na"`,`assert frekans("ana na") == {"a": 3, "n": 2}`],[`Boş metin`,`assert frekans("") == {}`],[`"kod"`,`assert frekans("kod") == {"k": 1, "o": 1, "d": 1}`]]}),t({id:`py-ders-ortalamalari`,title:`Proje ortalamaları`,unit:`p-veri`,grades:[10,11,12],outcome:`Değerleri liste olan bir sözlükten yeni bir özet sözlüğü üretir.`,minutes:12,summary:`Her takımın puan ortalaması.`,instructions:`ortalamalar(puanlar) fonksiyonu takım → puan listesi sözlüğünü alsın;
takım → ortalama (1 basamağa yuvarlanmış) sözlüğünü döndürsün.
Puan listesi boş olan takımın ortalaması 0 olsun.`,hint:`for takim, liste in puanlar.items(): ... round(sum(liste) / len(liste), 1)`,starter:`def ortalamalar(puanlar):
    return {}
`,tests:[[`İki takım`,`assert ortalamalar({"Kırmızı": [80, 90], "Mavi": [70, 75, 77]}) == {"Kırmızı": 85.0, "Mavi": 74.0}`],[`Boş liste → 0`,`assert ortalamalar({"Yeşil": []}) == {"Yeşil": 0}`],[`Yuvarlama`,`assert ortalamalar({"Sarı": [1, 2, 2]}) == {"Sarı": 1.7}`]]}),t({id:`py-sutun-toplamlari`,title:`Sütun toplamları`,unit:`p-veri`,grades:[10,11,12],outcome:`İki boyutlu listede sütun sütun dolaşarak toplamları hesaplar.`,minutes:12,summary:`Tablonun her sütununun toplamı.`,instructions:`Satırlar günler, sütunlar sınıflar olsun.
sutun_toplamlari(tablo) her sütunun toplamını liste olarak döndürsün.
Tüm satırlar aynı uzunluktadır; tablo boşsa [] dönsün.`,hint:`Dış döngü sütun indeksi (range(len(tablo[0]))), iç döngü satırlar olsun.`,starter:`def sutun_toplamlari(tablo):
    return []
`,tests:[[`2×3 tablo`,`assert sutun_toplamlari([[1, 2, 3], [4, 5, 6]]) == [5, 7, 9]`],[`Tek sütun`,`assert sutun_toplamlari([[2], [3], [4]]) == [9]`],[`Boş tablo`,`assert sutun_toplamlari([]) == []`]]}),e({id:`tah-sozluk-get`,title:`Sözlük büyür`,unit:`p-veri`,grades:[9,10],outcome:`Sözlüğe anahtar eklemenin ve get() varsayılan değerinin sonucunu hesaplar.`,minutes:4,summary:`Uzunluk ve get().`,hint:`d["c"] yeni bir anahtar ekler. get bulamazsa ikinci değeri döndürür.`,code:`d = {"a": 1, "b": 2}
d["c"] = d["a"] + d["b"]
print(len(d), d.get("x", 0))
`,choices:[`3 0`,`3 None`,`2 0`,`Hata verir`]}),e({id:`tah-sozluk-dongu`,title:`Stokta olmayan`,unit:`p-veri`,grades:[10,11],outcome:`items() ile sözlük üzerinde döngü kurup koşula uyanları izler.`,minutes:4,summary:`Hangi ürün yazılır?`,hint:`Yalnızca değeri 0 olan anahtar yazılır.`,code:`stok = {"kalem": 3, "defter": 0, "silgi": 5}
for urun, adet in stok.items():
    if adet == 0:
        print(urun)
`,choices:[`kalem`,`defter`,`0`,`defter
silgi`]}),n({id:`hata-sozluk-anahtar`,title:`Menüde olmayan ürün`,unit:`p-veri`,grades:[9,10],outcome:`KeyError hatasını get() ya da in denetimiyle önler.`,minutes:5,summary:`Olmayan ürün sorulunca program çöküyor.`,instructions:`fiyat_bul(menu, urun) ürünün fiyatını, menüde yoksa 0 döndürmeli.
Ama olmayan bir ürün sorulunca KeyError veriyor. Düzelt.`,hint:`menu.get(urun, 0)`,starter:`def fiyat_bul(menu, urun):
    return menu[urun]
`,tests:[[`Var olan ürün`,`assert fiyat_bul({"çay": 5}, "çay") == 5`],[`Olmayan ürün → 0`,`assert fiyat_bul({"çay": 5}, "su") == 0`]]})];export{r as TASKS};