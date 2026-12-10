(function(){
var VIEW="https://drive.google.com/file/d/1N32CH4fPNIQanlfHkFfV40p0no-tReJg/view";
var DL="https://drive.google.com/uc?export=download&id=1N32CH4fPNIQanlfHkFfV40p0no-tReJg";
var PILL="background:#ffb547;border-color:#ffb547;color:#05080a;font-weight:800";
function place(){
  if(location.pathname.indexOf("episode/24")<0)return;
  var box=document.querySelector(".crs-actions.crs-pg-end");
  if(!box||box.getAttribute("data-ep24")==="1")return;
  box.setAttribute("data-ep24","1");
  var d=document.createElement("a");
  d.className="crs-btn";d.textContent="تحميل";d.href=DL;d.target="_blank";d.rel="noopener";
  d.style.cssText=PILL;
  var w=document.createElement("a");
  w.className="crs-btn";w.textContent="مشاهدة";w.href=VIEW;w.target="_blank";w.rel="noopener";
  w.style.cssText=PILL;
  box.insertBefore(d,box.firstChild);
  box.insertBefore(w,box.firstChild);
}
new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
place();
})();
