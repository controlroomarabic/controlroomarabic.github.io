(function(){
var T=["دور المشغّل في مراقبة العمل", "صلاحية إيقاف العمل", "تقرير الحوادث", "حقوق العاملين وواجب الرعاية", "الإضاءة", "مكان الكاميرات", "خريطة التغطية", "التتبع من كاميرا لكاميرا", "تأمين المساحات المفتوحة", "البوابات وقت الذروة", "التنبيهات الكاذبة والطوارئ", "لغة الجسد والسلوك المشبوه", "ثابتة ومتحركة وإزاي تختار", "الشفت في غرفة التحكم", "المشغّل: دوره والمطلوب منه", "الفوكس والكشف", "تقرير الحادث وسرعة البلاغ", "تسليم الشفت", "الإشراف وإدارة غرفة التحكم", "من المخالفة للتقرير", "الفرق بين الشاشة والواقع", "اكتشاف المخالفة قبل ما تكبر", "المراقبة في المناجم والمواقع الحساسة","المسموح والممنوع جوّه غرفة التحكم"];
var BASE="https://controlroomarabic.github.io/episodes-pdf/episode-";
var L=[["يوتيوب","https://www.youtube.com/channel/UC0MW_R61DkiuCwQ2qyDuXsQ"]];
var KEY="crs-pdf-ok";
function ok(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e}
function build(){
  var w=el("div",{id:"pdf"});w.style.cssText="margin:28px 0 8px;text-align:center";var tg=el("button",{type:"button","aria-expanded":"false","aria-controls":"pdf-panel"},"تحميل");tg.style.cssText="background:none;border:0;color:var(--crs-dim);font:600 13px CrsCairo,sans-serif;cursor:pointer;padding:6px 14px;text-decoration:underline;text-underline-offset:4px";w.appendChild(tg);var s=el("section",{"class":"crs-sec",id:"pdf-panel"});s.style.cssText="display:none;text-align:start;margin-top:12px";w.appendChild(s);window.__crsPdfOpen=function(){s.style.display="block";tg.setAttribute("aria-expanded","true")};tg.addEventListener("click",function(){var o=s.style.display!=="none";s.style.display=o?"none":"block";tg.setAttribute("aria-expanded",o?"false":"true")});
  s.appendChild(el("p",{"class":"crs-label"},"تحميل مجاني"));
  s.appendChild(el("h2",null,"تحميل الحلقات PDF"));
  var p=el("p",{"class":"crs-p"},"كل حلقات القناة متاحة كعروض PDF مفصّلة تقدر تحمّلها وتذاكرها في أي وقت. التحميل مجاني، وكل اللي عليك إنك تتابع القناة على يوتيوب.");
  p.style.marginTop="8px";s.appendChild(p);
  var gate=el("div");gate.style.cssText="background:var(--crs-panel);border:1px solid var(--crs-line);border-radius:6px;padding:16px 20px;margin:14px 0";
  var g1=el("p",{"class":"crs-p"},"الأول اضغط على الزر واشترك في القناة على يوتيوب، وبعدها علّم على اشتركت:");g1.style.marginBottom="12px";gate.appendChild(g1);
  var row=el("div");row.style.cssText="display:flex;flex-wrap:wrap;gap:10px";
  var seen={};var cb=el("input",{type:"checkbox"});cb.disabled=true;var go=el("button",{type:"button","class":"crs-btn crs-btn-primary"},"افتح التحميل");go.disabled=true;go.style.marginTop="12px";
  function upd(){var all=L.every(function(x){return seen[x[0]]});cb.disabled=!all;lab.style.opacity=all?1:.5;lab.style.cursor=all?"pointer":"not-allowed";if(!all)cb.checked=false;go.disabled=!(all&&cb.checked)}
  L.forEach(function(x){var a=el("a",{"class":"crs-btn",href:x[1],target:"_blank",rel:"noopener noreferrer"},"اشترك في "+x[0]);a.addEventListener("click",function(){seen[x[0]]=true;a.classList.add("crs-btn-primary");a.textContent="✓ اشترك في "+x[0];upd()});row.appendChild(a)});
  gate.appendChild(row);
  var lab=el("label");lab.style.cssText="display:flex;align-items:center;gap:10px;margin-top:14px;opacity:.5;cursor:not-allowed";
  lab.appendChild(cb);lab.appendChild(el("span",null,"اشتركت"));gate.appendChild(lab);gate.appendChild(go);
  cb.addEventListener("change",upd);
  var thanks=el("p",{"class":"crs-p"},"شكرًا إنك معانا. التحميل اتفتح لك.");thanks.style.color="var(--crs-cyan)";thanks.style.display="none";
  var grid=el("div");grid.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;margin-top:14px";
  var cards=[];
  T.forEach(function(t,i){var n=("0"+(i+1)).slice(-2);var c=el("div");c.style.cssText="display:flex;align-items:center;gap:12px;background:var(--crs-panel);border:1px solid var(--crs-line);border-radius:6px;padding:14px 16px;text-decoration:none;color:inherit;opacity:.5";
    var a=el("span",null,n);a.style.cssText="color:var(--crs-cyan);font-weight:800;min-width:30px";var b=el("span",null,t);b.style.flex="1";var d=el("span",null,"مقفول");d.style.cssText="color:var(--crs-dim);font-size:14px";
    c.appendChild(a);c.appendChild(b);c.appendChild(d);grid.appendChild(c);cards.push([c,d,n])});
  function unlock(){gate.style.display="none";thanks.style.display="block";cards.forEach(function(x){var c=x[0],a=el("a",{href:BASE+x[2]+".pdf",target:"_blank",rel:"noopener",download:"episode-"+x[2]+".pdf"});a.style.cssText=c.style.cssText.replace("opacity:.5","opacity:1");a.style.opacity="1";while(c.firstChild)a.appendChild(c.firstChild);x[1].textContent="تحميل PDF";x[1].style.color="var(--crs-cyan)";c.parentNode.replaceChild(a,c)})}
  go.addEventListener("click",function(){try{localStorage.setItem(KEY,"1")}catch(e){}unlock()});
  s.appendChild(thanks);s.appendChild(gate);s.appendChild(grid);
  if(ok())unlock();
  return w}
function place(){if(document.getElementById("pdf"))return;var a=document.getElementById("contact");if(a&&a.parentNode)a.parentNode.insertBefore(build(),a.nextSibling)}
new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
place();
})();

(function(){
function nav(){var n=document.querySelector('nav[aria-label="التنقل"]');if(!n||n.querySelector('a[href="#pdf"]'))return;
  var ref=n.querySelector('a[href="#episodes"]');if(!ref)return;
  var a=document.createElement("a");a.setAttribute("href","#pdf");
  var sm=document.createElement("small");a.appendChild(sm);a.appendChild(document.createTextNode("تحميل"));
  a.addEventListener("click",function(e){e.preventDefault();var x=document.querySelector(".crs-drawer-x");if(x)x.click();
    setTimeout(function(){if(window.__crsPdfOpen)window.__crsPdfOpen();var t=document.getElementById("pdf");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})},260)});
  ref.parentNode.insertBefore(a,ref.nextSibling);
  Array.prototype.forEach.call(n.querySelectorAll("a"),function(l,i){var m=l.querySelector("small");if(m)m.textContent=("0"+(i+1)).slice(-2)})}
new MutationObserver(nav).observe(document.documentElement,{childList:true,subtree:true});nav();
})();

(function(){function o(){if(location.hash==="#pdf"&&window.__crsPdfOpen){window.__crsPdfOpen();var t=document.getElementById("pdf");if(t)t.scrollIntoView({block:"start"});return true}return false}var n=0,i=setInterval(function(){if(o()||++n>40)clearInterval(i)},250);window.addEventListener("hashchange",o)})();

(function(){function N(){var x=/^#pdf-(\d{1,2})$/.exec(location.hash);if(!x)return null;var n=+x[1];return n>=1&&n<=24?("0"+n).slice(-2):null}var done=false;function ok(){try{return localStorage.getItem("crs-pdf-ok")==="1"}catch(e){return false}}function dl(n){var a=document.createElement("a");a.href="https://controlroomarabic.github.io/episodes-pdf/episode-"+n+".pdf";a.target="_blank";a.rel="noopener";a.download="episode-"+n+".pdf";document.body.appendChild(a);a.click();a.remove()}function open(){var n=N();if(!n||!window.__crsPdfOpen)return false;window.__crsPdfOpen();var t=document.getElementById("pdf");if(t)t.scrollIntoView({block:"start"});if(ok()&&!done){done=true;dl(n)}return true}var k=0,iv=setInterval(function(){if(!N()||open()||++k>40)clearInterval(iv)},250);window.addEventListener("hashchange",function(){done=false;open()});document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b||b.textContent.trim()!=="افتح التحميل")return;setTimeout(function(){var n=N();if(n&&ok()&&!done){done=true;dl(n)}},300)})})();

(function(){
var H="https://crs-shorts.surge.sh/";
var C=[["01-classify-the-alarm","قبل ما تتحرك من مكانك، صنّف الإنذار."],["02-when-observation-is-suspicion","إمتى الملاحظة تبقى اشتباه؟"],["03-monitoring-not-inspection","المراقبة مش تفتيش. ما نظلمش حد."],["04-one-sentence-into-action","جملة واحدة بتحوّل ملاحظتك لإجراء."],["05-alarm-is-line-and-time","الإنذار مش صوت، الإنذار خط وزمن."]];
function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e}
function build(){
  var s=el("section",{"class":"crs-sec",id:"shorts"});s.style.cssText="margin:28px 0 8px";
  var bd=el("span",null,"تدريب بالعربي");bd.style.cssText="display:inline-block;background:#ffb547;color:#05080a;font:800 12px CrsCairo,sans-serif;padding:4px 10px;border-radius:999px";
  s.appendChild(bd);
  var h2=el("h2",null,"فيديوهات قصيرة");h2.style.marginTop="10px";s.appendChild(h2);
  var p=el("p",{"class":"crs-p"},"تشوف إيه، تتصرف إزاي، تبلّغ صح.");p.style.marginTop="8px";s.appendChild(p);
  var g=el("div");g.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin-top:14px";
  C.forEach(function(c){var d=el("div");d.style.cssText="background:var(--crs-panel);border:1px solid var(--crs-line);border-radius:6px;overflow:hidden";
    var v=el("video",{controls:"",playsinline:"",preload:"none",poster:H+c[0]+".jpg",src:H+c[0]+".mp4"});v.style.cssText="display:block;width:100%;aspect-ratio:9/16;background:#000;object-fit:cover";
    var t=el("div",null,c[1]);t.style.cssText="padding:10px 12px;font-weight:600;font-size:14px;line-height:1.6";
    d.appendChild(v);d.appendChild(t);g.appendChild(d)});
  g.addEventListener("play",function(e){Array.prototype.forEach.call(g.querySelectorAll("video"),function(x){if(x!==e.target)x.pause()})},true);
  s.appendChild(g);return s}
function place(){if(document.getElementById("shorts"))return;var a=document.getElementById("contact");if(a&&a.parentNode)a.parentNode.insertBefore(build(),a)}
new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});place();
function nav(){var n=document.querySelector('nav[aria-label="التنقل"]');if(!n||n.querySelector('a[href="#shorts"]'))return;
  var ref=n.querySelector('a[href="#episodes"]');if(!ref)return;
  var a=document.createElement("a");a.setAttribute("href","#shorts");var sm=document.createElement("small");a.appendChild(sm);a.appendChild(document.createTextNode("فيديوهات قصيرة"));
  a.addEventListener("click",function(e){e.preventDefault();var x=document.querySelector(".crs-drawer-x");if(x)x.click();setTimeout(function(){var t=document.getElementById("shorts");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})},260)});
  ref.parentNode.insertBefore(a,ref.nextSibling);
  Array.prototype.forEach.call(n.querySelectorAll("a"),function(l,i){var m=l.querySelector("small");if(m)m.textContent=("0"+(i+1)).slice(-2)})}
new MutationObserver(nav).observe(document.documentElement,{childList:true,subtree:true});nav();
function jump(){if(location.hash!=="#shorts")return;var k=0,iv=setInterval(function(){var t=document.getElementById("shorts");if(t){t.scrollIntoView({block:"start"});clearInterval(iv)}else if(++k>40)clearInterval(iv)},250)}
jump();window.addEventListener("hashchange",jump);
})();


(function(){
  var items=[
    {title:"إمتى الملاحظة تبقى اشتباه؟",youtube:"https://www.youtube.com/shorts/BYx3bEaMiQE",linkedin:"https://www.linkedin.com/feed/update/urn:li:activity:7535210941429460992/"},
    {title:"المراقبة مش تفتيش. ما نظلمش حد.",youtube:"https://www.youtube.com/shorts/NLH2SAKIQfk",linkedin:"https://www.linkedin.com/feed/update/urn:li:ugcPost:7534740717819187201/"},
    {title:"جملة واحدة بتحوّل ملاحظتك لإجراء.",youtube:"https://www.youtube.com/shorts/3T3dwzWfTew",linkedin:"https://www.linkedin.com/feed/update/urn:li:ugcPost:7535429391800119296/"},
    {title:"الإنذار مش صوت، الإنذار خط وزمن.",youtube:"https://www.youtube.com/shorts/P6i0yRDvQcQ"},
    {title:"قبل ما تتحرك من مكانك، صنّف الإنذار.",youtube:"https://www.youtube.com/shorts/Dryi_DwDwDA"}
  ];
  function addLinks(){
    var section=document.getElementById("shorts");
    if(!section)return false;
    var grid=Array.from(section.querySelectorAll("div")).find(function(node){return node.style.display==="grid";});
    if(!grid)return false;
    var cards=Array.from(grid.children);
    items.forEach(function(item){
      var card=cards.find(function(node){return node.textContent.indexOf(item.title)!==-1;});
      if(!card||card.querySelector("[data-shorts-platform-links]"))return;
      var row=document.createElement("div");
      row.setAttribute("data-shorts-platform-links","");
      row.setAttribute("dir","rtl");
      row.style.cssText="display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 12px";
      [["يوتيوب",item.youtube],["لينكد إن",item.linkedin],["تيك توك","https://www.tiktok.com/@control.room.arab"]].forEach(function(link){if(!link[1])return;
        var a=document.createElement("a");
        a.textContent=link[0];
        a.href=link[1];
        a.target="_blank";
        a.rel="noopener";
        a.style.cssText="display:inline-block;padding:4px 8px;border:1px solid var(--crs-line);border-radius:4px;color:var(--crs-cyan);text-decoration:none;font-size:12px;line-height:1.5";
        row.appendChild(a);
      });
      card.appendChild(row);
    });
    return items.every(function(item){return cards.some(function(card){return card.textContent.indexOf(item.title)!==-1&&card.querySelector("[data-shorts-platform-links]")})});
  }
  if(addLinks())return;
  var observer=new MutationObserver(function(){if(addLinks())observer.disconnect()});
  observer.observe(document.documentElement,{childList:true,subtree:true});
})();
