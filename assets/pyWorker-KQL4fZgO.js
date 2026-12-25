const e=String.raw`
import io, json, contextlib, traceback

_YH_TURLER = {
    "SyntaxError": "Yazım hatası", "IndentationError": "Girinti hatası", "TabError": "Girinti hatası",
    "NameError": "Tanımsız ad", "UnboundLocalError": "Tanımsız ad", "TypeError": "Tür hatası",
    "ValueError": "Değer hatası", "ZeroDivisionError": "Sıfıra bölme", "IndexError": "Sıra (indeks) hatası",
    "KeyError": "Anahtar hatası", "AttributeError": "Özellik hatası", "RecursionError": "Çok derin özyineleme",
}

def _yh_kisa(e):
    satir = None
    if isinstance(e, SyntaxError) and e.filename == "<kodun>":
        satir = e.lineno
    for fr in traceback.extract_tb(e.__traceback__):
        if fr.filename == "<kodun>":
            satir = fr.lineno
    ad = type(e).__name__
    tur = _YH_TURLER.get(ad)
    mesaj = e.msg if isinstance(e, SyntaxError) else str(e)
    bas = (str(satir) + ". satır: ") if satir else ""
    etiket = (tur + " (" + ad + ")") if tur else ad
    return bas + etiket + ((": " + mesaj) if mesaj else "")

_YH_DEGER_TURLERI = (int, float, str, bool, type(None))

def _yh_deger_uygun(d):
    if type(d) in _YH_DEGER_TURLERI:
        return True
    if type(d) in (list, tuple):
        return all(_yh_deger_uygun(x) for x in d)
    if type(d) is dict:
        return all(_yh_deger_uygun(k) and _yh_deger_uygun(v) for k, v in d.items())
    return False

def _yh_yeniden_yap(kod, yerlesik):
    """Gizli testler için: öğrencinin kodunu, en üst düzeydeki bazı değişkenlerin ilk atamasını değiştirerek yeniden
    çalıştırır. Sabit değer yazdıran (ezber) kod böylece yakalanır. Dönüş: (çıktı, ad alanı)."""
    import re as _re
    def _yh_yeniden(**degerler):
        yeni = kod
        for ad, deger in degerler.items():
            if not _yh_deger_uygun(deger):
                raise TypeError("Geçersiz test değeri.")
            desen = _re.compile(r"^(" + _re.escape(ad) + r")[ \t]*=(?!=).*$", _re.M)
            if not desen.search(yeni):
                raise AssertionError(ad + " değişkenini bulamadım. Başlangıç kodundaki değişken adlarını koru.")
            yeni = desen.sub(lambda m: m.group(1) + " = " + repr(deger), yeni, count=1)
        ns2 = {"__name__": "__main__"}
        if yerlesik is not None:
            ns2["__builtins__"] = yerlesik
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            exec(compile(yeni, "<kodun>", "exec"), ns2)
        ns2["__cikti__"] = buf.getvalue()
        return buf.getvalue(), ns2
    return _yh_yeniden

def _yh_calistir(kod, testler_json, yerlesik=None):
    testler = json.loads(testler_json)
    ns = {"__name__": "__main__"}
    if yerlesik is not None:
        ns["__builtins__"] = yerlesik  # sunucu yalıtımı: kısıtlı builtins (server/src/pyWorker.js)
    buf = io.StringIO()
    hata = None
    try:
        derlenmis = compile(kod, "<kodun>", "exec")
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            exec(derlenmis, ns)
    except BaseException as e:
        hata = _yh_kisa(e)
    cikti = buf.getvalue()
    ns["__cikti__"] = cikti
    # testlerden hemen önce konur (öğrenci kodu bu adı ezip sahte sonuç döndüremesin)
    ns["_yh_yeniden"] = _yh_yeniden_yap(kod, yerlesik)
    ns["_yh_kod"] = kod  # gizli testler kodun yapısına bakabilir (ör. döngü kullanılmış mı)
    sonuclar = []
    for t in testler:
        if hata is not None:
            sonuclar.append({"name": t["name"], "passed": False, "message": "Önce kodundaki hatayı düzelt."})
            continue
        try:
            with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                exec(compile(t["code"], "<test>", "exec"), ns)
            sonuclar.append({"name": t["name"], "passed": True, "message": ""})
        except AssertionError as e:
            sonuclar.append({"name": t["name"], "passed": False, "message": str(e) or "Beklenen sonuç çıkmadı."})
        except BaseException as e:
            sonuclar.append({"name": t["name"], "passed": False, "message": _yh_kisa(e)})
    return json.dumps({"output": cikti, "error": hata, "tests": sonuclar}, ensure_ascii=False)
`,t=new URL(`../pyodide/`,import.meta.url).href,n=self;let r=null;n.addEventListener(`message`,e=>{let t=e.data;if(!r)n.postMessage({type:`crash`,id:t.id,message:`Python henüz hazır değil.`});else try{let e=String(r(t.code,JSON.stringify(t.tests)));n.postMessage({type:`result`,id:t.id,json:e})}catch(e){let r=e instanceof Error?e.message:String(e),i=r.trim().split(`
`).pop()??r;n.postMessage({type:`crash`,id:t.id,message:i})}}),async function(){try{let i=await(await import(
/* @vite-ignore */
t+`pyodide.mjs`)).loadPyodide({indexURL:t,packageBaseUrl:t});i.setStdout?.({batched:()=>{}}),i.setStderr?.({batched:()=>{}}),i.runPython(e),r=i.globals.get(`_yh_calistir`),n.postMessage({type:`ready`})}catch(e){n.postMessage({type:`loadError`,message:e instanceof Error?e.message:String(e)})}}();