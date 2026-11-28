const menuButton=document.getElementById("menuButton");
const drawer=document.getElementById("drawer");
const drawerClose=document.getElementById("drawerClose");

function setDrawer(open){
  drawer?.classList.toggle("open",open);
  drawer?.setAttribute("aria-hidden",String(!open));
  document.body.style.overflow=open?"hidden":"";
}
menuButton?.addEventListener("click",()=>setDrawer(true));
drawerClose?.addEventListener("click",()=>setDrawer(false));
drawer?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setDrawer(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setDrawer(false);});
document.getElementById("year").textContent=new Date().getFullYear();

const chapters=[...document.querySelectorAll(".chapter")];
const navLinks=[...document.querySelectorAll(".drawer a")];
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    const active=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!active)return;
    navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+active.target.id));
  },{rootMargin:"-25% 0px -60% 0px",threshold:[0,.2,.5]});
  chapters.forEach(ch=>observer.observe(ch));
}
