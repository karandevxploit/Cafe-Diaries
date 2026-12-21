const fs=require('fs'),{execFileSync}=require('child_process')
const folder=k=>fs.readdirSync('.').find(x=>x.includes(k)&&x.includes('desktop'))
const read=k=>fs.readFileSync(folder(k)+'/code.html','utf8').replaceAll('\r','')
const save=(n,s)=>fs.writeFileSync('dist/'+n,s)
fs.mkdirSync('dist/images',{recursive:true})
for(let i=1;i<=20;i++){
 const path='/images/image_'+i,out='dist'+path+'.webp',src=folder('home')+path+'.png'
 if(!fs.existsSync(out)||fs.statSync(out).mtimeMs<fs.statSync(src).mtimeMs)
 execFileSync('ffmpeg',['-loglevel','error','-y','-i',src,'-vf','scale=900:-2','-quality','82',out])
}
const home=read('home')
const sources=['Pages.jsx','App.jsx','index.html','menu.html'].map(n=>fs.readFileSync('src/'+n,'utf8')).join('\n')
for(const page of ['index.html','menu.html'])fs.copyFileSync('src/'+page,'dist/'+page)
require(require.resolve('esbuild',{paths:[__dirname+'/src']})).buildSync({entryPoints:['src/App.jsx'],bundle:true,minify:true,define:{'process.env.NODE_ENV':'"production"'},outfile:'dist/app.js'})
const base=process.env.SITE_URL||process.env.CF_PAGES_URL
if(base){
 const root=new URL(base).origin
 save('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/menu.html'].map(p=>'<url><loc>'+root+p+'</loc></url>').join('')+'</urlset>')
 save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml')
}else{
 fs.rmSync('dist/sitemap.xml',{force:true})
 save('robots.txt','User-agent: *\nAllow: /\n')
}
const theme=Function(home.split('<script id="tailwind-config">')[1].split('if (typeof module')[0]+'return tailwind.config.theme.extend')()
let vars=''
for(let [k,p] of Object.entries({colors:'color',spacing:'spacing',borderRadius:'radius',fontFamily:'font',fontSize:'text',transitionDuration:'duration'}))
 for(let [name,v] of Object.entries(theme[k])){
 let key='--'+p+'-'+name
 vars+=key+':'+(p==='text'?v[0]:v)+';'
 if(p==='text')for(let [a,b] of Object.entries(v[1]))vars+=key+'--'+a.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+b+';'
 }
const css=n=>fs.readFileSync(require.resolve('tailwindcss/'+n+'.css'),'utf8')
require('tailwindcss').compile(css('theme')+'@theme{'+vars+'}'+css('preflight')+'@tailwind utilities;').then(c=>save('site.css',c.build(sources.split(/[\s"'<>]+/))+'\n'+fs.readFileSync('site.css','utf8')))




