#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One-shot fix pass for the controlroom site (Dec 2026).

1. episode pages for ep22 / ep24: keep the local video, add the youtube button
2. home footer: add instagram to the platform row
3. shorts cards: give the two link-less cards their links, add tiktok to every card
4. app-data.json: static fallback for the app, corrected (24 episodes, ep24 newest, pdf titles)
5. episodes-pdf/list.json: pdf titles the app reads, so pdf 13 reads right
"""
import io, json, os, re, sys, urllib.request

def rd(p):
    return io.open(p, encoding="utf-8").read()

def wr(p, s):
    d = os.path.dirname(p)
    if d and not os.path.isdir(d):
        os.makedirs(d)
    io.open(p, "w", encoding="utf-8").write(s)

def rep(s, old, new, label):
    n = s.count(old)
    if n != 1:
        sys.exit("anchor failed: %s (count=%d)" % (label, n))
    return s.replace(old, new, 1)

B = "index-new0e9fd08a.js"
b = rd(B)

# 1) youtube button on the two episodes that play a local file
if 'crs-ep24"?"xkyNhYTGUWk"' in b:
    print("skip: episode youtube button already patched")
else:
    old = ('!__LV[o.id]&&c.jsxs("a",{className:"crs-btn crs-btn-primary",'
           'href:`https://www.youtube.com/watch?v=${o.id}`,target:"_blank",'
           'rel:"noopener noreferrer",children:["شغّل على يوتيوب ",c.jsx(Ne,{})]})')
    new = ('c.jsxs("a",{className:"crs-btn crs-btn-primary",'
           'href:`https://www.youtube.com/watch?v=${__LV[o.id]?'
           '(o.id==="crs-ep24"?"xkyNhYTGUWk":o.id==="crs-v6"?"DHn0WDUIi-w":o.id):o.id}`,'
           'target:"_blank",rel:"noopener noreferrer",children:["شغّل على يوتيوب ",c.jsx(Ne,{})]})')
    b = rep(b, old, new, "episode youtube button")

# 2) instagram in the footer platform row
if "instagram.com/control.room.arabic" in b:
    print("skip: footer instagram already patched")
else:
    old = 'c.jsx("a",{href:co,target:"_blank",rel:"noopener noreferrer",children:"لينكد إن"})'
    new = old + (',c.jsx("a",{href:"https://www.instagram.com/control.room.arabic/",'
                 'target:"_blank",rel:"noopener noreferrer",children:"إنستجرام"})')
    b = rep(b, old, new, "footer instagram")

# 1b) the /episode/N page itself: it skipped the youtube row for local-video episodes
if 'isN?(t.id==="crs-ep24"' in b:
    print("skip: episode page youtube row already patched")
else:
    old = ('!isN&&c.jsx("div",{className:"crs-actions",children:c.jsxs("a",'
           '{className:"crs-btn crs-btn-primary",href:i,target:"_blank",'
           'rel:"noopener noreferrer",children:["شغّل على يوتيوب ",c.jsx(Ne,{})]})})')
    new = ('c.jsx("div",{className:"crs-actions",children:c.jsxs("a",'
           '{className:"crs-btn crs-btn-primary",href:isN?'
           '(t.id==="crs-ep24"?"https://www.youtube.com/watch?v=xkyNhYTGUWk":'
           '"https://www.youtube.com/watch?v=DHn0WDUIi-w"):i,target:"_blank",'
           'rel:"noopener noreferrer",children:["شغّل على يوتيوب ",c.jsx(Ne,{})]})})')
    b = rep(b, old, new, "episode page youtube row")

# 8) the links hub itself in the footer row
if 'href:"/links/"' in b:
    print("skip: footer links hub already patched")
else:
    old = ('c.jsx("a",{href:"https://www.instagram.com/control.room.arabic/",'
           'target:"_blank",rel:"noopener noreferrer",children:"إنستجرام"})')
    new = old + ',c.jsx("a",{href:"/links/",children:"كل المنصات"})'
    b = rep(b, old, new, "footer links hub")

wr(B, b)
print("bundle patched")

# 3) shorts cards
P = "crs-pdf.js"
p = rd(P)
if "tiktok.com/@control.room.arab" in p:
    print("skip: shorts links already patched")
else:
    old_items = ('    {title:"جملة واحدة بتحوّل ملاحظتك لإجراء.",'
                 'youtube:"https://www.youtube.com/shorts/3T3dwzWfTew",'
                 'linkedin:"https://www.linkedin.com/feed/update/urn:li:ugcPost:7535429391800119296/"}')
    new_items = old_items + ',' + (
        '\n    {title:"الإنذار مش صوت، الإنذار خط وزمن.",'
        'youtube:"https://www.youtube.com/shorts/P6i0yRDvQcQ"},'
        '\n    {title:"قبل ما تتحرك من مكانك، صنّف الإنذار.",'
        'youtube:"https://www.youtube.com/shorts/Dryi_DwDwDA"}')
    p = rep(p, old_items, new_items, "shorts items")

    old_row = '[["يوتيوب",item.youtube],["لينكد إن",item.linkedin]].forEach(function(link){'
    new_row = ('[["يوتيوب",item.youtube],["لينكد إن",item.linkedin],'
               '["تيك توك","https://www.tiktok.com/@control.room.arab"]]'
               '.forEach(function(link){if(!link[1])return;')
    p = rep(p, old_row, new_row, "shorts link row")
    wr(P, p)
    print("shorts patched")

# 4) fallback episode pages
F = "crs-ep-fallback.js"
f = rd(F)
if "DHn0WDUIi-w" in f:
    print("skip: fallback youtube button already patched")
else:
    f = rep(f,
            '["crs-v6","من المخالفة للتقرير: خمس خطوات في غرفة التحكم"],',
            '["crs-v6","من المخالفة للتقرير: خمس خطوات في غرفة التحكم","DHn0WDUIi-w"],',
            "fallback ep22 entry")
    f = rep(f,
            '["crs-ep24","المسموح والممنوع جوّه غرفة التحكم | ٩ قواعد بتشتغل بجد"]',
            '["crs-ep24","المسموح والممنوع جوّه غرفة التحكم | ٩ قواعد بتشتغل بجد","xkyNhYTGUWk"]',
            "fallback ep24 entry")
    f = rep(f,
            'var label=local?"شغّل الفيديو":"شغّل على يوتيوب";',
            'var label=local?"شغّل الفيديو":"شغّل على يوتيوب";\n'
            '  var yt=(local&&e[2])?("https://www.youtube.com/watch?v="+e[2]):"";',
            "fallback yt var")
    f = rep(f,
            '+label+\'</a>\'',
            '+label+\'</a>\'\n'
            '   +(yt?\'<a href="\'+esc(yt)+\'" target="_blank" rel="noopener" '
            'style="display:inline-block;margin-inline-start:8px;border:1px solid #4fd8e8;'
            'color:#4fd8e8;font-weight:800;font-size:15px;padding:11px 18px;border-radius:12px;'
            'text-decoration:none">شغّل على يوتيوب</a>\':\'\')',
            "fallback yt button")
    wr(F, f)
    print("fallback patched")

# 5) ep24 page: the player that page builds itself
E = "episode/24.html"
e = rd(E)
if "xkyNhYTGUWk" in e:
    print("skip: ep24 page already patched")
else:
    old = ('\'<div class="crs-actions"><a class="crs-btn crs-btn-primary" '
           'href="https://drive.google.com/file/d/1N32CH4fPNIQanlfHkFfV40p0no-tReJg/view"')
    new = ('\'<div class="crs-actions"><a class="crs-btn crs-btn-primary" '
           'href="https://www.youtube.com/watch?v=xkyNhYTGUWk" target="_blank" rel="noopener">'
           'شغّل على يوتيوب</a><a class="crs-btn crs-btn-primary" '
           'href="https://drive.google.com/file/d/1N32CH4fPNIQanlfHkFfV40p0no-tReJg/view"')
    e = rep(e, old, new, "ep24 actions")
    wr(E, e)
    print("ep24 page patched")

# 6) pdf titles, one source: the array the site already uses
src = rd(P)
i = src.find("var T=[")
j = src.find("];", i)
titles = re.findall(r'"([^"]*)"', src[i:j + 2])
if len(titles) != 24:
    sys.exit("pdf title list looks wrong: %d" % len(titles))

wr("episodes-pdf/list.json", json.dumps(
    {"pdfs": [{"n": k + 1, "title": t, "file": "episode-%02d.pdf" % (k + 1)}
              for k, t in enumerate(titles)]},
    ensure_ascii=False, indent=1) + "\n")
print("pdf list written:", titles[12])

# 7) static app data: the live payload with the two data fixes
if os.path.exists("app-data.json"):
    print("skip: app-data.json exists")
else:
    req = urllib.request.Request(
        "https://crs-content.mahmoud-raghy.workers.dev/content",
        headers={"User-Agent": "crs-fix/1.0"})
    d = json.loads(urllib.request.urlopen(req, timeout=30).read().decode("utf-8"))
    if not d.get("groups"):
        sys.exit("worker payload has no groups")
    groups = []
    for g in d["groups"]:
        if (g.get("name") or "").strip() == "أحدث حلقة":
            items = list(g.get("items") or [])
            items.append({"id": "xkyNhYTGUWk", "h": 1,
                          "t": "المسموح والممنوع جوّه غرفة التحكم | ٩ قواعد بتشتغل بجد"})
            groups.append({"name": "الفرق بين الشاشة والواقع",
                           "note": "أحدث حلقة.", "items": items})
        else:
            groups.append(g)
    nep = sum(len([x for x in (g.get("items") or []) if not x.get("h")]) for g in groups)
    if nep != 23:
        sys.exit("episode count looks wrong: %d" % nep)
    out = {"groups": groups,
           "shorts": d.get("shorts") or [],
           "pdfs": [{"t": t} for t in titles]}
    wr("app-data.json", json.dumps(out, ensure_ascii=False, indent=1) + "\n")
    print("app-data.json written, episodes:", nep, "shorts:", len(out["shorts"]))

# 9) the mishkah site in the channel sitemap
import xml.etree.ElementTree as ET
SM = "sitemap.xml"
sm = rd(SM)
if "controlroomarabic.github.io/mishkah/" in sm:
    print("skip: mishkah already in the sitemap")
else:
    if sm.count("</urlset>") != 1:
        sys.exit("sitemap anchor failed")
    entry = ('  <url><loc>https://controlroomarabic.github.io/mishkah/</loc>'
             '<lastmod>2026-12-14</lastmod></url>\n')
    sm = sm.replace("</urlset>", entry + "</urlset>", 1)
    wr(SM, sm)
    print("sitemap entries now:", len(list(ET.fromstring(sm))))

print("done")
