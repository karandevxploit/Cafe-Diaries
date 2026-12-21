const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const MENU_ITEMS=settings.items, bag=$('#bag'),pay=$('#pay'),form=$('#checkout-form'),badge=$('#bag-count-badge')
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const key='cafe-diaries-v1'
let pickup=false,timer
function animate(el,frames,duration=350,delay=0){
 if(!el)return
 if(!motion.matches){el.animate([{opacity:.55},{opacity:1}],{duration:260});return}
 el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.72,.28,1)'})
}
function filterMenu(){
 renderMenu()
 all('[data-cat],[data-diet]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat?b.dataset.cat===activeCat:b.dataset.diet===activeDiet))
 all('#menu-grid article').filter(a=>a.getBoundingClientRect().top<innerHeight*.98).forEach((a,i)=>animate(a,[{opacity:0,translate:'0 14px'},{}],430,Math.min(i,5)*50))
}
function restore(){
 let data
 try{data=JSON.parse(localStorage.getItem(key))}catch{}
 for(const item of MENU_ITEMS){
 const n=data?.[item.id]
 item.qty=item.available&&Number.isInteger(n)&&n>0&&n<=99?n:0
 }
 update()
}
function totals(){
 const rows=MENU_ITEMS.filter(x=>x.qty),subtotal=rows.reduce((n,x)=>n+x.qty*x.price,0)
 const tax=Math.round(subtotal*settings.taxPercent/100),delivery=pickup||!subtotal?0:settings.delivery
 return {rows,subtotal,delivery,tax,total:subtotal+delivery+tax}
}
function update(){
 const {rows,...prices}=totals()
 badge.textContent=rows.reduce((n,x)=>n+x.qty,0)
 $('#nav-bag-btn').setAttribute('aria-label','Open shopping bag, '+badge.textContent+' items')
 for(const k in prices)$('#bag-'+k).textContent='₹'+prices[k]
 $('#bag-empty-view').hidden=!!rows.length
 $('#bag-items-view').hidden=$('#bag-footer').hidden=!rows.length
 $('#bag-items-view').innerHTML=rows.map(x=>'<div class="line"><img alt="" src="'+x.img+'"><div><strong>'+x.name+'</strong><br>₹'+x.price+' × '+x.qty+' · ₹'+x.price*x.qty+'<div>'+[-1,1,0].map((n,i)=>'<button data-qty="'+x.id+':'+n+'" aria-label="'+['Decrease','Increase','Remove'][i]+' '+x.name+'">'+['−','+','Remove'][i]+'</button>').join('')+'</div></div></div>').join('')
 $('#summary').innerHTML=rows.map(x=>'<li>'+x.qty+' × '+x.name+' @ ₹'+x.price+' — ₹'+x.qty*x.price+'</li>').join('')
 all('#summary + div .tabular-nums').forEach((el,i)=>el.textContent='₹'+Object.values(prices)[i])
 $('#status').textContent=''
 if(!rows.length&&pay.open){pay.close();bag.showModal()}
 if(grid)renderMenu()
}
function changeQty(id,delta){
 const x=MENU_ITEMS.find(x=>x.id===id)
 if(!x?.available)return
 const focused=document.activeElement,card=focused.closest('#menu-grid article'),index=all('#menu-grid article').indexOf(card)
 const n=x.qty
 x.qty=delta?Math.min(99,Math.max(0,n+delta)):0
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(totals().rows.map(x=>[x.id,x.qty]))))}catch{}
 update()
 if(index>=0)all('#menu-grid article')[index]?.querySelector(delta>0?'button:last-child':'button')?.focus({preventScroll:true})
 if(bag.open)($('[data-qty="'+id+':'+delta+'"]')||$('[data-qty]')||$('[data-close]')).focus({preventScroll:true})
 animate($('#nav-bag-btn'),[{scale:1},{scale:1.16},{scale:1}])
 if(delta>0&&!bag.open){
 const toast=$('output')
 toast.hidden=false;toast.textContent=n===99?'Maximum 99 per dish':'Added · '+x.name
 clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,1650)
 }
}
function setType(type){
 pickup=type==='Self Pickup'
 $('#delivery-fields').hidden=pickup
 all('[data-type]').forEach(b=>b.setAttribute('aria-pressed',type===b.dataset.type))
 update()
}
const nav=$('header nav'),toggle=$('#toggle')
function collapse(){nav.classList.remove('expanded');toggle.setAttribute('aria-expanded','false')}
toggle.onclick=()=>toggle.setAttribute('aria-expanded',nav.classList.toggle('expanded'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')collapse()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(b!==toggle)collapse()
 if(e.target===bag||e.target===pay){
 const r=e.target.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
 }
 if(!b)return
 if(b.dataset.add){
 changeQty(+b.dataset.add,1)
 b.textContent='Added';setTimeout(()=>b.textContent='Add to Bag',950)
 }
 if(b.dataset.qty)changeQty(...b.dataset.qty.split(':').map(Number))
 if(b.dataset.type)setType(b.dataset.type)
 if(b.matches('[data-close],[data-back],#proceed'))e.preventDefault()
 if(b.matches('[data-close]'))bag.close()
 if(b.matches('#nav-bag-btn,[data-back]')){pay.close();setType('Home Delivery');bag.showModal()}
 if(b.id==='proceed'&&totals().rows.length){bag.close();pay.showModal();pay.scrollTop=0}
})
const value=k=>$('#c-'+k).value.trim()
form.oninput=e=>{e.target.parentNode.querySelector('small')?.remove();e.target.removeAttribute('aria-invalid');$('#status').textContent=''}
form.onsubmit=e=>{
 e.preventDefault()
 const {rows,subtotal,delivery,tax,total}=totals()
 if(!rows.length)return
 let first
 const phone=value('phone').replace(/[\s-]/g,'').replace(/^(?:\+91|91)(?=\d{10}$)/,'')
 for(const input of all('#checkout-form input')){
 input.parentNode.querySelector('small')?.remove()
 input.removeAttribute('aria-invalid')
 if(pickup&&input.closest('#delivery-fields'))continue
 let msg=''
 if(!input.value.trim()&&input.id!=='c-landmark')msg='Required'
 else if(input.id==='c-phone'&&!/^[6-9]\d{9}$/.test(phone))msg='Enter a valid 10-digit Indian mobile number.'
 else if(input.id==='c-pin'&&!/^[1-9]\d{5}$/.test(value('pin')))msg='Enter a valid 6-digit PIN.'
 if(msg){input.insertAdjacentHTML('afterend','<small role="alert">'+msg+'</small>');input.setAttribute('aria-invalid','true');first??=input}
 }
 if(first)return first.focus()
 const ref=Date.now().toString(36).toUpperCase()+'-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()
 const message=['☕ NEW ORDER — CAFE DIARIES','Order ID: CD-'+ref,'','CUSTOMER DETAILS','Name: '+value('name'),'Phone: '+phone,'Order Type: '+(pickup?'Self Pickup':'Home Delivery'),'','ORDER ITEMS',...rows.map((x,i)=>(i+1)+'. '+x.name+'\nQuantity: '+x.qty+'\nUnit Price: ₹'+x.price+'\nTotal: ₹'+x.price*x.qty),'','ORDER SUMMARY','Subtotal: ₹'+subtotal,'Delivery Charges: ₹'+delivery,'Taxes: ₹'+tax,'Final Total: ₹'+total,'Demo prices — please confirm.',...pickup?[]:['','DELIVERY ADDRESS','House/Flat: '+value('house'),'Street: '+value('street'),'Area: '+value('area'),'City: '+value('city'),'PIN Code: '+value('pin'),'Landmark: '+(value('landmark')||'—')],'','SPECIAL INSTRUCTIONS',value('notes')||'None','','PAYMENT STATUS','Pending — awaiting restaurant confirmation.','Please confirm my order and share payment instructions.'].join('\n')
 const url='https://wa.me/919953906393?text='+encodeURIComponent(message)
 const tab=window.open('about:blank','_blank')
 if(tab){tab.opener=null;tab.location.href=url}
 const status=$('#status')
 status.textContent=tab?'Your order is ready. Press Send in WhatsApp to submit your order to Cafe Diaries.':'Pop-up blocked. '
 if(!tab){let a=document.createElement('a');a.href=url;a.textContent='Open WhatsApp';status.append(a)}
 status.scrollIntoView({block:'nearest'})
}
restore()
if(grid){
 const cats=all('[data-cat]')
 ;(cats[Number(new URLSearchParams(location.search).get('cat'))]||cats[0]).click()
 $('[aria-pressed=true][data-cat]').scrollIntoView({block:'nearest',inline:'nearest'})
 scrollTo({top:0,behavior:'instant'})
}
addEventListener('storage',e=>{if(!e.key||e.key===key)restore()})
addEventListener('pageshow',e=>{if(e.persisted)restore()})

