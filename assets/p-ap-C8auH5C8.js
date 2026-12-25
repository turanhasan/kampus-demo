import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-raf-dizilisi`,title:`Raf dizilişleri`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-ap`,outcome:`Temel durumu ve özyinelemeli çağrısı olan bir fonksiyon yazarak faktöriyel hesaplar.`,minutes:18,summary:`Kitapların kaç farklı sırada dizilebileceğini özyinelemeyle bul.`,instructions:`Rafa n farklı kitap kaç farklı sırada dizilebilir? Cevap n! (n faktöriyel).
dizilis(n) fonksiyonunu ÖZYİNELEMEYLE yaz:
- temel durum: n 0 ya da 1 ise 1
- değilse n * dizilis(n - 1)
Döngü ve math.factorial kullanma.`,hint:`Fonksiyon kendini daha küçük bir n ile çağırır. Temel durumu unutursan durmadan çağırır!`,starter:`def dizilis(n):
    # temel durum
    # özyinelemeli adım
    return 1


print(dizilis(4))
`,tests:[{name:`dizilis(0) ve dizilis(1) 1 vermeli`,code:`assert dizilis(0) == 1 and dizilis(1) == 1, "Temel durum: 0! = 1! = 1."`},{name:`dizilis(4) 24 vermeli`,code:`assert dizilis(4) == 24, "4 kitap 4 x 3 x 2 x 1 = 24 farklı sırada dizilir."`},{name:`dizilis(10) 3628800 vermeli`,code:`assert dizilis(10) == 3628800, "10! = 3628800."`}],xp:56,bits:28},t({id:`py-robot-sinifi`,title:`Robot sınıfı`,unit:`p-ap`,grades:[10,11,12],outcome:`Kurucu (__init__), nitelik ve metot içeren bir sınıf tanımlar; nesne durumunu günceller.`,minutes:15,summary:`Pili olan bir Robot nesnesi.`,instructions:`Robot sınıfını yaz:
- Robot(ad): ad niteliği, pil = 100 ile başlar.
- hareket(adim): her adım 5 pil harcar; pil 0'ın altına inmez; kalan pili döndürür.
- durum(): "Robi: 80" biçiminde metin döndürür.`,hint:`self.pil = max(0, self.pil - adim * 5)`,starter:`class Robot:
    def __init__(self, ad):
        pass

    def hareket(self, adim):
        pass

    def durum(self):
        pass
`,tests:[[`Başlangıç durumu`,`r = Robot("Robi")
assert r.ad == "Robi" and r.pil == 100`],[`hareket(4) → 80`,`r = Robot("Robi")
assert r.hareket(4) == 80 and r.durum() == "Robi: 80"`],[`Pil 0'ın altına inmez`,`r = Robot("Zıp")
r.hareket(15)
assert r.hareket(10) == 0 and r.pil == 0`],[`Nesneler birbirinden bağımsız`,`a = Robot("A")
b = Robot("B")
a.hareket(2)
assert b.pil == 100`]]}),t({id:`py-kumbara-nesnesi`,title:`Kumbara nesnesi`,unit:`p-ap`,grades:[10,11,12],outcome:`Nesnenin iç durumunu yalnızca metotlarla, kurallara uyarak değiştirir (kapsülleme).`,minutes:12,summary:`Para yatır, çek, bakiyeyi sor.`,instructions:`Kumbara sınıfını yaz:
- Kumbara(): bakiye 0 ile başlar.
- yatir(miktar): miktar pozitifse ekler ve True, değilse False döndürür.
- cek(miktar): miktar pozitif ve bakiyeden büyük değilse düşer ve True, aksi hâlde False döndürür.`,hint:`Önce kuralı denetle, sonra self.bakiye değerini değiştir.`,starter:`class Kumbara:
    def __init__(self):
        self.bakiye = 0

    def yatir(self, miktar):
        pass

    def cek(self, miktar):
        pass
`,tests:[[`yatir ve cek`,`k = Kumbara()
assert k.yatir(50) is True and k.cek(20) is True and k.bakiye == 30`],[`Yetersiz bakiye`,`k = Kumbara()
k.yatir(10)
assert k.cek(11) is False and k.bakiye == 10`],[`Geçersiz miktar`,`k = Kumbara()
assert k.yatir(-5) is False and k.yatir(0) is False and k.cek(-1) is False and k.bakiye == 0`]]}),t({id:`py-ozyinelemeli-us`,title:`Özyinelemeli üs`,unit:`p-ap`,grades:[11,12],outcome:`Temel durumu ve kendini küçülen girdiyle çağıran özyinelemeli fonksiyon yazar.`,minutes:12,summary:`taban^üs değerini özyinelemeyle bul.`,instructions:`us(taban, n) fonksiyonu taban'ın n. kuvvetini özyinelemeyle döndürsün (n ≥ 0).
** ve pow() kullanma.
us(taban, 0) = 1, us(taban, n) = taban × us(taban, n - 1)`,hint:`Önce temel durumu yaz: if n == 0: return 1`,starter:`def us(taban, n):
    pass
`,tests:[[`us(2, 10) 1024`,`assert us(2, 10) == 1024`],[`us(7, 0) 1`,`assert us(7, 0) == 1`],[`us(3, 4) 81 ve us(-2, 3) -8`,`assert us(3, 4) == 81 and us(-2, 3) == -8`]]}),t({id:`py-mayin-komsulari`,title:`Mayın komşuları`,unit:`p-ap`,grades:[11,12],outcome:`İki boyutlu listede sınırları denetleyerek bir hücrenin 8 komşusunu dolaşır.`,minutes:15,summary:`Bir hücrenin çevresindeki mayınları say.`,instructions:`izgara metinlerden oluşan bir listedir; "*" mayın, "." boş.
komsu_say(izgara, r, c) (r, c) hücresinin çevresindeki 8 komşudan kaçının mayın olduğunu döndürsün.
Izgaranın dışına taşma!`,hint:`dr ve dc için -1, 0, 1 değerlerinde dön; (0, 0)'ı atla; 0 ≤ r+dr < satır sayısı mı bak.`,starter:`def komsu_say(izgara, r, c):
    return 0
`,tests:[[`Ortadaki hücre`,`g = ["*.*", "...", "*.."]
assert komsu_say(g, 1, 1) == 3`],[`Köşe hücre`,`g = [".*", "**"]
assert komsu_say(g, 0, 0) == 3`],[`Kendisi sayılmaz`,`g = ["*"]
assert komsu_say(g, 0, 0) == 0`]]}),t({id:`py-zar-simulasyonu`,title:`Zar simülasyonu`,unit:`p-ap`,grades:[10,11,12],outcome:`random modülüyle tekrarlanabilir (tohumlu) bir simülasyon kurar ve sonuçları sayar.`,minutes:12,summary:`Zarı n kez at, her yüzü say.`,instructions:`zar_at(n, tohum) önce random.seed(tohum) çağırsın, sonra n kez random.randint(1, 6) ile zar atsın.
6 elemanlı bir liste döndürsün: sayilar[0] kaç kez 1 geldiği, … sayilar[5] kaç kez 6 geldiği.`,hint:`sayilar = [0] * 6; her atışta sayilar[zar - 1] += 1`,starter:`import random

def zar_at(n, tohum):
    return [0] * 6
`,tests:[[`Toplam atış n olmalı`,`assert sum(zar_at(600, 1)) == 600 and len(zar_at(10, 2)) == 6`],[`Aynı tohum aynı sonuç`,`assert zar_at(50, 7) == zar_at(50, 7)`],[`Tohumlu sonuç beklenenle aynı`,`import random as _r
_r.seed(3)
_b = [0] * 6
for _ in range(30):
    _b[_r.randint(1, 6) - 1] += 1
assert zar_at(30, 3) == _b, "Önce random.seed(tohum), sonra n kez random.randint(1, 6)."`]]}),t({id:`py-kalitim-kare`,title:`Kalıtım: kare bir dikdörtgendir`,unit:`p-ap`,grades:[11,12],outcome:`Bir sınıftan kalıtım alan alt sınıf yazar; super() ile üst sınıfın kurucusunu çağırır.`,minutes:12,summary:`Dikdörtgen ve ondan türeyen Kare.`,instructions:`Dikdortgen(en, boy) sınıfının alan() ve cevre() metotları olsun.
Kare(kenar) sınıfı Dikdortgen'den kalıtım alsın ve super().__init__ ile kurulsun.
Kare'ye ayrıca alan yazma: kalıtımla gelsin.`,hint:`class Kare(Dikdortgen):
    def __init__(self, kenar):
        super().__init__(kenar, kenar)`,starter:`class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy

    def alan(self):
        pass

    def cevre(self):
        pass

# Kare sınıfını yaz
`,tests:[[`Dikdörtgen`,`d = Dikdortgen(3, 4)
assert d.alan() == 12 and d.cevre() == 14`],[`Kare alan ve çevre`,`k = Kare(5)
assert k.alan() == 25 and k.cevre() == 20`],[`Kare bir Dikdörtgendir`,`assert isinstance(Kare(2), Dikdortgen) and "alan" not in Kare.__dict__, "Kare alan metodunu kalıtımla almalı."`]]}),e({id:`tah-takma-ad`,title:`İki ad, bir nesne`,unit:`p-ap`,grades:[11,12],outcome:`İki değişkenin aynı nesneye işaret edebileceğini (takma ad) bilir.`,minutes:5,summary:`a.n kaç olur?`,hint:`b = a yeni bir nesne oluşturmaz.`,code:`class Sayac:
    def __init__(self):
        self.n = 0

    def artir(self):
        self.n += 1

a = Sayac()
b = a
a.artir()
b.artir()
print(a.n)
`,choices:[`1`,`0`,`Hata verir`,`2`]}),n({id:`hata-ozyineleme-taban`,title:`Durmayan özyineleme`,unit:`p-ap`,grades:[11,12],outcome:`Temel durumu eksik özyinelemeli fonksiyonu düzeltir (RecursionError).`,minutes:6,summary:`Faktöriyel hiç durmuyor.`,instructions:`faktoriyel(n) n! değerini döndürmeli.
Ama RecursionError veriyor: fonksiyon kendini durmadan çağırıyor. Düzelt.`,hint:`0! = 1. Bu temel durumu ekle.`,starter:`def faktoriyel(n):
    return n * faktoriyel(n - 1)
`,tests:[[`faktoriyel(0) 1`,`assert faktoriyel(0) == 1`],[`faktoriyel(5) 120`,`assert faktoriyel(5) == 120`]]})];export{r as TASKS};