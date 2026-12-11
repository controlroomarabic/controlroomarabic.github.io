(function(){
var E=[
["v7RIdxJ__zg","المشغّل نفسه: دوره وإيه المطلوب منه بالظبط"],
["cTzdCSt1PSg","الشيفت في غرفة تحكم موقع صناعي"],
["0h8NjkZETUE","تسليم الشيفت: إزاي متضيّعش حالة المحيط والبوابات بين شيفت وشيفت"],
["dn0N8fPurlc","الإشراف وإدارة غرفة التحكم: التجهيز، تقسيم الشغل، وإدارة الشيفت"],
["5yxZueeLkBM","الكاميرا الثابتة والمتحركة: الفرق بينهم وإمتى تختار كل واحدة"],
["FdylUW9ttmA","الفوكس والكشف: إزاي تفرّق بين سلوك عادي وسلوك مشبوه على السور والبوابات"],
["bXjWXU_juJY","إزاي المشغّل بيكتشف المخالفة قبل ما تكبر؟ المراقبة والمشغّل ودور الكاميرات"],
["6rMuZqXtC9U","إزاي مشغل الكاميرات يقرا لغة الجسد ويلاحظ السلوك المشبوه"],
["ySxhgVPSGrw","تقرير الحادث وسرعة البلاغ: من كاميرا السور للتقرير اللي ينفع دليل"],
["MU4LXt5taJQ","المراقبة في المناجم والمواقع الحساسة: إزاي بتتنظم، ومين المشغّل، وإيه دور الكاميرات"],
["xrmUSrO5dHI","دور المشغّل في موقع مفتوح للتعدين: الحمايات الثلاث"],
["5Ej8xxC0ALA","صلاحية إيقاف العمل عند الخطر"],
["aqETFOyzlU0","التبليغ عن الحوادث: بسرعة وبوضوح وبوقائع"],
["gnNVqm5y5Jc","حقوق العاملين وواجب الرعاية أثناء المراقبة"],
["XPN7BhJZrrg","الإضاءة والكاميرات في موقع مفتوح للتعدين"],
["GfPfxRmvOyc","مكان الكاميرات في موقع مفتوح للتعدين"],
["6t5PH2NWZps","رسم خريطة التغطية لموقع مفتوح"],
["UihBcNcb9P4","التتبع من كاميرا لكاميرا"],
["Y_ZwAz_qSlg","تأمين المساحات المفتوحة"],
["htlMIRxM5_8","البوابات وقت الذروة: الدخول والخروج"],
["xN9gIB38Fmg","الإنذارات الكاذبة والطوارئ"],
["crs-v6","من المخالفة للتقرير: خمس خطوات في غرفة التحكم","DHn0WDUIi-w"],
["0SjYzYL_K3s","الفرق بين الشاشة والواقع: حادثة ولا شبه حادث؟ وإزاي مراقب الكاميرات يصنّفها"],
["crs-ep24","المسموح والممنوع جوّه غرفة التحكم | ٩ قواعد بتشتغل بجد","xkyNhYTGUWk"]
];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function rendered(root){
  if(!root)return true;
  var has=root.querySelector('[class*="crs-"]');
  return !!has;
}
function build(n){
  var e=E[n-1];if(!e)return false;
  var id=e[0],title=e[1],local=id.indexOf("crs-")===0;
  var M={"crs-v6":{v:"/ep22-control-room.mp4",i:"/og.jpg"},"crs-ep24":{v:"https://crs-quiz.surge.sh/ep24.mp4",i:"https://crs-quiz.surge.sh/ep24.jpg"}},m=M[id]||{};
  var img=local?(m.i||"/og.jpg"):"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";
  var href=local?(m.v||"/ep22-control-room.mp4"):"https://www.youtube.com/watch?v="+id;
  var label=local?"شغّل الفيديو":"شغّل على يوتيوب";
  var yt=(local&&e[2])?("https://www.youtube.com/watch?v="+e[2]):"";
  var root=document.getElementById("root");
  if(!root)return false;
  root.innerHTML='<div style="max-width:720px;margin:0 auto;padding:22px 16px 44px;font-family:Cairo,system-ui,-apple-system,Tahoma,Arial,sans-serif;color:#e8f1f2;background:#05080a;min-height:100vh;box-sizing:border-box">'
   +'<a href="/" style="display:inline-block;font-size:13px;color:#4fd8e8;text-decoration:none;border:1px solid rgba(79,216,232,.35);background:rgba(79,216,232,.08);border-radius:99px;padding:5px 14px;margin-bottom:18px">الموقع</a>'
   +'<div style="background:#0b1a28;border:1px solid #1a2a36;border-radius:18px;overflow:hidden">'
   +'<img src="'+esc(img)+'" alt="" style="width:100%;display:block;background:#071018" onerror="this.style.display=\'none\'">'
   +'<div style="padding:16px 16px 18px">'
   +'<p style="margin:0 0 6px;font-size:12.5px;font-weight:700;color:#ffb547">الحلقة '+n+'</p>'
   +'<h1 style="margin:0 0 14px;font-size:21px;line-height:1.55;font-weight:800">'+esc(title)+'</h1>'
   +'<a href="'+esc(href)+'" style="display:inline-block;background:#ffb547;color:#1a1200;font-weight:800;font-size:15px;padding:12px 20px;border-radius:12px;text-decoration:none">'+label+'</a>'
   +(yt?'<a href="'+esc(yt)+'" target="_blank" rel="noopener" style="display:inline-block;margin-inline-start:8px;border:1px solid #4fd8e8;color:#4fd8e8;font-weight:800;font-size:15px;padding:11px 18px;border-radius:12px;text-decoration:none">شغّل على يوتيوب</a>':'')
   +'</div></div>'
   +'<p style="margin:16px 0 0;font-size:12.5px;color:#6f8489;line-height:1.9">لو الفيديو مش ظاهر هنا، اضغط الزرار وتشوفه على يوتيوب.</p>'
   +'</div>';
  return true;
}
function go(){
  var m=/^\/episode\/(\d{1,2})\/?$/.exec(location.pathname);
  var forced=/[?&]fb=1/.test(location.search);
  if(!m&&!forced)return;
  var n=m?parseInt(m[1],10):1;
  var root=document.getElementById("root");
  if(!root)return;
  if(!forced&&rendered(root))return;
  build(n);
}
function start(){setTimeout(go,1500);setTimeout(go,3800)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
