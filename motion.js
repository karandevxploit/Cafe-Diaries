{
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
 const lift=[{opacity:0,translate:'0 24px'},{}],mask=[{clipPath:'inset(0 100% 0 0)'},{}]
 animate($('body>header'),[{opacity:0},{}],450,delay)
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
 const beans=$('[data-layer=coffee-beans] svg')
 for(let i=0;i<2;i++){const group=document.createElementNS(beans.namespaceURI,'g');group.append(beans.children[0],beans.children[1]);beans.append(group)}
 if(motion.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches)hero.onpointermove=e=>{beans.style.translate=8*(e.clientX/innerWidth-.5)+'px '+6*(e.clientY/innerHeight-.5)+'px'}
 animate(hero.querySelector('.font-handwritten'),mask,660,delay)
 linesOf($('main h1')).forEach((s,i)=>animate(s,lift,720,delay+100+i*100))
 hero.querySelectorAll('p,a').forEach((s,i)=>animate(s,lift,600,delay+310+i*60))
 hero.querySelectorAll('figure').forEach((s,i)=>animate(s,[{opacity:0,scale:.94},{}],800,delay+150+i*85))
 }

 // Re-arm only after a full exit so small scroll reversals do not flicker.
 const active=new WeakSet()
 const observer=new IntersectionObserver(entries=>{
 let stagger=0
 for(const {target:t,isIntersecting} of entries){
 if(!isIntersecting){active.delete(t);continue}
 if(active.has(t))continue
 active.add(t)
 if(t.getAnimations().some(a=>a.playState==='running'))continue
 const image=t.matches('img'),note=t.matches('.font-handwritten')
 const frames=image?[{clipPath:'inset(0 0 90% 0)',scale:1.05,opacity:.3},{}]:note?mask:lift
 const nodes=t.matches('h2')?linesOf(t):[t]
 const offset=Math.min(stagger++,4)*55
 nodes.forEach((n,j)=>animate(n,frames,image?830:690,offset+j*85))
 }
 },{rootMargin:'0px 0px -3%'})
 all('main section:not(:first-child) :is(h2,h3,img,.font-handwritten,.tabular-nums),main section[aria-label="Café highlights"] .grid>div,main section:not(:first-child) :is(p,.add-to-bag-btn),#menu-root h1,#menu-root label,#menu-root nav,body>footer>div').forEach(t=>observer.observe(t))
 if(grid){
 const cards=new IntersectionObserver(entries=>{
 let i=0
 for(const {target,isIntersecting} of entries){
 if(isIntersecting){
 if(!target.getAnimations().length)animate(target,[{opacity:0,translate:'0 26px',scale:.97},{}],650,Math.min(i++,3)*75)
 }
 }
 },{rootMargin:'0px 0px -2%'})
 function watchCards(){
 cards.disconnect()
 for(const card of grid.children){
 if(card.getBoundingClientRect().top>=innerHeight*.98)cards.observe(card)
 }
 }
 watchCards()
 const changes=new MutationObserver(watchCards)
 changes.observe(grid,{childList:true})
 addEventListener('pagehide',e=>{if(!e.persisted){changes.disconnect();cards.disconnect()}})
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
 else $('script[src*="gsap.min"]').addEventListener('load',enhance,{once:true})
 addEventListener('pagehide',e=>{if(!e.persisted)observer.disconnect()})
}
