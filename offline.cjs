const fs=require('fs')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const images={}
let app=read('app.js')
 .replace(/href:"menu\.html(\?cat=)?/g,(_,cat)=>'href:"?menu=1'+(cat?'&cat=':''))
 .replaceAll('href:"index.html','href:"?home=1')
 .replace(/"images\/image_\d+\.webp"/g,s=>{
 const file=JSON.parse(s)
 images[file]='data:image/webp;base64,'+fs.readFileSync('dist/'+file).toString('base64')
 return 'photos['+s+']'
 })
if(Object.keys(images).length!==20||!app.includes('href:"?menu=1'))throw Error('Check offline assets and navigation')
const html=read('index.html').replace(/<link [^>]*fonts.googleapis[^>]*>/g,'')
.replace('<link rel="stylesheet" href="site.css">',()=>'<style>'+read('site.css')+'</style>')
.replace(/<script defer src="app.js"><\/script><script async[^>]+><\/script>/,()=>'<script>const photos='+JSON.stringify(images)+';'+app.replace(/<\/script/gi,'<\\/script')+'</script>')
fs.writeFileSync('CafeDiaries.html',html)
