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
`,t=2e3,n={f:100,l:80},r={beyaz:`beyaz`,kirmizi:`kırmızı`,yesil:`yeşil`,mavi:`mavi`,sari:`sarı`,siyah:`siyah`};var i=class extends Error{code;constructor(e,t){super(e+`: `+t),this.code=e}};const a=e=>e*Math.PI/180,o=e=>Math.round(e*1e3)/1e3,s=(e,t,n)=>Math.min(Math.max(e,t),n),c=(e,t,n)=>e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h;function l(e,t,n,r){let i=s(e,r.x,r.x+r.w),a=s(t,r.y,r.y+r.h);return(e-i)**2+(t-a)**2<n*n}function u(e,t){let n=(e-t)%360;return n>180&&(n-=360),n<-180&&(n+=360),n}var d=class{f;o;x;y;h;vl=0;vr=0;wl=0;wr=0;arm=0;carry=-1;t=0;enc=0;encZero=0;bumps=0;halted=!1;cubes;log=[];frames=[];reads=0;visitIdx=0;corridorOk=!0;reached=/* @__PURE__ */ new Set;finished=!1;bandOk=!0;bandSeen=!1;limit;goals;bias;constructor(e,t={}){this.f=e,this.o=t,this.x=e.start.x,this.y=e.start.y,this.h=e.start.h,this.cubes=e.cubes.map(e=>({x:e.x,y:e.y})),this.limit=t.limitMs??6e4,this.goals=t.goals??[],this.bias=s(e.bias??0,0,.3),this.monitor(),t.record!==!1&&this.frame()}read(){if(++this.reads>2e4)throw new i(`YH_LOOP`,`Robot hiç beklemeden çok fazla sensör okudu. Döngüne robot.wait(20) ekle.`)}distance(){return this.read(),this.rawDistance(this.h)}sideDistance(){return this.read(),this.rawDistance(this.h+90)}color(){return this.read(),this.rawColor()}colorSide(e){return this.read(),this.sideColor(e)}heading(){return this.read(),Math.round((this.h%360+360)%360*10)/10}encoder(){return this.read(),Math.round(this.enc-this.encZero)}time(){return this.read(),this.t}rawColor(){return this.colorAt(this.x,this.y)}colorAt(e,t){for(let n=this.f.zones.length-1;n>=0;n--){let r=this.f.zones[n];if(c(e,t,r))return r.color}return`beyaz`}rawDistance(e){let n=Math.sin(a(e)),r=Math.cos(a(e)),i=this.x+n*120,o=this.y+r*120,c=t,l=this.f.w,u=this.f.h;n>1e-9&&(c=Math.min(c,(l-i)/n)),n<-1e-9&&(c=Math.min(c,-i/n)),r>1e-9&&(c=Math.min(c,(u-o)/r)),r<-1e-9&&(c=Math.min(c,-o/r));for(let e of this.f.walls){let t=-1/0,a=1/0,s=[[i,n,e.x,e.x+e.w],[o,r,e.y,e.y+e.h]],l=!1;for(let[e,n,r,i]of s){if(Math.abs(n)<1e-9){if(e<r||e>i){l=!0;break}continue}let o=(r-e)/n,s=(i-e)/n;o>s&&([o,s]=[s,o]),t=Math.max(t,o),a=Math.min(a,s)}!l&&a>=Math.max(t,0)&&(c=Math.min(c,Math.max(t,0)))}return this.cubes.forEach((e,t)=>{if(t===this.carry)return;let a=e.x-i,s=e.y-o,l=a*n+s*r;if(l<0)return;let u=a*a+s*s-l*l;u>2500||(c=Math.min(c,l-Math.sqrt(2500-u)))}),Math.round(s(c,0,t))}noDrive(e){if(this.o.noDrive)throw new i(`YH_API`,`Bu görevde robot.${e}() kapalı: motorları robot.tank() ve robot.wait() ile sür.`)}alive(){if(this.halted)throw new i(`YH_HALT`,`Süre doldu.`)}drive(e){this.noDrive(`drive`),this.alive(),this.brake();let t=Math.round(Number(e)||0);this.log.push([`d`,t]);let n=Math.sign(t),r=Math.abs(t);for(;r>1e-9;){let e=Math.min(r,6),t=n*e*1e3/20;if(!this.step(t,t))break;r-=e}}turn(e){this.noDrive(`turn`),this.alive(),this.brake();let t=Math.round(Number(e)||0);this.log.push([`t`,t]);let n=Math.sign(t),r=Math.abs(t);for(;r>1e-9;){let e=Math.min(r,2.4);this.h=o(this.h+n*e),r-=e,this.tick(!1)}}tank(e,t){this.alive(),this.vl=Math.round(s(Number(e)||0,-100,100)),this.vr=Math.round(s(Number(t)||0,-100,100)),this.log.push([`k`,this.vl,this.vr])}wait(e){this.alive();let t=Math.round(s(Number(e)||0,0,6e4));this.log.push([`w`,t]);let n=Math.ceil(t/20);for(let e=0;e<n;e++)this.motorStep()}brake(){this.vl=0,this.vr=0,this.wl=0,this.wr=0}motorStep(){this.wl=o(this.wl+s(this.vl*500/100-this.wl,-20,20)),this.wr=o(this.wr+s(this.vr*500/100-this.wr,-20,20)),this.step(this.wl,this.wr)}settle(){if(!this.halted){this.vl=0,this.vr=0;try{for(let e=0;(this.wl!==0||this.wr!==0)&&e<100;e++)this.motorStep()}catch(e){if(!(e instanceof i))throw e}}}stop(){this.alive(),this.vl=0,this.vr=0,this.log.push([`s`])}resetEncoder(){this.alive(),this.encZero=this.enc,this.log.push([`z`])}armUp(){if(this.alive(),this.log.push([`u`]),this.carry<0){let e=this.x+Math.sin(a(this.h))*180,t=this.y+Math.cos(a(this.h))*180,n=-1,r=75;this.cubes.forEach((i,a)=>{let o=Math.hypot(i.x-e,i.y-t);o<=r&&(r=o,n=a)}),n>=0&&(this.carry=n)}this.armMove(1)}armDown(){this.alive(),this.log.push([`a`]),this.armMove(0),this.carry=-1}armMove(e){for(let t=0;t<20;t++)this.arm=o(s(this.arm+(e>this.arm?1:-1)/20,0,1)),this.motorStep();this.arm=e}gyroDrive(e){this.alive(),this.brake();let t=this.h,n=Math.sign(e),r=Math.abs(e);for(;r>1e-9;){let e=Math.min(r,6),i=n*e*1e3/20,a=s(u(t,this.h)*8,-80,80)*n;if(!this.step(i+a,(i-a)/(1-this.bias)))break;r-=e}}driveUntil(e,t=3e3){this.alive(),this.brake();let n=0;for(;n<t&&!this.cond(e)&&this.step(300,300);)n+=6}sideColor(e){let t=a(this.h),r=n.f,i=n.l*e;return this.colorAt(this.x+Math.sin(t)*r+Math.cos(t)*i,this.y+Math.cos(t)*r-Math.sin(t)*i)}cond(e){if(e.s===`renk`)return this.rawColor()===e.v;if(e.s===`renkSol`)return this.sideColor(-1)===e.v;if(e.s===`renkSag`)return this.sideColor(1)===e.v;let t=this.rawDistance(this.h);return e.s===`mesafeAz`?t<Number(e.v)*10:t>Number(e.v)*10}step(e,t){let n=.02,r=t*(1-this.bias),i=(e+r)/2,s=(e-r)/220*(180/Math.PI),c=this.h+s*n/2,l=this.h+s*n,u=this.x+Math.sin(a(c))*i*n,d=this.y+Math.cos(a(c))*i*n,f=Math.abs(i)<1e-9||this.free(u,d),p=[];if(f&&Math.abs(i)>1e-9){let e=this.push(u,d);e?p=e:f=!1}if(f){this.x=o(u),this.y=o(d),this.h=o(l);for(let e of p)this.cubes[e.i]={x:o(e.x),y:o(e.y)};this.enc+=i*n}else this.bumps++;return this.tick(!0),f}free(e,t){return e<120||t<120||e>this.f.w-120||t>this.f.h-120?!1:!this.f.walls.some(n=>l(e,t,120,n))}cubeFree(e,t,n){return e<50||t<50||e>this.f.w-50||t>this.f.h-50||this.f.walls.some(n=>l(e,t,50,n))?!1:this.cubes.every((r,i)=>i===n||i===this.carry||Math.hypot(r.x-e,r.y-t)>=100-1e-6)}push(e,t){let n=[];for(let r=0;r<this.cubes.length;r++){if(r===this.carry)continue;let i=this.cubes[r],o=i.x-e,s=i.y-t,c=Math.hypot(o,s);if(c>=170)continue;c<1e-6?(o=Math.sin(a(this.h)),s=Math.cos(a(this.h))):(o/=c,s/=c);let l=e+o*170.01,u=t+s*170.01;if(!this.cubeFree(l,u,r))return null;n.push({i:r,x:l,y:u})}return n}tick(e){if(this.reads=0,this.t+=20,this.carry>=0&&(this.cubes[this.carry]={x:o(this.x+Math.sin(a(this.h))*180),y:o(this.y+Math.cos(a(this.h))*180)}),this.monitor(),this.o.record!==!1&&this.frame(),this.t>=this.limit)throw this.halted=!0,new i(`YH_HALT`,`Süre doldu.`);if(this.finished)throw new i(`YH_HALT`,`Bitişe ulaştı.`)}monitor(){for(let e of this.goals)if(e.g===`visit`){let t=e.pts[this.visitIdx];t&&Math.hypot(this.x-t[0],this.y-t[1])<=e.r&&this.visitIdx++}else e.g===`reachColor`?this.colorAt(this.x,this.y)===e.color&&(this.reached.add(e.color),e.stop&&(this.finished=!0)):e.g===`corridor`?c(this.x,this.y,e.rect)||(this.corridorOk=!1):e.g===`band`&&this.y>=e.from&&this.y<=e.to&&(this.bandSeen=!0,Math.abs(this.rawDistance(this.h+90)-e.target)>e.tol&&(this.bandOk=!1))}frame(){let e=[];for(let t of this.cubes)e.push(t.x,t.y);this.frames.push({t:this.t,x:this.x,y:this.y,h:this.h,arm:this.arm,cubes:e,d:this.rawDistance(this.h),c:this.rawColor()})}evaluate(e){let t=[];this.halted&&!e&&t.push(`Süre doldu (${Math.round(this.limit/1e3)} sn).`);let n=this.cubes.filter((e,t)=>t!==this.carry);for(let e of this.goals)switch(e.g){case`endIn`:c(this.x,this.y,e.zone)||t.push(`Robot hedef bölgede durmadı.`);break;case`endOnColor`:this.rawColor()!==e.color&&t.push(`Robot ${r[e.color]} renkte durmadı.`);break;case`visit`:this.visitIdx<e.pts.length&&t.push(`Robot ${e.pts.length} noktanın ${this.visitIdx} tanesinden sırayla geçti.`);break;case`cubesIn`:{let r=n.filter(t=>c(t.x,t.y,e.zone)).length;r<e.n&&t.push(`Hedef bölgede ${r}/${e.n} küp var.`);break}case`cubesOnColor`:{let i=n.filter(t=>this.colorAt(t.x,t.y)===e.color).length;i<e.n&&t.push(`${r[e.color].toLocaleUpperCase(`tr`).slice(0,1)}${r[e.color].slice(1)} bölgede ${i}/${e.n} küp var.`);break}case`reachColor`:this.reached.has(e.color)||t.push(`Robot ${r[e.color]} bölgeye hiç ulaşmadı.`);break;case`noBump`:this.bumps>0&&t.push(`Robot bir yere çarptı.`);break;case`corridor`:this.corridorOk||t.push(`Robot yoldan saptı (şeridin dışına çıktı).`);break;case`band`:this.bandSeen&&this.bandOk||t.push(`Robot duvara ${e.target/10} cm (±${e.tol/10}) mesafeyi koruyamadı.`);break;case`stopNear`:{let n=this.rawDistance(this.h);(n<e.min||n>e.max)&&t.push(`Robot önündeki engele ${Math.round(n/10)} cm uzakta durdu; ${e.min/10}–${e.max/10} cm olmalıydı.`);break}case`within`:this.t>e.ms&&t.push(`Program ${e.ms/1e3} saniye içinde bitmeliydi (${(this.t/1e3).toFixed(1)} sn sürdü).`)}return t}result(e,t=null){this.settle();let n=t?[t]:this.evaluate(e);return{success:n.length===0,messages:n,frames:this.frames,timeMs:this.t,bumps:this.bumps,halted:this.halted,log:this.log,error:t}}};function f(e,t,n=!0){return new d(t,{goals:e.goals,limitMs:e.period??6e4,noDrive:e.noDrive,record:n})}const p=String.raw`
import io, json, contextlib
import _yh_robot as _r

class Robot:
    """Robot Sahası robotu. Uzunluk mm, açı derece (pozitif = sağa)."""
    def drive(self, mm): _r.drive(float(mm))
    def turn(self, derece): _r.turn(float(derece))
    def tank(self, sol, sag): _r.tank(float(sol), float(sag))
    def wait(self, ms): _r.wait(float(ms))
    def stop(self): _r.stop()
    def arm_up(self): _r.arm_up()
    def arm_down(self): _r.arm_down()
    def distance(self): return int(_r.distance())
    def side_distance(self): return int(_r.side_distance())
    def color(self): return str(_r.color())
    def color_left(self): return str(_r.color_left())
    def color_right(self): return str(_r.color_right())
    def heading(self): return float(_r.heading())
    def encoder(self): return int(_r.encoder())
    def reset_encoder(self): _r.reset_encoder()
    def time(self): return int(_r.time())

def _yh_robot_calistir(kod):
    ns = {"__name__": "__main__", "robot": Robot()}
    buf = io.StringIO()
    hata = None
    try:
        derlenmis = compile(kod, "<kodun>", "exec")
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            exec(derlenmis, ns)
    except BaseException as e:
        m = str(e)
        if "YH_HALT" in m:
            hata = None
        elif "YH_LOOP" in m or "YH_API" in m:
            parca = m.split("YH_LOOP: " if "YH_LOOP" in m else "YH_API: ", 1)
            hata = parca[1].splitlines()[0] if len(parca) > 1 else m
        else:
            hata = _yh_kisa(e)
    return json.dumps({"output": buf.getvalue(), "error": hata}, ensure_ascii=False)
`;function m(e){return{drive:t=>{e().drive(t)},turn:t=>{e().turn(t)},tank:(t,n)=>{e().tank(t,n)},wait:t=>{e().wait(t)},stop:()=>{e().stop()},arm_up:()=>{e().armUp()},arm_down:()=>{e().armDown()},distance:()=>e().distance(),side_distance:()=>e().sideDistance(),color:()=>e().color(),color_left:()=>e().colorSide(-1),color_right:()=>e().colorSide(1),heading:()=>e().heading(),encoder:()=>e().encoder(),reset_encoder:()=>{e().resetEncoder()},time:()=>e().time()}}function h(e,t,n,r,i){let a=f(n,r,!1);t(a);let o=JSON.parse(e(i));return{log:a.log.slice(),output:o.output,error:o.error}}const g=new URL(`../pyodide/`,import.meta.url).href,_=self;let v=null,y=null;_.addEventListener(`message`,e=>{let t=e.data;if(!v)_.postMessage({type:`crash`,id:t.id,message:`Python henüz hazır değil.`});else try{let e=t.spec.variants.map(e=>h(v,e=>{y=e},t.spec,e,t.code));_.postMessage({type:`result`,id:t.id,runs:e})}catch(e){let n=e instanceof Error?e.message:String(e);_.postMessage({type:`crash`,id:t.id,message:n.trim().split(`
`).pop()??n})}}),async function(){try{let t=await(await import(
/* @vite-ignore */
g+`pyodide.mjs`)).loadPyodide({indexURL:g,packageBaseUrl:g});t.setStdout?.({batched:()=>{}}),t.setStderr?.({batched:()=>{}}),t.registerJsModule(`_yh_robot`,m(()=>y)),t.runPython(e),t.runPython(p);let n=t.globals.get(`_yh_robot_calistir`);v=e=>String(n(e)),_.postMessage({type:`ready`})}catch(e){_.postMessage({type:`loadError`,message:e instanceof Error?e.message:String(e)})}}();