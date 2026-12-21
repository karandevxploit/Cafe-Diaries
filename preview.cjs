const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',webp:'image/webp',xml:'application/xml',txt:'text/plain'}
const port=Number(process.env.PORT||4173)
function start(host){
const server=http.createServer((req,res)=>{
 const pathname=req.url.split('?')[0]
 const file=pathname==='/'?'index.html':pathname.slice(1)
 if(!/^(index\.html|menu\.html|app\.js|site\.css|images\/image_\d+\.webp|sitemap\.xml|robots\.txt)$/.test(file))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,'dist',file),(err,data)=>{
  if(err)return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store'})
  res.end(data)
 })
})
server.on('error',err=>{console.error(host,err.message);if(host==='127.0.0.1')process.exit(1)})
server.listen(port,host,()=>console.log('Cafe Diaries',host,port))
}
start('127.0.0.1');start('::1')
