/* Menú lateral de Tecnigráficas: fijo a la izquierda en computador y desplegable (☰) en celular.
   Se usa en todas las páginas: <script src="/menu.js" defer></script> */
(()=>{
if(window.__tecniMenu)return;window.__tecniMenu=true;
const PROMO_CATS=["Agendas y libretas","Bolsas","Termos y botellas","Vasos y mugs","Oficina y colegio","Morrales y maletas","Cuidado personal","Hogar y cocina","Para sublimar","Herramientas y linternas","Sombrillas","Tecnología","Llaveros","Alcancías","Identificación","Gorras","Avisos y exhibición"];
const CATALOGO=["Papelería empresarial","Avisos y señalización","Productos personalizados"];
const pc=n=>`/promocionales/?c=${encodeURIComponent(n)}`;
const MENU=[
  {t:"Inicio",i:"🏠",h:"/#inicio"},
  {t:"Promo del mes",i:"★",h:"/promo/",cls:"promo"},
  {sep:"Lo que hacemos"},
  {t:"Papelería y avisos",i:"🖨️",h:"/#catalogo",sub:[...CATALOGO.map(n=>({t:n,h:`/#catalogo?c=${encodeURIComponent(n)}`})),{t:"Ver todo el catálogo",h:"/#catalogo"}]},
  {t:"Empaques",i:"📦",h:"/#empaques",sub:[{t:"Cajas personalizadas",h:"/#cajas"},{t:"Bolsas de papel",h:"/#bolsas-papel"},{t:"Bolsas de cambrel",h:"/#bolsas-cambrel"}]},
  {t:"Agendas y libretas",i:"📒",h:"/#agendas"},
  {t:"Cuadros y retablos",i:"🖼️",h:"/#cuadros"},
  {t:"Productos promocionales",i:"🎁",h:"/promocionales/",sub:[{t:"Ver todos",h:"/promocionales/"},...PROMO_CATS.map(n=>({t:n,h:pc(n)}))]},
  {sep:"Tecnigráficas"},
  {t:"Nosotros",i:"💛",h:"/#nosotros"},
  {t:"Cómo funciona",i:"✅",h:"/#como"},
  {t:"Contacto y redes",i:"📍",h:"/links"},
];
const css=`
.tm-burger{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 auto;border:2.5px solid #1A1A1A;border-radius:14px;background:#FFF200;cursor:pointer;box-shadow:3px 3px 0 #1A1A1A;padding:0;margin-right:10px}
.tm-burger span{display:block;width:20px;height:2.5px;background:#1A1A1A;border-radius:2px;position:relative}
.tm-burger span::before,.tm-burger span::after{content:"";position:absolute;left:0;width:20px;height:2.5px;background:#1A1A1A;border-radius:2px}
.tm-burger span::before{top:-6.5px}.tm-burger span::after{top:6.5px}
.tm-burger.tm-float{position:fixed;top:12px;left:12px;z-index:60}
.tm-back{position:fixed;inset:0;background:rgba(26,26,26,.45);z-index:80;opacity:0;pointer-events:none;transition:opacity .2s}
.tm-back.on{opacity:1;pointer-events:auto}
.tm-side{position:fixed;top:0;left:0;bottom:0;width:min(86vw,300px);background:#fff;border-right:2.5px solid #1A1A1A;z-index:90;display:flex;flex-direction:column;transform:translateX(-105%);transition:transform .25s ease;font-family:'Poppins',system-ui,sans-serif;color:#1A1A1A}
.tm-side.on{transform:none}
.tm-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 14px 10px;border-bottom:2px dashed #e5e5e5}
.tm-head img{height:34px;width:auto;display:block}
.tm-x{width:38px;height:38px;border-radius:50%;border:2.5px solid #1A1A1A;background:#fff;font:900 18px/1 'Poppins',sans-serif;cursor:pointer}
.tm-nav{flex:1;overflow:auto;padding:8px 10px 14px;-webkit-overflow-scrolling:touch}
.tm-sep{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#999;margin:14px 10px 6px}
.tm-item{display:flex;align-items:center;gap:10px;width:100%;padding:10px 10px;border-radius:12px;text-decoration:none;color:#1A1A1A;font-weight:800;font-size:15px;border:0;background:none;cursor:pointer;text-align:left;font-family:inherit}
.tm-item:hover{background:#F4F4F2}
.tm-item .ic{width:26px;text-align:center;font-size:17px;flex:0 0 auto}
.tm-item .tx{flex:1;min-width:0}
.tm-item .ar{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;transition:transform .2s;flex:0 0 auto}
.tm-item .ar:hover{background:#ECECEA}
.tm-grp.open>.tm-item .ar{transform:rotate(90deg)}
.tm-item.on{background:#FDE1F0;box-shadow:inset 4px 0 0 #EC008C}
.tm-item.promo .ic{color:#EC008C}
.tm-sub{display:none;padding:2px 0 6px 36px}
.tm-grp.open .tm-sub{display:block}
.tm-sub a{display:block;padding:7px 10px;border-radius:10px;text-decoration:none;color:#3A3A3A;font-weight:600;font-size:14px;font-family:'DM Sans',system-ui,sans-serif}
.tm-sub a:hover{background:#F4F4F2;color:#1A1A1A}
.tm-sub a.on{color:#EC008C;font-weight:800}
.tm-foot{padding:12px 14px 16px;border-top:2px dashed #e5e5e5;display:grid;gap:8px}
.tm-wa{display:flex;align-items:center;justify-content:center;gap:8px;padding:11px;border:2.5px solid #1A1A1A;border-radius:14px;text-decoration:none;color:#1A1A1A;font-weight:800;font-size:14px}
@media (min-width:1100px){
  body{padding-left:280px}
  .tm-side{transform:none;width:280px;transition:none}
  .tm-back,.tm-burger,.tm-x{display:none!important}
}
@media (prefers-reduced-motion:reduce){.tm-side,.tm-back{transition:none}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const html=MENU.map(m=>{
  if(m.sep)return `<div class="tm-sep">${esc(m.sep)}</div>`;
  const a=`<a class="tm-item${m.cls?" "+m.cls:""}" href="${esc(m.h)}" data-h="${esc(m.h)}"><span class="ic" aria-hidden="true">${m.i}</span><span class="tx">${esc(m.t)}</span>${m.sub?`<span class="ar" role="button" aria-label="Ver opciones de ${esc(m.t)}" data-tog>▶</span>`:""}</a>`;
  if(!m.sub)return a;
  return `<div class="tm-grp">${a}<div class="tm-sub">${m.sub.map(s=>`<a href="${esc(s.h)}" data-h="${esc(s.h)}">${esc(s.t)}</a>`).join("")}</div></div>`;
}).join("");
const side=document.createElement("aside");side.className="tm-side";side.id="tmSide";side.setAttribute("aria-label","Menú");
side.innerHTML=`<div class="tm-head"><a href="/#inicio"><img src="/logo-web.webp" alt="Tecnigráficas" width="640" height="155"></a><button class="tm-x" type="button" aria-label="Cerrar menú">×</button></div>
<nav class="tm-nav">${html}</nav>
<div class="tm-foot"><a class="tm-wa" style="background:#DDF4FD" href="https://wa.me/573122526244?text=${encodeURIComponent("Hola, Tecnigráficas. Quiero hacer una cotización.")}" target="_blank" rel="noopener">💬 WhatsApp Mara</a><a class="tm-wa" style="background:#FFFBC4" href="https://wa.me/573193451013?text=${encodeURIComponent("Hola, Tecnigráficas. Quiero hacer una cotización.")}" target="_blank" rel="noopener">💬 WhatsApp Luiza</a></div>`;
const back=document.createElement("div");back.className="tm-back";
document.body.append(back,side);

const burger=document.createElement("button");burger.type="button";burger.className="tm-burger";burger.setAttribute("aria-label","Abrir menú");burger.setAttribute("aria-controls","tmSide");burger.innerHTML="<span></span>";
const slot=document.querySelector("[data-menu-slot]")||document.querySelector("header.nav .nav-in")||document.querySelector(".top");
if(slot)slot.insertBefore(burger,slot.firstChild);else{burger.classList.add("tm-float");document.body.appendChild(burger)}

const open=()=>{side.classList.add("on");back.classList.add("on");burger.setAttribute("aria-expanded","true")};
const close=()=>{side.classList.remove("on");back.classList.remove("on");burger.setAttribute("aria-expanded","false")};
burger.onclick=open;back.onclick=close;side.querySelector(".tm-x").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
side.addEventListener("click",e=>{
  const t=e.target.closest("[data-tog]");
  if(t){e.preventDefault();e.stopPropagation();t.closest(".tm-grp").classList.toggle("open");return}
  if(e.target.closest("a"))close();
});

// Marcar dónde está la persona
function mark(){
  const here=location.pathname.replace(/index\.html$/,"")+location.search+location.hash;
  const path=location.pathname.replace(/index\.html$/,"");
  const hash=location.hash.split("?")[0]||"#inicio";
  side.querySelectorAll("[data-h]").forEach(a=>{
    const h=a.dataset.h;const u=new URL(h,location.origin);
    let on;
    if(u.pathname==="/"&&path==="/"){on=h===`/${location.hash}`||(!u.search&&u.hash===hash&&!location.hash.includes("?"))||(u.hash==="#inicio"&&!location.hash)}
    else on=u.pathname===path&&(u.search?u.search===location.search:!location.search||a.classList.contains("tm-item"));
    a.classList.toggle("on",!!on);
    if(on){const g=a.closest(".tm-grp");if(g)g.classList.add("open")}
  });
  void here;
}
mark();window.addEventListener("hashchange",mark);window.addEventListener("popstate",mark);
window.tecniMenuMark=mark;
})();
