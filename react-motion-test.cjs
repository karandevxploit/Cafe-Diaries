const fs=require('fs'),path=require('path'),assert=require('assert')
const server=require('http').createServer((req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.slice(1)
 if(!/^(images\/image_\d+.webp|index.html|menu.html|site.css|app.js)$/.test(file))return res.writeHead(404).end()
 res.setHeader('Content-Type',({'js':'application/javascript','css':'text/css','html':'text/html','webp':'image/webp'})[file.split('.').pop()]+';charset=utf-8')
 res.end(fs.readFileSync('dist/'+file))
}).listen(0,'127.0.0.1',run)
async function run(){
 const base='http://127.0.0.1:'+server.address().port+'/'
 const chrome=require('child_process').spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--disable-crash-reporter','--disable-breakpad','--no-first-run','--remote-debugging-port=0','--user-data-dir='+fs.mkdtempSync(path.join(require('os').tmpdir(),'diary-')),'about:blank'],{stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true})
 let ws;let seq=0,buffer='',sessionId
 const pending={},errors=[]
 function send(method,params={}){return new Promise((resolve,reject)=>{pending[++seq]={resolve,reject};ws.send(JSON.stringify({id:seq,method,params,sessionId}))})}
 function handle(d){
 buffer+=d+'\0'
 while(buffer.includes('\0')){
 const idx=buffer.indexOf('\0'),m=JSON.parse(buffer.slice(0,idx));buffer=buffer.slice(idx+1)
 if(m.id)m.error?pending[m.id].reject(m.error):pending[m.id].resolve(m.result)
 if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception.description)
 }
 }
 const timeout=setTimeout(()=>{console.error('Timeout',errors);chrome.kill();process.exit(1)},60000)
 try{
 const endpoint=await new Promise((resolve,reject)=>{chrome.once('exit',()=>reject(Error('Edge exited before startup')));chrome.stderr.on('data',d=>{const m=String(d).match(/ws:\/\/[^\s]+/);if(m)resolve(m[0]);else console.log(String(d).slice(0,32));})});ws=new WebSocket(endpoint);await new Promise(r=>ws.onopen=r);ws.onmessage=e=>handle(e.data); const {targetId}=await send('Target.createTarget',{url:'about:blank'})
 sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
 for(const k of ['Network','Page','Runtime'])await send(k+'.enable')
 await send('Network.setBlockedURLs',{urls:['https://*']})
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.open=()=>window.mock={location:{}}'})
 const js=async expression=>{await new Promise(resolve=>setTimeout(resolve,16));const r=await send('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 async function go(page){
 await send('Page.navigate',{url:"http://localhost:4173/"+page})
 await wait(300)
 for(let i=0;i<50&&!await js('document.readyState==="complete" && !!document.querySelector("main")');i++)await wait(80)
 assert.deepEqual(errors,[])
 console.log(page,await js('[innerWidth,document.documentElement.scrollWidth,document.querySelector("main h1").innerText,Array.from(document.querySelectorAll("main *")).filter(x=>x.getBoundingClientRect().right>innerWidth+2&&!x.closest("nav")).slice(0,4).map(x=>x.className)]'))
 assert(await js('document.documentElement.scrollWidth<=innerWidth'))
 }
 for(const width of [390,1440]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:false})
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.pathname.endsWith("index.html"))localStorage.clear()'});await go('index.html')
 assert(await js('!!document.querySelector("#intro")'))
 if(width===390||width===1440){
 await send('Page.reload',{ignoreCache:true})
 await wait(500)
 assert(await js('!!document.querySelector("#intro b") && document.querySelector("main h1 span").getAnimations().length>0'))
 await wait(1100)
 assert(await js('!document.querySelector("#intro")'))
 await js('scrollTo({top:0,behavior:"instant"})')
 await wait(1250)
 const positions=()=>js('Array.from(document.querySelectorAll("figure[data-layer]"),x=>getComputedStyle(x).transform)')
 const before=await positions()
 await wait(700)
 const after=await positions()
 assert(before.length===4 && before.every((v,i)=>v!=='none'&&v!==after[i]))
 console.log('All four photos moving',width)
 await js('document.querySelector("#menu-categories [data-component-id=card-interactive]").scrollIntoView({behavior:"instant",block:"center"})')
 await wait(150)
 const entries=await js('Array.from(document.querySelectorAll("#menu-categories [data-component-id=card-interactive]")).map(x=>x.getAnimations()[0]?.effect.getKeyframes()[0].translate).filter(Boolean)')
 console.log('Card directions',entries)
 assert(new Set(entries).size>=2)
 assert(await js('document.documentElement.scrollWidth<=innerWidth'))
 for(const section of ['#our-story','#menu-categories','#our-story']){
 await js('document.querySelector("'+section+' h2").scrollIntoView({behavior:"instant",block:"center"})')
 await wait(180)
 assert(await js('document.querySelector("'+section+' h2").getAnimations({subtree:true}).length>0'),section)
 await wait(750)
 }
 await js('scrollTo({top:0,behavior:"instant"})')
 }
 if(process.env.SCREEN&&(width===390||width===1440)){await wait(2100);fs.writeFileSync('preview'+width+'.jpg',Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:80})).data,'base64'))}
 await js('document.querySelector("[data-add]").click()')
 await go('menu.html?cat=2')
 assert(await js('document.querySelector("#menu-grid article img").getAnimations().length>0'))
 await js('const grid=document.getElementById("menu-grid"),badge=document.getElementById("bag-count-badge"),form=document.getElementById("checkout-form"),bag=document.getElementById("bag"),pay=document.getElementById("pay")')
 assert(await js('grid.children.length===3&&badge.textContent==="1"'))
 await js('document.querySelector("[data-cat]").click();document.querySelector("[data-diet=non-veg]").click()')
 assert(await js('grid.children.length===1'))
 await js('document.querySelector("[data-diet=all]").click();let input=document.querySelector("#menu-search");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(input,"pink");input.dispatchEvent(new Event("input",{bubbles:true}))')
 assert(await js('grid.children.length===1'))
 await js('grid.querySelector("button:last-child").click();document.querySelector("#nav-bag-btn").click()')
 await wait(380)
 assert(await js('bag.open&&bag.scrollWidth<=bag.clientWidth&&document.getElementById("bag-total").textContent==="₹773"'))
 await js('document.querySelector("[data-qty]").click();document.querySelector("#proceed").click()')
 await js('form.requestSubmit()')
 assert(await js('pay.open&&pay.scrollWidth<=pay.clientWidth&&!window.mock&&!!form.querySelector("small")'))
 await js('form.querySelectorAll("input").forEach(x=>x.value="Test");form.requestSubmit()')
 assert(await js('!window.mock&&form.querySelectorAll("small").length===2'))
 await js('document.getElementById("c-phone").value="+91 9876543210";document.getElementById("c-pin").value="110024";form.requestSubmit()')
 const url=new URL(await js('window.mock.location.href'))
 assert.equal(url.origin+url.pathname,'https://wa.me/919953906393')
 const msg=url.searchParams.get('text')
 assert(msg.includes('DELIVERY ADDRESS')&&msg.includes('Final Total: ₹406')&&msg.includes('Pending'))
 await js('document.querySelector("[data-type=\\"Self Pickup\\"]").click()')
 await js('form.requestSubmit()')
 const pickup=new URL(await js('window.mock.location.href')).searchParams.get('text')
 assert(!pickup.includes('ADDRESS')&&pickup.includes('Final Total: ₹366'))
 assert(await js('!JSON.stringify(localStorage).includes("9876543210")&&badge.textContent==="1"'))
 await js('document.querySelector("[data-back]").click();document.querySelector("[data-qty$=\\":0\\"]").click()')
 assert(await js('badge.textContent==="0"&&document.getElementById("bag-footer").hidden'))
 }
 assert.deepEqual(errors,[])
 console.log('Passed')
 }catch(e){console.error(e,errors);process.exitCode=1}finally{clearTimeout(timeout);ws?.close();chrome.kill();server.close()}
}


