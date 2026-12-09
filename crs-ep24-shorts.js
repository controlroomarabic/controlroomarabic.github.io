(function(){
  var REELS=[["01","\u0627\u0644\u0645\u0648\u0628\u0627\u064a\u0644 \u0648\u0627\u0644\u062a\u0635\u0648\u064a\u0631","1UfVlJhQzZp1B8wtASV2VOgNII2mCreHB"],["02","\u0625\u064a\u0642\u0627\u0641 \u0627\u0644\u0639\u0645\u0644","1nX6Q2IYjBi1j5JE_ZbHAIhA9gjkhbPRw"],["03","\u0627\u0644\u0645\u0634\u063a\u0651\u0644 \u0646\u0641\u0633\u0647","1pPd1CI3PT9xIMFvzEpp6qMB8u72u1h77"],["04","\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0634\u064a\u0641\u062a","1HPbaRyFWgUmFC8ar6MVAyBQsiiiMcw7E"]];
  function run(){
    var sec=document.getElementById("shorts");
    if(!sec||sec.getAttribute("data-ep24")==="1")return;
    var grid=null,kids=sec.querySelectorAll("div");
    for(var i=0;i<kids.length;i++){if(kids[i].style&&kids[i].style.display==="grid"){grid=kids[i];break}}
    if(!grid)return;
    grid.style.gridTemplateColumns="repeat(4,minmax(0,1fr))";
    grid.style.gap="8px";
    var frag=document.createDocumentFragment();
    REELS.forEach(function(r){
      var u="https://drive.google.com/file/d/"+r[2]+"/view";
      var card=document.createElement("div");
      card.style.cssText="background:var(--crs-panel);border:1px solid var(--crs-line);border-radius:6px;overflow:hidden;position:relative";
      var a=document.createElement("a");
      a.href=u;a.target="_blank";a.rel="noopener";
      a.style.cssText="display:block;position:relative";
      var img=document.createElement("img");
      img.src="https://controlroom-app.surge.sh/ep24-r"+r[0].replace(/^0/,"")+".jpg";
      img.alt="";img.loading="lazy";
      img.style.cssText="display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#000";
      a.appendChild(img);card.appendChild(a);
      var b=document.createElement("span");
      b.textContent="\u062c\u062f\u064a\u062f";
      b.style.cssText="position:absolute;top:8px;inset-inline-end:8px;z-index:2;font-weight:800;font-size:10px;background:#ffb547;color:#05080a;border-radius:6px;padding:1px 6px;line-height:17px";
      card.appendChild(b);
      var cap=document.createElement("div");
      cap.textContent=r[1];
      cap.style.cssText="padding:6px;font-weight:600;font-size:11px;line-height:1.35;color:#e8f1f2";
      card.appendChild(cap);
      var open=document.createElement("a");
      open.href=u;open.target="_blank";open.rel="noopener";open.textContent="\u0645\u0634\u0627\u0647\u062f\u0629";
      open.style.cssText="display:block;margin:0 6px 8px;padding:6px 0;text-align:center;font-weight:700;font-size:11px;border-radius:8px;background:#ffb547;color:#05080a;text-decoration:none";
      card.appendChild(open);
      frag.appendChild(card);
    });
    grid.insertBefore(frag,grid.firstChild);
    sec.setAttribute("data-ep24","1");
  }
  if(document.readyState!=="loading")setTimeout(run,700);
  else document.addEventListener("DOMContentLoaded",function(){setTimeout(run,700)});
})();
