import asyncio, pathlib
from playwright.async_api import async_playwright
F="/home/claude/presentations/framework/themes/vernier/fonts.css"
U=12; ML=120; MT=156; MB=96; COL=107; G=36; ROWH=108
cx=lambda c: ML+c*(COL+G)            # left of column c (0-based)
ry=lambda r: MT+r*(ROWH+G)           # top of row r
span=lambda n,unit=COL: n*unit+(n-1)*G
css=f"""<link rel="stylesheet" href="file://{F}"><style>
:root{{--bg:#F7F7F5;--ink:#16181A;--mute:#62666B;--rule:#DADCDF;--acc:#B8680A;--acct:#A35A07;--sub:#F6E9D6}}
body{{margin:0;background:#E9E9E6;font-family:Geist,sans-serif;color:var(--ink)}}
.mono{{font-family:'Geist Mono',monospace}}
</style>"""
def stage(inner, scale=1, label=None):
    return f'<svg width="{1920*scale}" height="{1080*scale}" viewBox="0 0 1920 1080" style="background:var(--bg);display:block">{inner}</svg>'
def fields(fill="rgba(184,104,10,.10)", stroke="rgba(184,104,10,.45)"):
    out=""
    for r in range(6):
        for c in range(12):
            out+=f'<rect x="{cx(c)}" y="{ry(r)}" width="{COL}" height="{ROWH}" fill="{fill}" stroke="{stroke}" stroke-width="1"/>'
    return out
def baseline(op=.5):
    return "".join(f'<path d="M0 {y}H1920" stroke="#DADCDF" stroke-width="1" opacity="{op}"/>' for y in range(0,1081,U))
def dim(x1,x2,y,label,vertical=False,col="#16181A"):
    if not vertical:
        return f'<g stroke="{col}" stroke-width="1.5"><path d="M{x1} {y}H{x2}M{x1} {y-10}V{y+10}M{x2} {y-10}V{y+10}"/></g><text x="{(x1+x2)/2}" y="{y-14}" text-anchor="middle" class="mono" font-size="20" fill="{col}">{label}</text>'
    return f'<g stroke="{col}" stroke-width="1.5"><path d="M{y} {x1}V{x2}M{y-10} {x1}H{y+10}M{y-10} {x2}H{y+10}"/></g><text x="{y+16}" y="{(x1+x2)/2+7}" class="mono" font-size="20" fill="{col}">{label}</text>'
T=lambda x,y,s,txt,w=400,fill="#16181A",mono=False,anchor="start": f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}" {"class=\"mono\"" if mono else ""}>{txt}</text>'

# 1 anatomy
a=baseline(.6)+f'<rect x="0" y="0" width="1920" height="96" fill="#EFEFEC"/><path d="M0 96H1920" stroke="#DADCDF" stroke-width="2"/>'+fields()
a+=T(ML,58,22,"TITLE BAR · 96 = 8 u",500,"#62666B",True)
a+=dim(0,ML,128,"120") + dim(ML+200,1800-200,128,"CONTENT 1680 · 12 COLUMNS")
a+=dim(96,MT,1850,"60",True) + dim(MT+40,984-40,1850,"828",True) + dim(984,1080,1850,"96",True)
a+=f'<g stroke="#B8680A" stroke-width="2"><path d="M{cx(0)} 1010H{cx(0)+COL}M{cx(0)} 1000V1020M{cx(0)+COL} 1000V1020"/></g>'+T(cx(0),1052,20,"COLUMN 107 · ROW 108",500,"#A35A07",True)
a+=f'<g stroke="#B8680A" stroke-width="2"><path d="M{cx(3)-G} 1010H{cx(3)}M{cx(3)-G} 1000V1020M{cx(3)} 1000V1020"/></g>'+T(cx(3)-G,1052,20,"GUTTER 36 = 3 u = ONE BODY LINE",500,"#A35A07",True)
a+=T(cx(8),1052,20,"BASELINE 12 px = 1 u",500,"#62666B",True)
a+=T(cx(4)+12,ry(2)+60,20,"FIELD 107 × 108",500,"#A35A07",True)
open("1-anatomy.html","w").write(css+stage(a))

# 2 derived column sets
rows=[(12,1),(6,2),(4,3),(3,4),(2,6)]
b=""
for k,(n,w) in enumerate(rows):
    y=170+k*170
    b+=T(ML,y-24,22,f"{n} COLUMNS · {span(w)} px each · gutter 36",500,"#62666B",True)
    for i in range(n):
        b+=f'<rect x="{cx(i*w)}" y="{y}" width="{span(w)}" height="96" fill="{"rgba(184,104,10,.16)" if i==0 else "rgba(22,24,26,.06)"}" stroke="{"#B8680A" if i==0 else "#B9BDC2"}" stroke-width="1.5"/>'
b+=T(ML,90,44,"Derived column sets: merge whole columns, keep the 36 px gutter",700)
open("2-columns.html","w").write(css+stage(b))

# 3 type on baseline
scale=[("Hero",132,120,"Precision"),("Title",76,84,"Then mark the result"),("H2",54,60,"Heading for a section"),("H3 · Lead",40,48,"Lead sentence that frames the slide"),("Body",30,36,"Body text sits on 36 px leading: three units."),("Small",24,36,"Secondary text keeps the body leading."),("Mono label",20,24,"[07] · LABELS · UNITS · SOURCES")]
c=baseline(.9)
y=MT
for name,s,lh,txt in scale:
    base=y+lh-round(lh*0.22)
    c+=f'<rect x="{ML}" y="{y}" width="1680" height="{lh}" fill="rgba(184,104,10,.06)"/>'
    c+=T(ML,base,20,f"{name.upper()} {s}/{lh} · {lh//U} u",500,"#A35A07",True)
    c+=T(cx(3),base,s,txt,700 if s>=40 else 400,mono=(name=="Mono label"))
    y+=lh+U*2
c+=T(ML,90,44,"Type on the 12 px baseline: every leading is a whole number of units",700)
open("3-baseline.html","w").write(css+stage(c))

# 4 layout templates (8 mini stages)
def mini(title, blocks, note):
    s=fields("rgba(22,24,26,.03)","rgba(22,24,26,.10)")
    s+='<rect x="0" y="0" width="1920" height="96" fill="#EFEFEC"/>'
    for (c0,cn,r0,rn,kind,lab) in blocks:
        x,y,w,h=cx(c0),ry(r0),span(cn),span(rn,ROWH)
        if kind=="text":
            s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="#16181A" stroke-width="3"/>'
            for i in range(min(rn*3,9)):
                if i==0: s+=f'<rect x="{x+18}" y="{y+18}" width="{w*0.75}" height="48" fill="#16181A"/>'
                else: s+=f'<rect x="{x+18}" y="{y+60+i*36}" width="{w*(0.85 if i%3 else 0.6)-36}" height="14" fill="#62666B"/>' if y+60+i*36<y+h-20 else ""
        elif kind=="visual":
            s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="rgba(184,104,10,.18)" stroke="#B8680A" stroke-width="3"/>'
        elif kind=="photo":
            s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#9A9EA3"/>'
        s+=T(x+18,y+h-22,30,lab,500,"#16181A",True) if lab else ""
    return f'<div style="display:flex;flex-direction:column;gap:14px"><div style="font-size:30px;font-weight:700">{title}</div>{stage(s,0.25)}<div class="mono" style="font-size:16px;color:#62666B;width:480px;line-height:1.4">{note}</div></div>'
L=[
 ("A · Statement", [(0,8,0,2,"text","TITLE 8 COL"),(0,7,2,4,"text","")], "Title over 8 columns, body text in 7. The right third stays empty."),
 ("B · Text + visual 4 | 8", [(0,4,0,6,"text","4"),(4,8,0,6,"visual","8")], "The default explainer: argument left, diagram or chart right."),
 ("C · Visual + text 7 | 5", [(0,7,0,6,"visual","7"),(7,5,0,6,"text","5")], "When the picture leads. Text never narrower than 4 columns."),
 ("D · Halves 6 | 6", [(0,6,0,6,"visual","BEFORE"),(6,6,0,6,"visual","AFTER")], "Comparisons only: before / after, option A / B."),
 ("E · Three cards 4 | 4 | 4", [(0,12,0,1,"text",""),(0,4,1,5,"text","4"),(4,4,1,5,"text","4"),(8,4,1,5,"text","4")], "Three parallel ideas. Header on row 1, cards on rows 2–6."),
 ("F · Four facts 3 | 3 | 3 | 3", [(0,12,0,2,"text",""),(0,3,2,4,"visual","3"),(3,3,2,4,"visual","3"),(6,3,2,4,"visual","3"),(9,3,2,4,"visual","3")], "Small multiples, KPIs, agenda. Same scale in every cell."),
 ("G · Full diagram", [(0,12,0,1,"text",""),(0,12,1,5,"visual","12 × 5")], "Architecture and pipelines: title row, then the whole field."),
 ("H · Poster", [(0,12,0,6,"photo",""),(0,6,1,4,"text","6")], "Photo bleeds to the stage edge; the text still sits on the grid."),
]
html=css+'<div style="display:grid;grid-template-columns:repeat(4,480px);gap:48px 40px;padding:56px;background:#F7F7F5;width:2040px">'+"".join(mini(*l) for l in L)+'</div>'
open("4-layouts.html","w").write(html)

# 5 composed example (layout B) with the grid shown
e=f'<rect x="0" y="0" width="1920" height="96" fill="#F7F7F5"/><path d="M0 96H1920" stroke="#DADCDF" stroke-width="1.5"/>'
e+=T(ML,42,16,"ANATOMY",500,"#A35A07",True)+T(ML,74,30,"The context service",700)
e+=T(ML,ry(0)+24,20,"[07] · ANATOMY · CONTEXT",500,"#62666B",True)
e+=T(ML,ry(0)+24+84,76,"Ask one service,",700)+T(ML,ry(0)+24+168,76,"not ten systems",700)
body=["Agents read context through","one interface. The service","indexes once, checks access","on every call and cites","its sources."]
for i,l in enumerate(body): e+=T(ML,ry(2)+30+i*36,30,l)
e+=T(ML,ry(5)+30,20,"SOURCE: [DATA SOURCE]",500,"#62666B",True)
# chart in cols 5-12, rows 2-6
x0,x1,y0,y1=cx(4),cx(11)+COL,ry(2)+12,ry(5)+ROWH-48
import math
pts=[(x0+i*(x1-x0-160)/11, y1-(v-40)*(y1-y0)/120) for i,v in enumerate([150,152,148,151,155,150,120,95,82,78,76,75])]
oth=[(x0+i*(x1-x0-160)/11, y1-(v-40)*(y1-y0)/120) for i,v in enumerate([100,102,99,104,101,103,100,102,99,101,100,102])]
e+=f'<path d="M{x0} {y0}V{y1}H{x1-160}" stroke="#62666B" stroke-width="1.5" fill="none"/>'
e+='<path d="M'+" L".join(f"{a:.0f} {b:.0f}" for a,b in oth)+'" stroke="#62666B" stroke-width="2" fill="none"/>'
e+='<path d="M'+" L".join(f"{a:.0f} {b:.0f}" for a,b in pts)+'" stroke="#B8680A" stroke-width="4" fill="none"/>'
e+=T(pts[-1][0]+14,pts[-1][1]+8,24,"Search 75",700,"#A35A07")+T(oth[-1][0]+14,oth[-1][1]+8,24,"Ingest 102",400,"#62666B")
e+=f'<path d="M{pts[6][0]:.0f} {y0}V{y1}" stroke="#DADCDF" stroke-dasharray="4 6" stroke-width="1.5"/>'+T(pts[6][0]+12,y0+24,22,"Cache enabled",700)
ov=fields("rgba(184,104,10,.07)","rgba(184,104,10,.35)")+baseline(.35)
open("5-example.html","w").write(css+'<div style="display:flex;gap:40px;padding:40px;background:#E9E9E6">'+stage(e,0.5)+stage(ov+e,0.5)+'</div>')

async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for f,(w,h) in {"1-anatomy":(1920,1080),"2-columns":(1920,1080),"3-baseline":(1920,1080),"4-layouts":(2152,1000),"5-example":(2000,620)}.items():
      pg=await b.new_page(viewport={"width":w,"height":h}); await pg.goto(pathlib.Path(f+".html").resolve().as_uri()); await pg.wait_for_timeout(600)
      await pg.screenshot(path=f+".png",full_page=True); await pg.close()
    await b.close()
asyncio.run(main())
