const fs=require('fs'), sharp=require('sharp')
async function build(){
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('public','dist',{recursive:true})
for(const f of ['CNAME','resume.pdf'])if(fs.existsSync(f))fs.copyFileSync(f,'dist/'+f)
const content=fs.readFileSync('screen.html','utf8')
const code=(await require('esbuild').build({entryPoints:['app.js'],bundle:true,write:false,minify:true,legalComments:'inline',target:'es2021'})).outputFiles[0].text
const base=(x)=>x.toString('base64')
const wall='data:image/jpeg;base64,'+base(await sharp('wall.png').jpeg({quality:93}).toBuffer())
const resume='data:image/png;base64,'+base(fs.readFileSync('resume-1.png'))
const pdf=base(fs.readFileSync('resume.pdf'))
const ios='data:image/jpeg;base64,'+base(await sharp('ios.png').jpeg({quality:92}).toBuffer())
const native={}
for(let k of fs.readdirSync('ic'))native[k.split('.')[0]]='data:image/png;base64,'+base(await sharp('ic/'+k).resize(144).png().toBuffer())
const desk='data:image/jpeg;base64,'+base(await sharp('Desk-view.png').resize(1280).jpeg({quality:84}).toBuffer())
const lic=['three/LICENSE','lucide/LICENSE'].map(x=>fs.readFileSync('node_modules/'+x,'utf8')).join('\n')
fs.writeFileSync('dist/index.html',content.replace('/* STYLE */',()=>fs.readFileSync('style.css','utf8')).replace('/* SCRIPT */',()=>`const iosURL='${ios}',nativeIcons=${JSON.stringify(native)},deskURL='${desk}',wallURL='${wall}',resumeURL='${resume}',pdfData='${pdf}';\n${code}`).replace('</html>','<!--'+lic+'--></html>'))
}
build().catch(e=>{console.error(e);process.exit(1)})
