import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-merhaba-kampus`,title:`Merhaba Kampüs`,stage:`ortaokul`,grades:[5,6],kind:`python`,unit:`p-ilk`,outcome:`print ile ekrana metin yazdırır.`,minutes:5,summary:`Kampüse ilk mesajını yazdır.`,instructions:`Ekrana tam olarak şu iki satırı yazdır:
Merhaba Kampüs!
Kod yazmaya hazırım.`,hint:`Her satır için ayrı bir print() kullan ve metni tırnak içine yaz.`,starter:`# Aşağıya iki tane print() yaz.
# Örnek: print("Bir şey")

`,tests:[{name:`İlk satır "Merhaba Kampüs!" olmalı`,code:`satirlar = __cikti__.strip().splitlines()
assert len(satirlar) >= 1 and satirlar[0].strip() == "Merhaba Kampüs!", "İlk satır tam olarak Merhaba Kampüs! olmalı. Büyük-küçük harfe ve ünleme dikkat."`},{name:`İkinci satır "Kod yazmaya hazırım." olmalı`,code:`satirlar = __cikti__.strip().splitlines()
assert len(satirlar) >= 2 and satirlar[1].strip() == "Kod yazmaya hazırım.", "İkinci satırı bulamadım. İkinci bir print() ekledin mi?"`}],xp:20,bits:10},{id:`py-robot-pil`,title:`Robotun pili`,stage:`ortaokul`,grades:[5,6],kind:`python`,unit:`p-ilk`,outcome:`Değişken tanımlar ve değişkenlerle çıkarma işlemi yapar.`,minutes:8,summary:`Robotun kalan pilini hesapla.`,instructions:`Atölyedeki robotun pili 100.
Görev sırasında 35 birim harcadı.
kalan adında bir değişken oluştur, kalan pili hesapla ve yazdır.`,hint:`kalan = pil - harcanan yazıp sonra print(kalan) kullan.`,starter:`pil = 100
harcanan = 35

# kalan pili hesapla:
kalan = 0  # burayı değiştir

print(kalan)
`,tests:[{name:`kalan 65 olmalı`,code:`assert kalan == 65, "kalan değişkeni 65 olmalı. pil değişkeninden harcananı çıkar."`},{name:`Ekranda 65 yazmalı`,code:`assert "65" in __cikti__, "Sonucu print(kalan) ile ekrana yazdırmayı unutma."`}],xp:25,bits:12},{id:`py-kantin-alisveris`,title:`Kantin alışverişi`,stage:`ortaokul`,grades:[5,6],kind:`python`,unit:`p-ilk`,outcome:`Değişkenlerle çarpma, toplama ve çıkarma yaparak günlük yaşamdan bir problemi çözer.`,minutes:8,summary:`Kantin hesabını ve para üstünü bul.`,instructions:`Kantinde simit 7 TL, ayran 5 TL.
2 simit ve 1 ayran aldın, kasaya 50 TL verdin.
tutar: ödemen gereken toplam
para_ustu: geri alacağın para
İkisini de hesapla ve yazdır.`,hint:`Önce tutar = 2 * simit + ayran, sonra para_ustu = verilen - tutar.`,starter:`simit = 7
ayran = 5
verilen = 50

tutar = 0  # burayı değiştir
para_ustu = 0  # burayı değiştir

print("Tutar:", tutar)
print("Para üstü:", para_ustu)
`,tests:[{name:`tutar 19 olmalı`,code:`assert tutar == 19, f"2 simit + 1 ayran = 14 + 5 = 19 olmalı, {tutar} buldum."`},{name:`para_ustu 31 olmalı`,code:`assert para_ustu == 31, f"50 - 19 = 31 olmalı, {para_ustu} buldum."`},{name:`Ekranda para üstü yazmalı`,code:`assert "31" in __cikti__, "Para üstünü print ile yazdırmayı unutma."`}],xp:31,bits:16},{id:`py-kutuphane-hafta`,title:`Kaç hafta oldu?`,stage:`ortaokul`,grades:[5,6],kind:`python`,unit:`p-ilk`,outcome:`Tam bölme (//) ve kalan (%) işleçleriyle birim dönüşümü yapar.`,minutes:8,summary:`Gün sayısını hafta ve güne çevir.`,instructions:`Kütüphaneden aldığın kitabı 45 gün sonra geri getirdin.
hafta: kaç TAM hafta geçti?
gun: haftalardan sonra kaç gün arttı?
İkisini gun_sayisi değişkeninden hesapla.
Çıktı "6 hafta 3 gün" biçiminde olsun.`,hint:`gun_sayisi // 7 tam bölmeyi, gun_sayisi % 7 kalanı verir.`,starter:`gun_sayisi = 45

hafta = 0  # burayı değiştir
gun = 0  # burayı değiştir

print(hafta, "hafta", gun, "gün")
`,tests:[{name:`hafta 6 olmalı`,code:`assert hafta == 6, f"45 günde 6 tam hafta var, {hafta} buldum. // işlecini dene."`},{name:`gun 3 olmalı`,code:`assert gun == 3, f"6 haftadan sonra 3 gün kalır, {gun} buldum. % işlecini dene."`},{name:`Ekranda "6 hafta 3 gün" yazmalı`,code:`assert "6 hafta 3 gün" in __cikti__, "Çıktı 6 hafta 3 gün biçiminde olmalı."`}],xp:31,bits:16},{id:`py-bit-hesap`,title:`Bit kumbarası`,stage:`ortaokul`,grades:[5,6,7],kind:`python`,unit:`p-ilk`,outcome:`Çarpma ve toplama içeren aritmetik ifadeler yazar; işlem önceliğini uygular.`,minutes:8,summary:`Haftalık Bit kazancını hesapla.`,instructions:`Bu hafta 7 görev çözdün. Her görev 15 Bit veriyor.
Hafta sonunda 20 Bit de bonus kazandın.
toplam_bit değişkenine toplam kazancı hesaplat ve yazdır.`,hint:`Önce görev sayısını görev başına Bit ile çarp, sonra bonusu ekle.`,starter:`gorev_sayisi = 7
gorev_basina = 15
bonus = 20

# toplam Bit'i hesapla:
toplam_bit = 0  # burayı değiştir

print("Bu hafta", toplam_bit, "Bit kazandın!")
`,tests:[{name:`toplam_bit 125 olmalı`,code:`assert toplam_bit == 125, "toplam_bit 125 olmalı: 7 x 15 + 20."`},{name:`toplam_bit bir tam sayı olmalı`,code:`assert isinstance(toplam_bit, int), "toplam_bit bir sayı olmalı; tırnak içine yazma."`},{name:`Ekranda 125 yazmalı`,code:`assert "125" in __cikti__, "Sonucu ekrana yazdırmayı unutma."`}],xp:25,bits:12},{id:`py-kafe-menu`,title:`Kafe menüsü`,stage:`ortaokul`,grades:[6,7],kind:`python`,unit:`p-ilk`,outcome:`f-string ile değişkenleri metin içine yerleştirir.`,minutes:10,summary:`Kampüs kafesinin menü tabelasını yazdır.`,instructions:`Kafe menüsünü f-string ile yazdır. Her satır şu biçimde olsun:
Tost: 12 Bit
Limonata: 8 Bit
Kurabiye: 5 Bit`,hint:`print(f"{urun1}: {fiyat1} Bit") gibi süslü parantez kullan.`,starter:`urun1 = "Tost"
fiyat1 = 12
urun2 = "Limonata"
fiyat2 = 8
urun3 = "Kurabiye"
fiyat3 = 5

# İlk satır hazır, diğer ikisini sen yaz:
print(f"{urun1}: {fiyat1} Bit")
`,tests:[{name:`"Tost: 12 Bit" satırı olmalı`,code:`assert "Tost: 12 Bit" in __cikti__, "Tost satırı eksik ya da biçimi farklı."`},{name:`"Limonata: 8 Bit" satırı olmalı`,code:`assert "Limonata: 8 Bit" in __cikti__, "Limonata satırını ekle: urun2 ve fiyat2 kullan."`},{name:`"Kurabiye: 5 Bit" satırı olmalı`,code:`assert "Kurabiye: 5 Bit" in __cikti__, "Kurabiye satırını ekle: urun3 ve fiyat3 kullan."`}],xp:30,bits:15},t({id:`py-kek-tarifi`,title:`Kek tarifi`,unit:`p-ilk`,grades:[5,6],outcome:`Değişkenlerle çarpma ve tam bölme yaparak bir tarifi ölçekler.`,minutes:8,summary:`6 kişilik tarifi 12 kişiye uyarla.`,instructions:`Kek tarifi 6 kişilik: 3 yumurta ve 250 gram un.
Sınıf partisinde 12 kişi var.
yumurta ve un değişkenlerini kisi değişkenine göre hesapla ve yazdır.`,hint:`Önce kişi başına düşen miktarı düşün: yumurta = 3 * kisi // 6`,starter:`kisi = 12

yumurta = 0  # burayı değiştir
un = 0  # burayı değiştir

print("Yumurta:", yumurta)
print("Un:", un)
`,tests:[[`yumurta 6 olmalı`,`assert yumurta == 6, f"12 kişi için 6 yumurta gerekir, {yumurta} buldum."`],[`un 500 olmalı`,`assert un == 500, f"12 kişi için 500 gram un gerekir, {un} buldum."`],[`Ekranda un miktarı yazmalı`,`assert "500" in __cikti__, "Un miktarını yazdır."`]]}),t({id:`py-saat-dakika`,title:`Kaç saat çalıştık?`,unit:`p-ilk`,grades:[5,6],outcome:`Tam bölme (//) ve kalan (%) ile dakikayı saat ve dakikaya çevirir.`,minutes:8,summary:`Robotik çalışmasının süresini saat ve dakika olarak yaz.`,instructions:`Robotik takımı bu hafta toplam 135 dakika çalıştı.
saat: kaç tam saat?
dakika: geriye kalan dakika
Çıktı "2 saat 15 dakika" biçiminde olsun.`,hint:`1 saat 60 dakikadır. toplam // 60 ve toplam % 60 işini görür.`,starter:`toplam = 135

saat = 0  # burayı değiştir
dakika = 0  # burayı değiştir

print(saat, "saat", dakika, "dakika")
`,tests:[[`saat 2 olmalı`,`assert saat == 2, f"135 dakikada 2 tam saat var, {saat} buldum."`],[`dakika 15 olmalı`,`assert dakika == 15, f"2 saatten sonra 15 dakika kalır, {dakika} buldum."`],[`Ekranda "2 saat 15 dakika" yazmalı`,`assert "2 saat 15 dakika" in __cikti__, "Çıktı 2 saat 15 dakika biçiminde olmalı."`]]}),t({id:`py-yaka-karti`,title:`Yaka kartı`,unit:`p-ilk`,grades:[5,6],outcome:`Metinleri + ile birleştirir; str() ile sayıyı metne çevirir.`,minutes:6,summary:`Robotun yaka kartı metnini oluştur.`,instructions:`Bilim fuarındaki robotun yaka kartını hazırla.
kart değişkeni tam olarak "Robi - 6. sınıf" olsun.
ad ve sinif değişkenlerini kullan, sonra kartı yazdır.`,hint:`Sayıyı metinle birleştirmek için str(sinif) yaz.`,starter:`ad = "Robi"
sinif = 6

kart = ""  # ad, " - ", sinif ve ". sınıf" parçalarını birleştir

print(kart)
`,tests:[[`kart "Robi - 6. sınıf" olmalı`,`assert kart == "Robi - 6. sınıf", f"kart şu an: {kart!r}"`],[`Kart ekrana yazılmalı`,`assert "Robi - 6. sınıf" in __cikti__, "print(kart) ile yazdırmayı unutma."`]]}),t({id:`py-sera-termometresi`,title:`Sera termometresi`,unit:`p-ilk`,grades:[6,7],outcome:`Bir formülü işlem önceliğine dikkat ederek Python ifadesine çevirir.`,minutes:8,summary:`Santigrat dereceyi Fahrenhayta çevir.`,instructions:`Seradaki termometre 25 °C gösteriyor.
Kardeş okulumuz Fahrenhayt kullanıyor.
Formül: F = C × 9 / 5 + 32
f değişkenini c değişkeninden hesapla ve yazdır.`,hint:`Python'da çarpma *, bölme / ile yazılır: c * 9 / 5 + 32`,starter:`c = 25

f = 0  # formülü yaz

print(f)
`,tests:[[`f 77 olmalı`,`assert f == 77, f"25 °C = 77 °F olmalı, {f} buldum."`],[`Ekranda 77 yazmalı`,`assert "77" in __cikti__, "Sonucu yazdır."`]]}),e({id:`tah-degisken-degisir`,title:`Değişken değişir`,unit:`p-ilk`,grades:[5,6],outcome:`Değişkene yeni değer atandığında eski değerin kaybolduğunu izler.`,minutes:4,summary:`Değerleri satır satır izle.`,hint:`Her satırdan sonra a ve b'nin değerini bir kâğıda yaz.`,code:`a = 4
b = a * 2
a = a + 1
print(a + b)
`,choices:[`12`,`13`,`9`,`10`]}),e({id:`tah-metin-carpma`,title:`Metin çarpılır mı?`,unit:`p-ilk`,grades:[5,6],outcome:`Metinle sayının çarpımının metni tekrarladığını bilir.`,minutes:3,summary:`Metin * sayı ne yapar?`,hint:`Python'da "ab" * 2 ifadesi "abab" olur.`,code:`print("ha" * 3)
`,choices:[`ha3`,`ha ha ha`,`hahaha`,`Hata verir`]}),n({id:`hata-tirnak`,title:`Kayıp tırnak`,unit:`p-ilk`,grades:[5,6],outcome:`Sözdizimi hatasını (eksik tırnak) bulup düzeltir.`,minutes:4,summary:`Program çalışmıyor; hatayı bul.`,instructions:`Bu program "Merhaba Dünya" yazmalıydı ama hata veriyor.
Çalıştır, hata mesajını oku ve düzelt.`,hint:`Metinler başta ve sonda tırnakla çevrilir.`,starter:`print("Merhaba Dünya)
`,tests:[[`Ekranda "Merhaba Dünya" yazmalı`,`assert __cikti__.strip() == "Merhaba Dünya", f"Çıktı: {__cikti__.strip()!r}"`]]}),n({id:`hata-buyuk-harf-degisken`,title:`Büyük harf tuzağı`,unit:`p-ilk`,grades:[5,6],outcome:`Değişken adlarında büyük-küçük harf farkının önemli olduğunu bilir; NameError hatasını düzeltir.`,minutes:4,summary:`Toplam hesaplanamıyor; neden?`,instructions:`Kantinde 4 elma ve 3 armut var.
Program toplam meyve sayısını yazmalı ama NameError veriyor.
Hatayı bul ve düzelt.`,hint:`Python için armut ile Armut farklı adlardır.`,starter:`elma = 4
armut = 3
toplam = elma + Armut
print(toplam)
`,tests:[[`toplam 7 olmalı`,`assert toplam == 7, "toplam 7 olmalı."`],[`Ekranda 7 yazmalı`,`assert "7" in __cikti__, "toplamı yazdır."`]]})];export{r as TASKS};