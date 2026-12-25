import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-kitap-listesi`,title:`Kütüphane listesi`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-liste`,outcome:`Liste oluşturur; indeksle eleman okur, eleman ekler ve len ile uzunluk bulur.`,minutes:10,summary:`Ödünç kitap listesini düzenle.`,instructions:`kitaplar listesinde ödünç alınan kitaplar var.
1) ilk: listenin ilk kitabı
2) son: listenin son kitabı
3) Sonra listeye "Sözlük" ekle.
4) adet: ekledikten sonraki kitap sayısı
Sıraya dikkat: son değişkenini EKLEMEDEN önce bul.`,hint:`kitaplar[0] ilk, kitaplar[-1] son elemandır. Eklemek için append, saymak için len kullan.`,starter:`kitaplar = ["Masallar", "Atlas", "Şiirler", "Bilmeceler"]

ilk = ""
son = ""
# "Sözlük" ekle
adet = 0

print(ilk, son, adet)
`,tests:[{name:`ilk "Masallar" olmalı`,code:`assert ilk == "Masallar", "İlk eleman kitaplar[0] ile okunur."`},{name:`son "Bilmeceler" olmalı`,code:`assert son == "Bilmeceler", "son değişkeni, Sözlük eklenmeden önceki son kitap olmalı."`},{name:`"Sözlük" listenin sonunda olmalı`,code:`assert kitaplar[-1] == "Sözlük" and len(kitaplar) == 5, "Sözlük'ü append ile listenin sonuna bir kez ekle."`},{name:`adet 5 olmalı`,code:`assert adet == 5, f"Ekledikten sonra 5 kitap olmalı, adet = {adet}. len(kitaplar) kullan."`}],xp:35,bits:18},{id:`py-geri-donusum`,title:`Geri dönüşüm kutusu`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-liste`,outcome:`Liste üzerinde döngü kurar ve koşula uyan elemanları sayar.`,minutes:10,summary:`Toplanan atıkları türüne göre say.`,instructions:`Çevre kulübü bir hafta boyunca atık topladı.
atiklar listesindeki her elemana for döngüsüyle bak.
kagit: "kağıt" sayısı
plastik: "plastik" sayısı
İkisini de say ve yazdır. count() kullanmadan döngüyle dene.`,hint:`for atik in atiklar: içinde if atik == "kağıt": kagit += 1`,starter:`atiklar = ["kağıt", "plastik", "kağıt", "cam", "plastik", "kağıt", "metal"]

kagit = 0
plastik = 0
# döngüyle say

print("Kağıt:", kagit)
print("Plastik:", plastik)
`,tests:[{name:`kagit 3 olmalı`,code:`assert kagit == 3, f"Listede 3 kağıt var, {kagit} saydın."`},{name:`plastik 2 olmalı`,code:`assert plastik == 2, f"Listede 2 plastik var, {plastik} saydın."`},{name:`Ekranda "Kağıt: 3" yazmalı`,code:`assert "Kağıt: 3" in __cikti__, "Sonuçları yazdırmayı unutma."`}],xp:35,bits:18},{id:`py-proje-ortalamasi`,title:`Proje puanı ortalaması`,stage:`ortaokul`,grades:[7,8],kind:`python`,unit:`p-liste`,outcome:`Liste alan bir fonksiyonla toplam ve ortalama hesaplar; boş liste durumunu ele alır.`,minutes:12,summary:`Jüri puanlarının ortalamasını bul.`,instructions:`Bilim fuarında her projeye jüri üyeleri puan veriyor.
ortalama(puanlar) fonksiyonu puanların ortalamasını bir ondalığa yuvarlayarak döndürsün: round(x, 1)
Liste boşsa 0 döndürsün.`,hint:`Önce boş listeyi kontrol et: if len(puanlar) == 0: return 0. Sonra sum(puanlar) / len(puanlar).`,starter:`def ortalama(puanlar):
    # boş listeyi kontrol et, sonra ortalamayı hesapla
    return 0


print(ortalama([80, 95, 70]))
`,tests:[{name:`ortalama([80, 95, 70]) 81.7 vermeli`,code:`assert ortalama([80, 95, 70]) == 81.7, "245 / 3 = 81.66... → round ile 81.7 olmalı."`},{name:`ortalama([90, 90]) 90 vermeli`,code:`assert ortalama([90, 90]) == 90, "İki 90 puanın ortalaması 90."`},{name:`Boş liste 0 vermeli`,code:`assert ortalama([]) == 0, "Hiç puan yoksa 0 döndür; sıfıra bölme hatasına dikkat."`},{name:`Tek puan kendisini vermeli`,code:`assert ortalama([77]) == 77, "Tek puanın ortalaması kendisidir."`}],xp:39,bits:20},{id:`py-kutuphane-rafi`,title:`Kütüphane rafı`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-liste`,outcome:`Listeye eleman ekler, in ile üyelik kontrolü yapar.`,minutes:12,summary:`Rafa aynı kitabı iki kez koyma.`,instructions:`rafa_ekle(raf, kitap) fonksiyonunu yaz:
- kitap rafta yoksa listeye ekle
- varsa ekleme
- her durumda rafı (listeyi) döndür`,hint:`if kitap not in raf: raf.append(kitap)`,starter:`def rafa_ekle(raf, kitap):
    # kitap yoksa ekle
    return raf


raf = ["Robotlar", "Uzay"]
print(rafa_ekle(raf, "Algoritmalar"))
`,tests:[{name:`Yeni kitap rafa eklenmeli`,code:`r = rafa_ekle(["Robotlar"], "Uzay")
assert r == ["Robotlar", "Uzay"], f"['Robotlar', 'Uzay'] bekliyordum, {r} geldi."`},{name:`Aynı kitap iki kez eklenmemeli`,code:`r = rafa_ekle(["Robotlar", "Uzay"], "Uzay")
assert r == ["Robotlar", "Uzay"], "Uzay zaten rafta; ikinci kez eklenmemeli."`},{name:`Boş rafa ekleme çalışmalı`,code:`r = rafa_ekle([], "Kodlama")
assert r == ["Kodlama"], "Boş rafa da kitap eklenebilmeli. return raf yazdın mı?"`}],xp:40,bits:20},{id:`py-okuma-yarismasi`,title:`Okuma yarışması`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-liste`,outcome:`Bir listeyi koşula göre süzerek yeni bir liste üretir (filtreleme örüntüsü).`,minutes:12,summary:`Barajı geçen sayfa sayılarını listele.`,instructions:`Okuma yarışmasında her öğrencinin okuduğu sayfa sayısı listede.
gecenler(sayfalar, baraj) fonksiyonu, baraj ve üstündeki değerlerden oluşan YENİ bir listeyi aynı sırayla döndürsün.
Asıl liste değişmemeli.`,hint:`Boş bir liste oluştur; döngüde koşulu sağlayanları append ile ekle. Liste üreteci de olur.`,starter:`def gecenler(sayfalar, baraj):
    sonuc = []
    # koşulu sağlayanları ekle
    return sonuc


print(gecenler([120, 80, 200, 150], 150))
`,tests:[{name:`Barajı geçenler sırayla gelmeli`,code:`r = gecenler([120, 80, 200, 150], 150)
assert r == [200, 150], f"[200, 150] bekliyordum, {r} geldi."`},{name:`Kimse geçmezse boş liste`,code:`assert gecenler([10, 20], 100) == [], "Barajı kimse geçemedi; boş liste döndür."`},{name:`Baraja eşit olan da geçer`,code:`assert gecenler([50, 49, 50], 50) == [50, 50], "Baraj ve üstü geçer: >= kullan."`},{name:`Asıl liste değişmemeli`,code:`a = [300, 100]
gecenler(a, 200)
assert a == [300, 100], "Asıl listeyi değiştirme; yeni liste döndür."`}],xp:44,bits:22},{id:`py-en-yuksek-skor`,title:`En yüksek skor`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-liste`,outcome:`Bir listede döngüyle en büyük elemanı bulan algoritma yazar.`,minutes:15,summary:`max() kullanmadan en büyük sayıyı bul.`,instructions:`Arena skorlarından en yükseğini bul.
en_buyuk(sayilar) fonksiyonunu max() KULLANMADAN yaz.
Liste en az bir sayı içerir; negatif sayılar da olabilir.`,hint:`En büyük adayı ilk eleman yap, sonra her sayıyı onunla karşılaştır.`,starter:`def en_buyuk(sayilar):
    aday = sayilar[0]
    # her sayıyı aday ile karşılaştır
    return aday


print(en_buyuk([12, 45, 7, 33]))
`,tests:[{name:`en_buyuk([12, 45, 7, 33]) 45 vermeli`,code:`assert en_buyuk([12, 45, 7, 33]) == 45, "45 bekliyordum. Döngüde daha büyük sayı görünce adayı güncelliyor musun?"`},{name:`Negatif sayılarla çalışmalı`,code:`assert en_buyuk([-8, -3, -12]) == -3, "Negatiflerde en büyük -3. Adaya 0 ile başlama, ilk elemanla başla."`},{name:`Tek elemanlı listede çalışmalı`,code:`assert en_buyuk([7]) == 7, "Tek eleman varsa o elemanı döndür."`},{name:`En büyük sonda olsa da bulmalı`,code:`assert en_buyuk([1, 2, 3, 99]) == 99, "Son elemanı da kontrol etmeyi unutma."`}],xp:45,bits:22},t({id:`py-liste-ters`,title:`Sıra tersine`,unit:`p-liste`,grades:[7,8],outcome:`Bir listeyi döngüyle tersten dolaşarak yeni liste üretir; asıl listeyi değiştirmez.`,minutes:8,summary:`Listenin ters çevrilmiş kopyasını döndür.`,instructions:`ters(liste) fonksiyonu listenin ters sıradaki YENİ bir kopyasını döndürsün.
Asıl liste değişmemeli.`,hint:`Boş bir sonuç listesi kur; elemanları başa ekle ya da sondan başa dolaş.`,starter:`def ters(liste):
    sonuc = []
    return sonuc
`,tests:[[`ters([1, 2, 3]) [3, 2, 1] olmalı`,`assert ters([1, 2, 3]) == [3, 2, 1]`],[`Boş liste boş döner`,`assert ters([]) == []`],[`Asıl liste değişmemeli`,`a = ["x", "y"]
b = ters(a)
assert a == ["x", "y"] and b == ["y", "x"], "Asıl listeyi değiştirdin."`]]}),t({id:`py-en-soguk-gun`,title:`En soğuk gün`,unit:`p-liste`,grades:[7,8],outcome:`Listede döngüyle en küçük elemanı bulan algoritmayı yazar.`,minutes:8,summary:`Haftanın en düşük sıcaklığını bul.`,instructions:`en_kucuk(liste) fonksiyonu listedeki en küçük sayıyı döndürsün.
min() kullanmadan, döngüyle bul.`,hint:`İlk elemanı "şimdilik en küçük" say, sonra diğerleriyle karşılaştır.`,starter:`def en_kucuk(liste):
    pass
`,tests:[[`[5, -2, 7, 0] → -2`,`assert en_kucuk([5, -2, 7, 0]) == -2`],[`Tek eleman`,`assert en_kucuk([3]) == 3`],[`Hepsi negatif`,`assert en_kucuk([-1, -8, -3]) == -8`]]}),t({id:`py-ortak-uyeler`,title:`Ortak kulüp üyeleri`,unit:`p-liste`,grades:[9,10],outcome:`İki listeyi karşılaştırarak ortak elemanları sırayı koruyup tekrarsız toplar.`,minutes:10,summary:`İki kulüpte birden olanları bul.`,instructions:`ortak(a, b) fonksiyonu hem a'da hem b'de olan elemanları döndürsün.
Sıra a'daki sırayla aynı olsun; aynı eleman iki kez yazılmasın.`,hint:`a üzerinde dön; eleman b'deyse ve sonuçta yoksa ekle.`,starter:`def ortak(a, b):
    return []

print(ortak([1, 2, 3], [3, 1]))
`,tests:[[`ortak([1, 2, 3], [3, 1]) → [1, 3]`,`assert ortak([1, 2, 3], [3, 1]) == [1, 3]`],[`Tekrar yok`,`assert ortak(["a", "a", "b"], ["a"]) == ["a"]`],[`Ortak yoksa boş`,`assert ortak([1], [2]) == [] and ortak([], [1]) == []`]]}),t({id:`py-adim-sayaci`,title:`Haftalık adım sayacı`,unit:`p-liste`,grades:[9,10],outcome:`Birikimli (kümülatif) toplam listesi üretir.`,minutes:10,summary:`Her günün sonundaki toplam adımı hesapla.`,instructions:`toplamlar(liste) fonksiyonu her konuma kadar olan toplamları döndürsün.
Örnek: [1, 2, 3] → [1, 3, 6]`,hint:`Bir biriktirici tut; her elemanda ekle ve sonucu listeye koy.`,starter:`def toplamlar(liste):
    pass
`,tests:[[`[1, 2, 3] → [1, 3, 6]`,`assert toplamlar([1, 2, 3]) == [1, 3, 6]`],[`[5000, 0, 2500] → [5000, 5000, 7500]`,`assert toplamlar([5000, 0, 2500]) == [5000, 5000, 7500]`],[`Boş liste`,`assert toplamlar([]) == []`]]}),t({id:`py-tekrar-ayikla`,title:`Tekrarları ayıkla`,unit:`p-liste`,grades:[9,10,11],outcome:`Listedeki tekrar eden elemanları ilk görülme sırasını koruyarak ayıklar.`,minutes:10,summary:`Yoklama listesindeki tekrarları sil.`,instructions:`tekil(liste) fonksiyonu her elemanı yalnızca bir kez, ilk görüldüğü sırayla içeren yeni listeyi döndürsün.`,hint:`Sonuç listesinde yoksa ekle: if x not in sonuc`,starter:`def tekil(liste):
    return liste
`,tests:[[`[3, 1, 3, 2, 1] → [3, 1, 2]`,`assert tekil([3, 1, 3, 2, 1]) == [3, 1, 2]`],[`Metinler`,`assert tekil(["ada", "can", "ada"]) == ["ada", "can"]`],[`Asıl liste değişmemeli`,`a = [1, 1]
tekil(a)
assert a == [1, 1]`]]}),e({id:`tah-liste-indeks`,title:`Liste indeksleri`,unit:`p-liste`,grades:[7,8],outcome:`Pozitif ve negatif indekslerle liste elemanına erişir.`,minutes:3,summary:`Hangi meyveler yazılır?`,hint:`İndeks 0'dan başlar; -1 son eleman demektir.`,code:`meyveler = ["elma", "armut", "kiraz"]
print(meyveler[1], meyveler[-1])
`,choices:[`elma kiraz`,`armut kiraz`,`elma armut`,`armut elma`]}),e({id:`tah-liste-append`,title:`Kaç eleman?`,unit:`p-liste`,grades:[7,8],outcome:`append ile eklenen bir listenin tek eleman sayıldığını bilir.`,minutes:4,summary:`Listenin uzunluğu ne olur?`,hint:`append her çağrıda tam olarak BİR eleman ekler; o eleman bir liste bile olsa.`,code:`l = [1, 2]
l.append(3)
l.append([4, 5])
print(len(l))
`,choices:[`3`,`5`,`6`,`4`]}),e({id:`tah-liste-dilim`,title:`Liste dilimi`,unit:`p-liste`,grades:[9,10],outcome:`Dilimlemede başlangıcın dahil, bitişin hariç olduğunu bilir.`,minutes:3,summary:`l[1:3] neyi verir?`,hint:`l[1:3] indeks 1 ve 2'yi alır.`,code:`l = [10, 20, 30, 40, 50]
print(l[1:3])
`,choices:[`[10, 20, 30]`,`[20, 30, 40]`,`[20, 30]`,`[10, 20]`]}),n({id:`hata-liste-indeks`,title:`Son renk nerede?`,unit:`p-liste`,grades:[7,8],outcome:`IndexError hatasının nedenini (indeksin 0'dan başlaması) bulur.`,minutes:4,summary:`Son elemanı alırken hata.`,instructions:`Program listedeki son rengi yazdırmalı ama IndexError veriyor.
Düzelt.`,hint:`3 elemanlı listenin indeksleri 0, 1 ve 2'dir.`,starter:`renkler = ["kırmızı", "yeşil", "mavi"]
son = renkler[3]
print(son)
`,tests:[[`son "mavi" olmalı`,`assert son == "mavi"`]]}),n({id:`hata-liste-ortalama`,title:`Eksik kalan ortalama`,unit:`p-liste`,grades:[9,10],outcome:`Döngü sınırındaki bir-eksik (off-by-one) hatasını bulur.`,minutes:6,summary:`Ortalama hep biraz düşük çıkıyor.`,instructions:`ortalama(liste) listedeki sayıların ortalamasını döndürmeli.
[2, 4, 6] için 4 yerine 2 buluyor. Hatayı bul.`,hint:`range(len(liste) - 1) son elemanı atlar mı?`,starter:`def ortalama(liste):
    toplam = 0
    for i in range(len(liste) - 1):
        toplam = toplam + liste[i]
    return toplam / len(liste)
`,tests:[[`[2, 4, 6] → 4`,`assert ortalama([2, 4, 6]) == 4`],[`[10] → 10`,`assert ortalama([10]) == 10`]]})];export{r as TASKS};