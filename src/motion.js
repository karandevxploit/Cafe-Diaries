import {useLayoutEffect,useRef} from 'react'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const preference=matchMedia('(prefers-reduced-motion: no-preference)')
const demo=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
const motion={get matches(){return demo||preference.matches}}
function syncMotion(){
 document.documentElement.classList.toggle('diary-motion',motion.matches)
}
syncMotion()
preference.addEventListener('change',syncMotion)
export function animate(el,frames,duration=350,delay=0){
 if(!el)return
 if(!motion.matches){return el.animate([{opacity:.12},{opacity:1}],{duration:480,delay:Math.min(delay,150),fill:"backwards"});return}
 return el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.22,.68,.28,1)'})
}

const cardSelector='article,[data-component-id="card-interactive"]'
// Keep neighbouring cards distinct, even when only one enters the viewport.
const entrances=[
 [-1,.14,-2,.98,'0 100% 0 0'],
 [1,.12,2,.98,'0 0 0 100%'],
 [0,1,0,.94,'100% 0 0 0'],
 [-.74,.82,-3,.94,'0 65% 65% 0'],
 [.74,-.6,2.5,.96,'0 0 65% 65%'],
 [0,-.8,0,.97,'0 0 100% 0']
]
function revealCard(card,index,delay){
 const [x,y,angle,scale,mask]=entrances[index%entrances.length]
 const small=innerWidth<760
 const dx=x*(small?54:112),dy=y*(small?42:68)
 const reveal=animate(card,[
  {opacity:0,translate:dx+'px '+dy+'px',rotate:angle*.55+'deg',scale},
  {opacity:1,translate:'0px 0px',rotate:'0deg',scale:1}
 ],small?780:920,delay)
 const photo=animate(card.querySelector('img'),[
  {clipPath:'inset('+mask+')',scale:1.035},
  {clipPath:'inset(0 0 0 0)',scale:1}
 ],small?690:825,delay+25)
 return ()=>{reveal?.cancel();photo?.cancel()}
}

export function startMotion(){
 const grid=$("#menu-grid")
let delay=0
 try{
 if(motion.matches&&!grid&&(!location.hash||location.hash==='#home')){
 document.body.insertAdjacentHTML('beforeend','<div id="intro" aria-hidden="true"><div>Every Bite Has a Story.<b>Cafe Diaries</b></div></div>')
 const intro=$('#intro')
 setTimeout(()=>intro.remove(),1380)
 for(const event of ['pointerdown','keydown','scroll'])addEventListener(event,()=>intro.remove(),{once:true,passive:true})
 delay=1050
 }
 }catch{}
 const lift=[{opacity:0,translate:'0 32px'},{}],mask=[{clipPath:'inset(0 100% 0 0)'},{}]
 animate($('#root>header'),[{opacity:0},{}],450,delay)
 const hero=$('#home section:first-child')
 function linesOf(el){
 const range=document.createRange(),text=el.firstChild
 if(!text||text.nodeType!==3)return [el]
 const lines=new Map()
 for(const m of text.data.matchAll(/\S+/g)){
 range.setStart(text,m.index);range.setEnd(text,m.index+m[0].length)
 const y=range.getBoundingClientRect().top
 lines.set(y,((lines.get(y)||'')+' '+m[0]).trim())
 }
 const nodes=Array.from(lines.values(),l=>{const s=document.createElement('span');s.style.display='block';s.textContent=l;return s})
 if(nodes.length)el.replaceChildren(...nodes)
 return nodes
 }
 if(hero){
 const photos=hero.querySelectorAll('figure[data-layer]')
 const visibility=new IntersectionObserver(([entry])=>{
  photos.forEach(photo=>photo.style.animationPlayState=entry.isIntersecting?'running':'paused')
 })
 visibility.observe(hero)
 addEventListener('pagehide',e=>{if(!e.persisted)visibility.disconnect()})
 const beans=$('[data-layer=coffee-beans] svg')
 for(let i=0;i<2;i++){const group=document.createElementNS(beans.namespaceURI,'g');group.append(beans.children[0],beans.children[1]);beans.append(group)}
 if(motion.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches)hero.onpointermove=e=>{beans.style.translate=8*(e.clientX/innerWidth-.5)+'px '+6*(e.clientY/innerHeight-.5)+'px'}
 animate(hero.querySelector('.font-handwritten'),mask,660,delay)
 linesOf($('main h1')).forEach((s,i)=>animate(s,lift,720,delay+100+i*100))
 hero.querySelectorAll('p,a').forEach((s,i)=>animate(s,lift,600,delay+310+i*60))
 hero.querySelectorAll('figure').forEach((s,i)=>animate(s,[{opacity:0,scale:.93,translate:(i%2?23:-23)+"px 35px",rotate:(i%2?3:-4)+"deg"},{}],950,delay+110+i*115))
 }

 // Re-arm only after a full exit so small scroll reversals do not flicker.

 const progress=document.createElement('div')
 progress.id='reading-progress'
 progress.setAttribute('aria-hidden','true')
 document.body.append(progress)
 const layers=all('main section:first-child figure, main section:not(:first-child) figure, #our-story img')
 let frame=0
 function paint(){
  frame=0
  const distance=document.documentElement.scrollHeight-innerHeight
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,distance)))+')'
  if(!motion.matches)return
  const positions=layers.map(el=>el.getBoundingClientRect())
  positions.forEach((rect,i)=>{
   if(rect.bottom<0||rect.top>innerHeight)return
   const ratio=(rect.top+rect.height/2-innerHeight/2)/(innerHeight+rect.height)
   layers[i].style.setProperty('--drift',(ratio*(i%2?1:-1)*(innerWidth<760?14:28)).toFixed(2)+'px')
  })
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 for(const event of ['resize','scroll','load','pageshow'])addEventListener(event,schedule,{passive:true})
 schedule()
 const panels=all('#home article,#menu-categories [data-component-id=card-interactive]')
 const running=new WeakMap()
 const active=new WeakSet()
 const observer=new IntersectionObserver(entries=>{
 let stagger=0,cardOrder=0
 for(const {target:t,isIntersecting} of entries){
 if(!isIntersecting){active.delete(t);running.get(t)?.();continue}
 if(active.has(t))continue
 active.add(t)
 if(t.matches(cardSelector)){
  running.set(t,revealCard(t,panels.indexOf(t),Math.min(cardOrder++,4)*90))
  continue
 }
 if(t.getAnimations().some(a=>a.playState==='running'))continue
 const image=t.matches('img'),note=t.matches('.font-handwritten')
 const frames=image?[{clipPath:'inset(0 0 90% 0)',scale:1.05,opacity:.3},{}]:note?mask:lift
 const nodes=t.matches('h2')?linesOf(t):[t]
 const offset=Math.min(stagger++,4)*55
 nodes.forEach((n,j)=>animate(n,frames,image?930:760,offset+j*85))
 }
 },{rootMargin:'0px 0px -3%'})
 all('main section:not(:first-child) article, #menu-categories [data-component-id=card-interactive], main section:not(:first-child) :is(h2,h3,img,.font-handwritten,.tabular-nums),main section[aria-label="Café highlights"] .grid>div,main section:not(:first-child) :is(p,.add-to-bag-btn),#menu-root h1,#menu-root label,#menu-root nav,#root>footer>div').forEach(t=>{if(!t.parentElement.closest(cardSelector))observer.observe(t)})

 // Replay the hero only after the whole composition has left the viewport.
 if(hero){
  let left=false
  const replay=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting){left=true;return}
   if(!left)return
   left=false
   hero.querySelectorAll('h1 span,figure,.font-handwritten,a').forEach((node,i)=>{
    const frames=node.matches('figure')?[{opacity:0,scale:.88,translate:'0 28px'},{}]:lift
    animate(node,frames,720,(i%5)*75)
   })
  })
  replay.observe(hero)
  addEventListener('pagehide',e=>{if(!e.persisted)replay.disconnect()})
 }
 function enhance(){
 if(!motion.matches||!window.gsap)return
 const script=document.createElement('script')
 script.src='https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js'
 script.onload=()=>{
 gsap.registerPlugin(ScrollTrigger)
 const media=gsap.matchMedia()
 media.add('(min-width:1024px) and (prefers-reduced-motion:no-preference)',()=>{
 all('main section:not(:first-child) figure img,#our-story img,#signature-dishes article img').forEach(el=>gsap.fromTo(el,{y:-5},{y:5,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}))
 })
 addEventListener('pagehide',e=>{if(!e.persisted)media.revert()})
 }
 document.head.append(script)
 }
 if(window.gsap)enhance()
 else $('script[src*="gsap.min"]')?.addEventListener('load',enhance,{once:true})
 addEventListener('pagehide',e=>{if(!e.persisted)observer.disconnect()})
}

// Each React card owns its entry and cancels pending motion on unmount.
export function useCardMotion(index){
 const ref=useRef(null)
 useLayoutEffect(()=>{
  const card=ref.current
  let cancel
  const observer=new IntersectionObserver(([entry])=>{
   cancel?.();if(!entry.isIntersecting)return
   const delay=(index%3)*85
   cancel=revealCard(card,index,delay)
  },{rootMargin:'0px 0px -2%'})
  observer.observe(card)
  return ()=>{observer.disconnect();cancel?.()}
 },[index])
 return ref
}
export function useOrderMotion(active){
 const ref=useRef(null)
 useLayoutEffect(()=>{
  if(!active)return
  const animation=animate(ref.current,[{opacity:0,translate:'0 12px',scale:.98},{}],340)
  return ()=>animation?.cancel()
 },[active])
 return ref
}
