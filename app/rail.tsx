import {useRef,useEffect,useState,type ReactNode} from "react";
import {ArrowLeft,ArrowRight,Pause,Play} from "lucide-react";
function move(el:HTMLDivElement|null,dir:number){
 if(!el?.firstElementChild)return;
 const end=el.scrollWidth-el.clientWidth;
 const dest=dir>0&&el.scrollLeft>=end-2?0:dir<0&&el.scrollLeft<=2?end:el.scrollLeft+dir*(el.firstElementChild.getBoundingClientRect().width+18);
 el.scrollTo({left:dest,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
}
export default function Rail({children,lang}:{children:ReactNode;lang:number}){
const rail=useRef<HTMLDivElement>(null);
const [paused,setPaused]=useState(false),[visible,show]=useState(false),[hover,H]=useState(false),[overflow,O]=useState(false),[reduced,R]=useState(false);
useEffect(()=>{const el=rail.current!;const observer=new IntersectionObserver(([v])=>show(v.isIntersecting));observer.observe(el);
const size=new ResizeObserver(()=>O(el.scrollWidth>el.clientWidth+2));size.observe(el);
const media=matchMedia("(prefers-reduced-motion:reduce)");const pref=()=>R(media.matches);pref();media.addEventListener("change",pref);
return ()=>{observer.disconnect();size.disconnect();media.removeEventListener("change",pref)}},[]);
useEffect(()=>{if(paused||!visible||hover||!overflow||reduced)return;const id=setInterval(()=>{if(!document.hidden&&!document.querySelector("dialog[open]"))move(rail.current,1)},3600);return ()=>clearInterval(id)},[paused,visible,hover,overflow,reduced]);
return <div className={paused?"showcase paused":"showcase"}><div className="railTools">{overflow&&<button aria-label={lang?"Projet précédent":"Previous project"} onClick={()=>{setPaused(true);move(rail.current,-1)}}><ArrowLeft size={16}/></button>}{!reduced&&<button aria-label={paused?(lang?"Reprendre":"Play motion"):(lang?"Pause":"Pause motion")} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}{overflow&&<button aria-label={lang?"Projet suivant":"Next project"} onClick={()=>{setPaused(true);move(rail.current,1)}}><ArrowRight size={16}/></button>}</div><div className="rail" ref={rail} onPointerEnter={e=>H(e.pointerType==="mouse")} onPointerLeave={()=>H(false)} onTouchStart={()=>setPaused(true)} onFocusCapture={()=>setPaused(true)}>{children}</div></div>
}
