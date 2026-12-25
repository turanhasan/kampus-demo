import{i as e,r as t,t as n}from"./_yap-Dr95157s.js";var r=[{id:`py-kayip-esya`,title:`Kayıp eşya dolabı`,stage:`lise`,grades:[9,10],kind:`python`,unit:`p-algo`,outcome:`Doğrusal arama algoritmasıyla listede bir elemanın konumunu bulur; bulunamama durumunu ele alır.`,minutes:15,summary:`Eşyanın dolaptaki yerini bul.`,instructions:`Kayıp eşya dolabındaki eşyalar bir listede.
ara(esyalar, aranan) fonksiyonu aranan eşyanın İLK bulunduğu indeksi döndürsün.
Eşya yoksa -1 döndürsün.
.index() kullanmadan, döngüyle yaz (doğrusal arama).`,hint:`for i in range(len(esyalar)): eşleşme görünce hemen return i. Döngü bitince return -1.`,starter:`def ara(esyalar, aranan):
    # her elemana sırayla bak
    return -1


print(ara(["kalem", "mont", "matara"], "matara"))
`,tests:[{name:`Var olan eşyanın indeksi`,code:`assert ara(["kalem", "mont", "matara"], "matara") == 2, "matara listenin 2. indeksinde."`},{name:`Olmayan eşya -1 vermeli`,code:`assert ara(["kalem"], "şemsiye") == -1, "Bulunamazsa -1 döndür."`},{name:`İlk görülen indeks dönmeli`,code:`assert ara(["atkı", "kitap", "atkı"], "atkı") == 0, "İlk eşleşmede dur ve o indeksi döndür."`},{name:`Boş liste -1 vermeli`,code:`assert ara([], "kalem") == -1, "Boş dolapta hiçbir şey bulunmaz."`}],xp:50,bits:25},{id:`py-ebob-karton`,title:`Fuar kartonları`,stage:`lise`,grades:[10,11,12],kind:`python`,unit:`p-algo`,outcome:`Öklid algoritmasıyla iki sayının en büyük ortak bölenini bulur; while döngüsünde değer takası yapar.`,minutes:18,summary:`Kartonu artık kalmadan eş karelere böl.`,instructions:`Bilim fuarı için 48 cm x 36 cm kartonlar, artık kalmadan en büyük eş karelere kesilecek.
Karenin kenarı iki sayının EBOB'udur.
ebob(a, b) fonksiyonunu Öklid algoritmasıyla yaz:
b sıfır olana kadar (a, b) yerine (b, a % b) koy; sonunda a cevaptır.
math.gcd kullanma.`,hint:`while b != 0: a, b = b, a % b`,starter:`def ebob(a, b):
    # Öklid algoritması
    return 1


print(ebob(48, 36))
`,tests:[{name:`ebob(48, 36) 12 vermeli`,code:`assert ebob(48, 36) == 12, "48 ve 36'nın EBOB'u 12: kenarı 12 cm olan kareler."`},{name:`ebob(17, 5) 1 vermeli`,code:`assert ebob(17, 5) == 1, "Aralarında asal sayıların EBOB'u 1."`},{name:`ebob(20, 20) 20 vermeli`,code:`assert ebob(20, 20) == 20, "Eşit sayıların EBOB'u kendisidir."`},{name:`ebob(0, 7) 7 vermeli`,code:`assert ebob(0, 7) == 7, "0 ile 7'nin EBOB'u 7."`}],xp:56,bits:28},{id:`py-asal-kapi`,title:`Asal şifreli kapı`,stage:`lise`,grades:[10,11,12],kind:`python`,unit:`p-algo`,outcome:`Döngü ve bölünebilirlik ile bir sayının asal olup olmadığını belirleyen algoritma yazar.`,minutes:20,summary:`Kapı yalnızca asal sayılarla açılıyor.`,instructions:`Sunucu odasının kapısı yalnızca asal sayı şifrelerle açılıyor.
asal_mi(n) fonksiyonu n asal ise True, değilse False döndürsün.
Hatırla: 1 asal değildir, 2 asaldır.`,hint:`2'den n'ye kadar (ya da karekökü kadar) bir bölen bulursan False döndür.`,starter:`def asal_mi(n):
    if n < 2:
        return False
    # bölen ara
    return True


print(asal_mi(17))
`,tests:[{name:`asal_mi(2) True vermeli`,code:`assert asal_mi(2) is True, "2 en küçük asal sayıdır."`},{name:`asal_mi(1) False vermeli`,code:`assert asal_mi(1) is False, "1 asal sayı değildir."`},{name:`asal_mi(21) False vermeli`,code:`assert asal_mi(21) is False, "21 = 3 x 7, asal değil. Bölen arıyor musun?"`},{name:`asal_mi(97) True vermeli`,code:`assert asal_mi(97) is True, "97 asaldır. Döngü aralığını kontrol et."`}],xp:60,bits:30},{id:`py-boy-sirasi`,title:`Robot boy sırası`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-algo`,outcome:`Basit bir sıralama algoritmasını (seçmeli ya da kabarcık) uygular.`,minutes:25,summary:`sorted() kullanmadan küçükten büyüğe sırala.`,instructions:`Robotlar boy sırasına girecek!
sirala(sayilar) fonksiyonu sayıları küçükten büyüğe sıralanmış YENİ bir liste döndürsün.
sorted() ve .sort() KULLANMA; kendi sıralama algoritmanı yaz.
Asıl liste değişmemeli (önce kopyala: liste = sayilar[:]).`,hint:`Kabarcık sıralama: komşu iki sayı ters sıradaysa yerlerini değiştir, bunu liste sıralanana kadar tekrarla.`,starter:`def sirala(sayilar):
    liste = sayilar[:]  # kopya
    # sıralama algoritmanı yaz
    return liste


print(sirala([5, 1, 4, 2]))
`,tests:[{name:`sirala([5, 1, 4, 2]) [1, 2, 4, 5] vermeli`,code:`assert sirala([5, 1, 4, 2]) == [1, 2, 4, 5], f"[1, 2, 4, 5] bekliyordum, {sirala([5, 1, 4, 2])} geldi."`},{name:`Tekrarlı sayılarla çalışmalı`,code:`assert sirala([3, 1, 3, 2]) == [1, 2, 3, 3], "Aynı sayılar yan yana durmalı."`},{name:`Boş liste boş kalmalı`,code:`assert sirala([]) == [], "Boş liste için boş liste döndür."`},{name:`Asıl liste değişmemeli`,code:`asil = [9, 8, 7]
sirala(asil)
assert asil == [9, 8, 7], "Asıl listeyi değiştirdin. Önce kopyasını al: liste = sayilar[:]"`}],xp:70,bits:35},{id:`py-araya-sokma`,title:`Sayfa sayısı sıralaması`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-algo`,outcome:`Araya sokma (insertion) sıralama algoritmasını büyükten küçüğe sıralama için uygular.`,minutes:25,summary:`sorted() olmadan büyükten küçüğe sırala.`,instructions:`Okuma yarışması panosunda sayfa sayıları büyükten küçüğe dizilecek.
sirala_azalan(sayfalar) fonksiyonu YENİ bir liste döndürsün; asıl liste değişmesin.
sorted() ve .sort() KULLANMA.
Araya sokma yöntemi: her sayıyı, kendinden önceki sıralı kısımda doğru yere kaydır.`,hint:`i = 1'den başla: anahtar = liste[i], j = i - 1. liste[j] < anahtar oldukça elemanı sağa kaydır, sonra anahtarı boşluğa koy.`,starter:`def sirala_azalan(sayfalar):
    liste = sayfalar[:]  # kopya
    # araya sokma sıralaması
    return liste


print(sirala_azalan([120, 300, 45, 210]))
`,tests:[{name:`Büyükten küçüğe sıralamalı`,code:`r = sirala_azalan([120, 300, 45, 210])
assert r == [300, 210, 120, 45], f"[300, 210, 120, 45] bekliyordum, {r} geldi."`},{name:`Tekrarlı sayılarla çalışmalı`,code:`assert sirala_azalan([5, 9, 5, 1]) == [9, 5, 5, 1], "Aynı sayılar yan yana durmalı."`},{name:`Boş liste boş kalmalı`,code:`assert sirala_azalan([]) == [], "Boş liste için boş liste döndür."`},{name:`Asıl liste değişmemeli`,code:`a = [1, 2, 3]
sirala_azalan(a)
assert a == [1, 2, 3], "Asıl listeyi değiştirdin. Kopya üzerinde çalış."`}],xp:70,bits:35},{id:`py-ikili-arama`,title:`Kütüphane kataloğu`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-algo`,outcome:`Sıralı listede ikili arama algoritmasını uygular; adım sayısını doğrusal aramayla karşılaştırır.`,minutes:25,summary:`Sıralı katalogda ikili aramayla kitap numarası bul.`,instructions:`Kütüphane kataloğundaki kitap numaraları KÜÇÜKTEN BÜYÜĞE sıralı.
ikili_ara(liste, hedef) fonksiyonu (indeks, adim) ikilisini döndürsün:
- indeks: hedefin konumu; yoksa -1
- adim: ortadaki elemana kaç kez baktığın
Her adımda aralığın ortasına bak; hedef küçükse sol yarıda, büyükse sağ yarıda devam et.
Başlangıç kodu doğrusal arama yapıyor: doğru sonuç verir ama çok adım atar!`,hint:`alt = 0, ust = len(liste) - 1. while alt <= ust: orta = (alt + ust) // 2, adim += 1, sonra karşılaştır.`,starter:`def ikili_ara(liste, hedef):
    adim = 0
    # bunu ikili aramaya çevir
    for i in range(len(liste)):
        adim += 1
        if liste[i] == hedef:
            return (i, adim)
    return (-1, adim)


print(ikili_ara([3, 8, 15, 21, 42], 21))
`,tests:[{name:`Var olan numaranın indeksi`,code:`assert ikili_ara([3, 8, 15, 21, 42], 21)[0] == 3, "21 listenin 3. indeksinde."`},{name:`Olmayan numara -1 vermeli`,code:`assert ikili_ara([3, 8, 15, 21, 42], 10)[0] == -1, "10 katalogda yok; -1 döndür."`},{name:`1000 kitapta en fazla 11 adım`,code:`k = list(range(0, 2000, 2))
i, a = ikili_ara(k, 1998)
assert i == 999 and a <= 11, f"İndeks 999 olmalı ve en fazla 11 adım sürmeli; {a} adım attın."`},{name:`Boş katalog (-1, 0) vermeli`,code:`assert ikili_ara([], 5) == (-1, 0), "Boş listede hiç bakmadan (-1, 0) döndür."`}],xp:70,bits:35},{id:`py-sirali-birlestir`,title:`İki şubenin sıralaması`,stage:`lise`,grades:[11,12],kind:`python`,unit:`p-algo`,outcome:`İki sıralı listeyi tek geçişte birleştiren (merge) algoritmayı yazar.`,minutes:22,summary:`Sıralı iki listeyi sorted() olmadan birleştir.`,instructions:`İki şubenin koşu süreleri (saniye) ayrı ayrı küçükten büyüğe sıralı.
birlestir(a, b) iki listeyi sıralı TEK bir listede birleştirsin.
sorted() ve .sort() KULLANMA: iki listenin başındaki elemanları karşılaştır, küçüğü sonuca ekle.
Asıl listeler değişmemeli.`,hint:`i ve j adında iki gösterge tut. Liste bitince diğerinin kalanını ekle: sonuc += a[i:]`,starter:`def birlestir(a, b):
    sonuc = []
    i = 0
    j = 0
    # karşılaştırarak birleştir
    return sonuc


print(birlestir([12, 15, 19], [11, 16, 20]))
`,tests:[{name:`İki liste sıralı birleşmeli`,code:`r = birlestir([12, 15, 19], [11, 16, 20])
assert r == [11, 12, 15, 16, 19, 20], f"Beklenen [11, 12, 15, 16, 19, 20], gelen {r}"`},{name:`Bir liste boşsa diğeri dönmeli`,code:`assert birlestir([], [3, 5]) == [3, 5] and birlestir([4], []) == [4], "Boş listede kalanları eklemeyi unutma."`},{name:`Eşit süreler korunmalı`,code:`assert birlestir([1, 4, 4], [2, 4]) == [1, 2, 4, 4, 4], "Aynı süreler kaybolmamalı."`},{name:`Asıl listeler değişmemeli`,code:`a = [1, 3]
b = [2]
birlestir(a, b)
assert a == [1, 3] and b == [2], "Asıl listelerden eleman silme ya da ekleme."`}],xp:64,bits:32},t({id:`py-kabarcik`,title:`Kabarcık sıralaması`,unit:`p-algo`,grades:[10,11,12],outcome:`Kabarcık sıralama algoritmasını uygular ve yapılan takas sayısını izler.`,minutes:15,summary:`Sırala ve takasları say.`,instructions:`kabarcik(liste) fonksiyonu kabarcık sıralamayla küçükten büyüğe sıralanmış YENİ listeyi ve yapılan takas sayısını döndürsün: (sirali, takas)
Yalnızca yan yana iki eleman yer değiştirince takas sayılır. sorted() ve sort() kullanma.`,hint:`Kopya al: l = list(liste). İç içe iki döngü; l[j] > l[j+1] ise değiştir ve takas += 1.`,starter:`def kabarcik(liste):
    l = list(liste)
    takas = 0
    return l, takas
`,tests:[[`[3, 2, 1] → ([1, 2, 3], 3)`,`assert kabarcik([3, 2, 1]) == ([1, 2, 3], 3)`],[`Sıralı liste → 0 takas`,`assert kabarcik([1, 2, 3, 4]) == ([1, 2, 3, 4], 0)`],[`[4, 1, 3, 2] → 4 takas`,`assert kabarcik([4, 1, 3, 2]) == ([1, 2, 3, 4], 4)`],[`Asıl liste değişmemeli`,`a = [2, 1]
kabarcik(a)
assert a == [2, 1]`]]}),t({id:`py-secmeli-siralama`,title:`Seçmeli sıralama`,unit:`p-algo`,grades:[11,12],outcome:`Problemi yardımcı fonksiyona bölerek seçmeli sıralamayı uygular.`,minutes:15,summary:`En küçüğü bul, başa al, tekrarla.`,instructions:`en_kucuk_indeks(liste, bas) bas indeksinden sonuna kadar en küçük elemanın indeksini döndürsün.
secmeli(liste) bu fonksiyonu kullanarak listeyi yerinde sıralasın ve listeyi döndürsün.`,hint:`Her i için: k = en_kucuk_indeks(liste, i); liste[i], liste[k] = liste[k], liste[i]`,starter:`def en_kucuk_indeks(liste, bas):
    pass

def secmeli(liste):
    return liste
`,tests:[[`en_kucuk_indeks([5, 3, 8, 1], 0) → 3`,`assert en_kucuk_indeks([5, 3, 8, 1], 0) == 3`],[`en_kucuk_indeks([5, 3, 8, 9], 2) → 2`,`assert en_kucuk_indeks([5, 3, 8, 9], 2) == 2`],[`secmeli([4, 2, 9, 1])`,`assert secmeli([4, 2, 9, 1]) == [1, 2, 4, 9]`],[`Tekrarlı elemanlar`,`assert secmeli([3, 1, 3, 0]) == [0, 1, 3, 3]`]]}),t({id:`py-ikili-arama-adim`,title:`Kaç adımda buldun?`,unit:`p-algo`,grades:[11,12],outcome:`İkili aramayı uygular; adım sayısının liste uzunluğunun logaritmasıyla büyüdüğünü görür.`,minutes:15,summary:`İkili arama + karşılaştırma sayısı.`,instructions:`ara(liste, hedef) sıralı listede ikili arama yapsın ve (indeks, adim) döndürsün.
Bulamazsa indeks -1 olsun. Her orta eleman bakışı bir adımdır.
100 elemanlı listede hiçbir arama 7 adımı geçmemeli.`,hint:`bas = 0, son = len(liste) - 1; while bas <= son: orta = (bas + son) // 2 …`,starter:`def ara(liste, hedef):
    adim = 0
    for i in range(len(liste)):
        adim += 1
        if liste[i] == hedef:
            return i, adim
    return -1, adim
`,tests:[[`Bulunan indeks doğru`,`l = list(range(0, 200, 2))
assert ara(l, 64)[0] == 32 and ara(l, 0)[0] == 0 and ara(l, 198)[0] == 99`],[`Olmayan → -1`,`assert ara([1, 3, 5], 4)[0] == -1 and ara([], 1)[0] == -1`],[`En fazla 7 adım`,`l = list(range(100))
assert max(ara(l, h)[1] for h in range(-1, 101)) <= 7, "Doğrusal arama çok adım atıyor; ikili aramayı kullan."`]]}),t({id:`py-fibonacci`,title:`Fibonacci tavşanları`,unit:`p-algo`,grades:[9,10],outcome:`Önceki iki değerden yeni değeri üreten yinelemeli (döngülü) algoritma yazar.`,minutes:10,summary:`n. Fibonacci sayısını hızlıca bul.`,instructions:`fib(n) n. Fibonacci sayısını döndürsün: fib(0) = 0, fib(1) = 1, sonra her sayı önceki ikisinin toplamı.
fib(50) bile hemen hesaplanmalı: döngü kullan.`,hint:`a, b = 0, 1 ile başla; n kez a, b = b, a + b yap; a'yı döndür.`,starter:`def fib(n):
    pass
`,tests:[[`fib(0), fib(1)`,`assert fib(0) == 0 and fib(1) == 1`],[`fib(10) 55`,`assert fib(10) == 55`],[`fib(50)`,`assert fib(50) == 12586269025`]]}),t({id:`py-asal-elek`,title:`Asal sayı eleği`,unit:`p-algo`,grades:[10,11,12],outcome:`Eratosthenes eleği ya da bölünebilirlik denetimiyle bir aralıktaki asal sayıları listeler.`,minutes:12,summary:`n'ye kadar tüm asal sayılar.`,instructions:`asallar(n) 2'den n'ye kadar (n dahil) asal sayıları küçükten büyüğe liste olarak döndürsün.
n < 2 ise boş liste dönsün.`,hint:`Eleği dene: [True] * (n + 1) listesi kur, her asalın katlarını False yap.`,starter:`def asallar(n):
    return []
`,tests:[[`asallar(20)`,`assert asallar(20) == [2, 3, 5, 7, 11, 13, 17, 19]`],[`asallar(2) ve asallar(1)`,`assert asallar(2) == [2] and asallar(1) == []`],[`1000'e kadar 168 asal`,`assert len(asallar(1000)) == 168`]]}),t({id:`py-ikili-sayi`,title:`Bilgisayarın dili: ikili`,unit:`p-algo`,grades:[9,10,11],outcome:`Bir sayıyı art arda 2'ye bölerek ikili (taban 2) gösterime çevirir.`,minutes:10,summary:`Ondalık sayıyı ikili metne çevir.`,instructions:`ikili(n) negatif olmayan n sayısının ikili gösterimini metin olarak döndürsün.
bin() ya da format() kullanma.
Örnek: 5 → "101", 0 → "0"`,hint:`Kalanları (n % 2) topla, n = n // 2 yap; kalanlar tersten okunur.`,starter:`def ikili(n):
    return ""
`,tests:[[`ikili(5) "101"`,`assert ikili(5) == "101"`],[`ikili(0) "0"`,`assert ikili(0) == "0"`],[`ikili(255) ve ikili(8)`,`assert ikili(255) == "11111111" and ikili(8) == "1000"`]]}),e({id:`tah-takas`,title:`Yer değiştirme`,unit:`p-algo`,grades:[9,10],outcome:`Demet atamasıyla iki değişkenin takasını izler.`,minutes:3,summary:`a - b kaç?`,hint:`İkinci satırdan sonra a ve b yer değiştirir.`,code:`a, b = 3, 7
a, b = b, a
print(a - b)
`,choices:[`-4`,`4`,`0`,`10`]}),e({id:`tah-ic-ice-dongu`,title:`İç içe sayaç`,unit:`p-algo`,grades:[10,11],outcome:`İç döngünün dış döngü değişkenine bağlı tekrar sayısını hesaplar.`,minutes:5,summary:`count kaç olur?`,hint:`i = 0 iken iç döngü hiç dönmez; i = 1 iken bir kez …`,code:`count = 0
for i in range(4):
    for j in range(i):
        count += 1
print(count)
`,choices:[`16`,`4`,`10`,`6`]}),n({id:`hata-ikili-arama`,title:`Sınırı aşan arama`,unit:`p-algo`,grades:[11,12],outcome:`İkili aramadaki sınır hatasını (son indeks) bulur.`,minutes:8,summary:`Büyük hedef aranınca IndexError.`,instructions:`ara(liste, hedef) ikili aramayla indeksi, yoksa -1 döndürmeli.
Listedeki en büyük sayıdan büyük bir hedef aranınca IndexError veriyor. Düzelt.`,hint:`Son geçerli indeks len(liste) - 1'dir.`,starter:`def ara(liste, hedef):
    bas = 0
    son = len(liste)
    while bas <= son:
        orta = (bas + son) // 2
        if liste[orta] == hedef:
            return orta
        if liste[orta] < hedef:
            bas = orta + 1
        else:
            son = orta - 1
    return -1
`,tests:[[`ara([1, 3, 5, 7], 7) → 3`,`assert ara([1, 3, 5, 7], 7) == 3`],[`ara([1, 3, 5], 9) → -1`,`assert ara([1, 3, 5], 9) == -1`],[`ara([2], 2) → 0 ve ara([], 1) → -1`,`assert ara([2], 2) == 0 and ara([], 1) == -1`]]})];export{r as TASKS};