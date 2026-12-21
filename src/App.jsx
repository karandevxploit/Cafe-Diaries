import React,{useState,useRef,useEffect,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Header,Home,Menu,Bag,Checkout} from './Pages'
import {startMotion,animate,useOrderMotion} from './motion'
import settings from '../menu.json'

const key='cafe-diaries-v1'
const menuPage=location.pathname.endsWith('/menu.html') || (location.protocol==='file:' && new URLSearchParams(location.search).has('menu'))
function readCart(){
 let data
 try{data=JSON.parse(localStorage.getItem(key))}catch{}
 const result={}
 for(const x of settings.items){
  const n=data?.[x.id]
  if(x.available&&Number.isInteger(n)&&n>0&&n<=99)result[x.id]=n
 }
 return result
}
function totals(cart,pickup){
 const rows=settings.items.filter(x=>cart[x.id]).map(x=>({...x,qty:cart[x.id]}))
 const subtotal=rows.reduce((n,x)=>n+x.qty*x.price,0)
 const tax=Math.round(subtotal*settings.taxPercent/100),delivery=pickup||!subtotal?0:settings.delivery
 return {rows,subtotal,delivery,tax,total:subtotal+delivery+tax}
}
function outside(e){
 if(e.target!==e.currentTarget)return
 const r=e.target.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
}
function App(){
 const [cart,setCart]=useState(readCart)
 const [pickup,setPickup]=useState(false)
 const [added,setAdded]=useState(null)
 const [errors,setErrors]=useState({})
 const [status,setStatus]=useState(null)
 const bag=useRef(),pay=useRef(),timer=useRef()
 const toast=useOrderMotion(added)
 const order=totals(cart,pickup)
 const count=order.rows.reduce((s,x)=>s+x.qty,0)
 useLayoutEffect(()=>{
  startMotion()
  if(menuPage)document.querySelector('[data-cat][aria-pressed=true]')?.scrollIntoView({inline:'nearest',block:'nearest'})
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
 },[])
 useEffect(()=>{
  function sync(){setCart(readCart());setStatus(null)}
  window.addEventListener('storage',sync)
  window.addEventListener('pageshow',sync)
  return ()=>{clearTimeout(timer.current);window.removeEventListener('storage',sync);window.removeEventListener('pageshow',sync)}
 },[])
 useEffect(()=>{if(!count&&pay.current.open)openBag()},[count])
 useEffect(()=>{if(status)document.getElementById('status').scrollIntoView({block:'nearest'})},[status])
 function change(id,delta){
  const item=settings.items.find(x=>x.id===id)
  if(!item?.available)return
  const n=cart[id]||0,next={...cart}
  next[id]=delta?Math.min(99,Math.max(0,n+delta)):0
  if(!next[id])delete next[id]
  try{localStorage.setItem(key,JSON.stringify(next))}catch{}
  setCart(next);setStatus(null)
  animate(document.getElementById('nav-bag-btn'),[{scale:1},{scale:1.16},{scale:1}])
  if(delta>0&&!bag.current.open){
   setAdded({id,text:n===99?'Maximum 99 per dish':'Added · '+item.name})
   clearTimeout(timer.current);timer.current=setTimeout(()=>setAdded(null),1200)
  }
 }
 function select(type){setPickup(type);setStatus(null);setErrors({})}
 function openBag(e){
  e?.preventDefault();pay.current.close();select(false);bag.current.showModal()
 }
 function checkout(e){
  e.preventDefault()
  if(!count)return
  bag.current.close();pay.current.showModal();pay.current.scrollTop=0
 }
 function clear(e){setErrors({...errors,[e.target.id]:null});setStatus(null)}
 function submit(e){
  e.preventDefault()
  const form=e.currentTarget,value=k=>form.elements.namedItem('c-'+k).value.trim()
  const {rows,subtotal,delivery,tax,total}=order
  if(!rows.length)return
  const issues={}
 const phone=value('phone').replace(/[\s-]/g,'').replace(/^(?:\+91|91)(?=\d{10}$)/,'')
 for(const input of form.querySelectorAll('input')){
 if(pickup&&input.closest('#delivery-fields'))continue
 let msg=''
 if(!input.value.trim()&&input.id!=='c-landmark')msg='Required'
 else if(input.id==='c-phone'&&!/^[6-9]\d{9}$/.test(phone))msg='Enter a valid 10-digit Indian mobile number.'
 else if(input.id==='c-pin'&&!/^[1-9]\d{5}$/.test(value('pin')))msg='Enter a valid 6-digit PIN.'
 if(msg)issues[input.id]=msg
 }
 setErrors(issues)
 if(Object.keys(issues).length)return document.getElementById(Object.keys(issues)[0]).focus()
 const ref=Date.now().toString(36).toUpperCase()+'-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()
 const message=['☕ NEW ORDER — CAFE DIARIES','Order ID: CD-'+ref,'','CUSTOMER DETAILS','Name: '+value('name'),'Phone: '+phone,'Order Type: '+(pickup?'Self Pickup':'Home Delivery'),'','ORDER ITEMS',...rows.map((x,i)=>(i+1)+'. '+x.name+'\nQuantity: '+x.qty+'\nUnit Price: ₹'+x.price+'\nTotal: ₹'+x.price*x.qty),'','ORDER SUMMARY','Subtotal: ₹'+subtotal,'Delivery Charges: ₹'+delivery,'Taxes: ₹'+tax,'Final Total: ₹'+total,'Demo prices — please confirm.',...pickup?[]:['','DELIVERY ADDRESS','House/Flat: '+value('house'),'Street: '+value('street'),'Area: '+value('area'),'City: '+value('city'),'PIN Code: '+value('pin'),'Landmark: '+(value('landmark')||'—')],'','SPECIAL INSTRUCTIONS',value('notes')||'None','','PAYMENT STATUS','Pending — awaiting restaurant confirmation.','Please confirm my order and share payment instructions.'].join('\n')
 const url='https://wa.me/919953906393?text='+encodeURIComponent(message)
 const tab=window.open('about:blank','_blank')
 if(tab){tab.opener=null;tab.location.href=url}
 setStatus(tab?'Your order is ready. Press Send in WhatsApp to submit your order to Cafe Diaries.':<a href={url}>Open WhatsApp</a>)
 }
 return <>
  <Header count={count} open={openBag}/>
  {menuPage?<Menu cart={cart} change={change}/>:<Home change={change} added={added?.id}/>}
  <Bag dialog={bag} order={order} change={change} checkout={checkout} outside={outside}/>
  <Checkout dialog={pay} {...{order,pickup,select,errors,clear,status,submit,outside}} back={openBag}/>
  {added&&<output ref={toast} role="status">{added.text}</output>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
