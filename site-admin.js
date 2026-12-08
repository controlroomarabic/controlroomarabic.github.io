/* CRS site editor: text overrides + hidden admin. Saves to the crs-content worker. */
(function(){
var API="https://crs-content.mahmoud-raghy.workers.dev";
var GEAR='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>';
var TK="crs-site-key", OV=null, BUSY=false, ROOT=null;
function tok(){try{return localStorage.getItem(TK)||""}catch(e){return""}}
function setTok(v){try{if(v)localStorage.setItem(TK,v);else localStorage.removeItem(TK)}catch(e){}}
function rootEl(){return document.getElementById("root")||document.body}
var SEL="h1,h2,h3,h4,p,li,blockquote,figcaption,strong";
var SKIP="nav,header,footer,button,a,.crsadm,.crs-foot";
function slots(){
  var r=rootEl(), out=[], i=0, els=r.querySelectorAll(SEL);
  for(var k=0;k<els.length;k++){
    var e=els[k];
    if(e.closest&&e.closest(SKIP))continue;
    var t=(e.textContent||"").replace(/\s+/g," ").trim();
    if(t.length<10)continue;
    if(!/[\u0600-\u06FFA-Za-z]/.test(t))continue;
    var inner=e.querySelector(SEL);
    if(inner)continue;
    out.push({k:"b"+i,e:e,t:t}); i++;
    if(i>=140)break;
  }
  return out;
}
function apply(){
  if(!OV)return;
  var s=slots(), changed=false;
  for(var i=0;i<s.length;i++){
    var v=OV[s[i].k];
    if(typeof v==="string"&&v&&s[i].t!==v){s[i].e.textContent=v;changed=true}
  }
  return changed;
}
function load(){
  fetch(API+"/site-content?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){
    if(j&&j.overrides)OV=j.overrides;
    apply();
  }).catch(function(){});
}
function watch(){
  var t=null, r=rootEl();
  if(!window.MutationObserver)return;
  new MutationObserver(function(){
    if(!OV||BUSY)return;
    clearTimeout(t); t=setTimeout(function(){BUSY=true;try{apply();syncSocial()}finally{BUSY=false}},120);
  }).observe(r,{childList:true,subtree:true});
}
function watchSocial(){
  if(!window.MutationObserver)return;
  var t=null;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(syncSocial,150)}).observe(rootEl(),{childList:true,subtree:true});
}
function el(t,a,x){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
function close(){if(ROOT){ROOT.remove();ROOT=null;document.documentElement.style.overflow=""}}
function wrap(title){
  close();
  ROOT=el("div",{"class":"crsadm"});
  ROOT.style.cssText="position:fixed;inset:0;z-index:99999;background:#0b1220;color:#e9f1ff;overflow:auto;font-family:system-ui,'Segoe UI',Tahoma,sans-serif;direction:rtl";
  var hd=el("div");hd.style.cssText="position:sticky;top:0;background:#111c31;padding:12px 14px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #22314d";
  var b=el("b",null,title);b.style.cssText="font-size:16px;flex:1";
  var x=el("button",null,"×");x.type="button";x.style.cssText="background:#22314d;color:#fff;border:0;border-radius:8px;width:34px;height:34px;font-size:18px";
  x.onclick=close;hd.appendChild(b);hd.appendChild(x);ROOT.appendChild(hd);
  document.body.appendChild(ROOT);
  return ROOT;
}
function screenKey(){
  wrap("إعداد الموقع");
  var d=el("div");d.style.cssText="padding:16px;line-height:1.9;font-size:14px";
  d.appendChild(el("p",null,"اكتب رمز التعديل مرة واحدة على الجهاز ده. هو نفسه رمز التطبيق."));
  var inp=el("input");inp.type="password";inp.placeholder="الرمز…";inp.style.cssText="width:100%;padding:12px;border-radius:10px;border:1px solid #2b3d5c;background:#0e1830;color:#fff;font-size:16px";
  d.appendChild(inp);
  var msg=el("p");msg.style.cssText="color:#ffb4b4;min-height:20px";d.appendChild(msg);
  var go=el("button",null,"حفظ الرمز");go.type="button";
  go.style.cssText="width:100%;padding:14px;border-radius:10px;border:0;background:#1f6feb;color:#fff;font-size:16px;font-weight:700";
  go.onclick=function(){
    var v=(inp.value||"").trim();
    if(v.length<8){msg.textContent="الرمز لازم يكون 8 حروف على الأقل.";return}
    go.disabled=true;msg.style.color="#9db2d4";msg.textContent="بنتأكد من الرمز…";
    fetch(API+"/site-content",{headers:{"x-key":v},cache:"no-store"}).then(function(r){
      if(r.status===401){go.disabled=false;msg.style.color="#ffb4b4";msg.textContent="الرمز غلط. جرّب تاني.";return null}
      if(!r.ok){go.disabled=false;msg.style.color="#ffb4b4";msg.textContent="مش عارف أتأكد من الرمز ("+r.status+").";return null}
      return r.json().catch(function(){return null});
    }).then(function(j){
      if(j&&j.overrides)OV=j.overrides;
      if(go.disabled===false)return;
      setTok(v);syncIcon();openEditor();
    }).catch(function(){go.disabled=false;msg.style.color="#ffb4b4";msg.textContent="مش عارف أوصل. جرّب تاني."});
  };
  d.appendChild(go);ROOT.appendChild(d);
  setTimeout(function(){inp.focus()},200);
}
function openEditor(){
  wrap("تعديل الموقع");
  var s=slots(), d=el("div");d.style.cssText="padding:14px;display:flex;flex-direction:column;gap:14px";
  var note=el("p",null,"عدّل اللي عايزه وسيب الباقي زي ما هو. الأرقام بتتغير لو الصفحة اتغيّرت.");note.style.cssText="font-size:13px;color:#9db2d4;margin:0";
  d.appendChild(note);
  var inputs=[];
  for(var i=0;i<s.length;i++){
    var row=el("div");row.style.cssText="border:1px solid #22314d;border-radius:10px;padding:10px;background:#0e1830";
    var lab=el("div",null,(i+1)+" · "+s[i].t.slice(0,60));lab.style.cssText="font-size:12px;color:#8ea6c9;margin-bottom:6px";
    var ta=el("textarea");ta.value=OV&&OV[s[i].k]?OV[s[i].k]:s[i].t;ta.rows=2;
    ta.style.cssText="width:100%;padding:10px;border-radius:8px;border:1px solid #2b3d5c;background:#0b1220;color:#e9f1ff;font-size:15px;font-family:inherit";
    row.appendChild(lab);row.appendChild(ta);d.appendChild(row);
    inputs.push({k:s[i].k,ta:ta,orig:s[i].t});
  }
  var st=el("div");st.style.cssText="min-height:22px;font-size:14px;color:#9fe6b4";
  var save=el("button",null,"حفظ ونشر");save.type="button";
  save.style.cssText="position:sticky;bottom:12px;padding:15px;border-radius:12px;border:0;background:#1f6feb;color:#fff;font-size:17px;font-weight:800";
  save.onclick=function(){
    var ov={};
    for(var i=0;i<inputs.length;i++){
      var v=(inputs[i].ta.value||"").trim();
      if(v&&v!==inputs[i].orig)ov[inputs[i].k]=v;
    }
    var t=tok();
    if(!t){st.textContent="مفيش رمز محفوظ.";return}
    save.disabled=true;st.textContent="بننشر…";
    fetch(API+"/site-save",{method:"POST",headers:{"x-key":t,"content-type":"application/json"},body:JSON.stringify({overrides:ov})})
      .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{s:r.status,j:j}})})
      .then(function(a){
        save.disabled=false;
        if(a.s===200&&a.j&&a.j.ok){OV=ov;apply();st.textContent="تم النشر ✓ هتشوفه في الصفحة دلوقتي."}
        else if(a.s===403){st.textContent="الرمز مش مقبول. غيّره من الإعداد."}
        else if(a.s===404){st.textContent="الحفظ لسه مش متاح على الموقع."}
        else{st.textContent="النشر فشل ("+a.s+"). جرّب تاني."}
      }).catch(function(){save.disabled=false;st.textContent="مش عارف أوصل. جرّب تاني."});
  };
  d.appendChild(st);d.appendChild(save);ROOT.appendChild(d);
}

/* discreet admin icon: rendered only on a device that already has the passcode */
var ICON=null;
function syncIcon(){
  var has=!!tok();
  if(has&&!ICON){
    ICON=document.createElement("button");
    ICON.type="button";
    ICON.setAttribute("aria-label","تعديل الموقع");
    ICON.innerHTML=GEAR;
    ICON.style.cssText="position:fixed;top:8px;right:8px;z-index:99998;width:30px;height:30px;border-radius:50%;border:1px solid rgba(232,241,242,.22);background:rgba(11,18,32,.55);color:#e8f1f2;line-height:0;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)";
    ICON.onclick=function(ev){ev.stopPropagation();openEditor()};
    document.body.appendChild(ICON);
  }else if(!has&&ICON){ICON.remove();ICON=null}
}


/* Instagram in the social links row, same markup as the others */
var IGURL="https://www.instagram.com/control.room.arabic/";
function syncSocial(){
  var links=document.querySelectorAll("a.crs-sub-link"), ref=null;
  for(var i=0;i<links.length;i++){
    if(links[i].href===IGURL)return;
    if(/linkedin\.com/i.test(links[i].href))ref=links[i];
  }
  if(!ref||!ref.parentNode)return;
  var a=document.createElement("a");
  a.className=ref.className;
  a.href=IGURL;a.target="_blank";a.rel="noopener noreferrer";
  a.textContent="إنستجرام";
  ref.parentNode.insertBefore(a,ref.nextSibling);
}

/* hidden entry: 5 quick taps near the top of the page, or #adm */
var taps=0,last=0;
function tap(e){
  var y=(e.clientY||0);
  if(y>160)return;
  var now=Date.now();
  if(now-last>3000)taps=0;
  last=now;taps++;
  if(taps>=5){taps=0;tok()?openEditor():screenKey()}
}
document.addEventListener("click",tap,true);
document.addEventListener("touchstart",function(e){var t=e.touches&&e.touches[0];if(t)tap({clientY:t.clientY})},true);
function boot(){
  load();watch();watchSocial();syncIcon();syncSocial();
  [200,700,1600,3000].forEach(function(ms){setTimeout(syncSocial,ms)});
  if(location.hash==="#adm"||/[?&]admin=1/.test(location.search)){tok()?openEditor():screenKey()}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
