const body=document.body;
const navToggle=document.getElementById("navToggle");
const mobileNav=document.getElementById("mobileNav");
const navClose=document.getElementById("navClose");
const progressBar=document.getElementById("progressBar");
const railLinks=[...document.querySelectorAll(".chapter-rail a")];
const chapterSections=[...document.querySelectorAll("[data-chapter]")];

function setNav(open){
  mobileNav?.classList.toggle("open",open);
  mobileNav?.setAttribute("aria-hidden",String(!open));
  navToggle?.setAttribute("aria-expanded",String(open));
  body.style.overflow=open?"hidden":"";
}
navToggle?.addEventListener("click",()=>setNav(true));
navClose?.addEventListener("click",()=>setNav(false));
mobileNav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setNav(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setNav(false);});

const oldHashMap={
  "01":"ch01","02":"ch02","03":"ch02","04":"ch01","05":"ch03","06":"ch03",
  "07":"ch04","08":"ch05","09":"ch05","10":"ch05","11":"ch05","12":"ch06",
  "13":"ch07","14":"ch07","15":"ch08","16":"ch08","17":"ch09","18":"ch09",
  "19":"ch09","20":"ch09","21":"ch09","22":"ch09","23":"ch10","24":"ch10",
  "25":"ch10","26":"ch10","27":"ch10","28":"ch10","29":"ch10","30":"ch10",
  "31":"ch10","32":"ch10","33":"ch10","34":"ch10","35":"ch08","36":"ch08",
  "37":"ch08","38":"ch10","39":"ch10","40":"ch10","41":"ch10","42":"ch10",
  "43":"ch10","44":"ch10","45":"ch10","46":"ch10","47":"ch10","48":"ch10","49":"ch10"
};

function migrateLegacyHash(){
  const match=location.hash.match(/^#chapter-(\d{2})$/);
  if(!match)return;
  const target=oldHashMap[match[1]]||"ch01";
  history.replaceState(null,"","#"+target);
  requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:"start"}));
}
migrateLegacyHash();

function updateProgress(){
  const doc=document.documentElement;
  const max=doc.scrollHeight-window.innerHeight;
  const ratio=max>0?window.scrollY/max:0;
  if(progressBar)progressBar.style.width=Math.max(0,Math.min(1,ratio))*100+"%";
}
window.addEventListener("scroll",updateProgress,{passive:true});
window.addEventListener("resize",updateProgress);
updateProgress();

if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    const visible=entries
      .filter(e=>e.isIntersecting)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!visible)return;
    const id=visible.target.dataset.chapter;
    railLinks.forEach(a=>a.classList.toggle("active",a.dataset.ch===id));
  },{rootMargin:"-22% 0px -62% 0px",threshold:[0,.12,.3,.6]});
  chapterSections.forEach(section=>observer.observe(section));
}

document.querySelectorAll("img").forEach(img=>{
  img.addEventListener("error",()=>{
    const figure=img.closest("figure");
    if(figure)figure.classList.add("image-error");
    img.style.display="none";
  },{once:true});
});

document.getElementById("year").textContent=new Date().getFullYear();
