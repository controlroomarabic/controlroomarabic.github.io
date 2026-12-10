(function(){
var VIEW="https://drive.google.com/file/d/1N32CH4fPNIQanlfHkFfV40p0no-tReJg/view";
var DL="https://drive.google.com/uc?export=download&id=1N32CH4fPNIQanlfHkFfV40p0no-tReJg";
function mk(cls,txt,href){var a=document.createElement("a");a.className=cls;a.textContent=txt;a.href=href;a.target="_blank";a.rel="noopener";return a}
function place(){
  if(location.pathname.indexOf("episode/24")<0)return;
  var box=document.querySelector(".crs-actions.crs-pg-end");
  if(!box||box.getAttribute("data-ep24")==="1")return;
  box.setAttribute("data-ep24","1");
  box.insertBefore(mk("crs-btn","تحميل",DL),box.firstChild);
  box.insertBefore(mk("crs-btn crs-btn-primary","مشاهدة",VIEW),box.firstChild);
}
new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
place();
})();
