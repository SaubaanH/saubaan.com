import {studio} from './scene'
import {Smartphone,Monitor,PanelsTopLeft,Mail,Folders,Gamepad2,Phone,UserRound,FileText,MessageCircle,ChevronLeft,ChevronRight,ArrowUpRight,Wifi,BatteryFull,Signal,House,SquareMousePointer,Hand,Cpu,CircuitBoard,Folder,Settings2,Download,Search,PanelLeft,ArrowLeft,ArrowRight,LayoutGrid,List,X,Minus,Plus,Maximize2,Info,Check,Copy,MousePointer2,Command,SlidersHorizontal,Camera,Menu,SquareArrowOutUpRight,Cloud,BookOpen,ChevronsUpDown,Keyboard,Volume2,Scan,BriefcaseBusiness,ExternalLink} from 'lucide'
const icons={Smartphone,Monitor,PanelsTopLeft,Mail,Folders,Gamepad2,Phone,UserRound,FileText,MessageCircle,ChevronLeft,ChevronRight,ArrowUpRight,Wifi,BatteryFull,Signal,House,SquareMousePointer,Hand,Cpu,CircuitBoard,Folder,Settings2,Download,Search,PanelLeft,ArrowLeft,ArrowRight,LayoutGrid,List,X,Minus,Plus,Maximize2,Info,Check,Copy,MousePointer2,Command,SlidersHorizontal,Camera,Menu,SquareArrowOutUpRight,Cloud,BookOpen,ChevronsUpDown,Keyboard,Volume2,Scan,BriefcaseBusiness,ExternalLink}
function ico(k,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[k].map(([n,a])=>'<'+n+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'}
const $=id=>document.getElementById(id),qs=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)]
const on=(s,fn)=>{let o=qs(s);if(o)o.onclick=fn}
const btn=(a,inner,cls='',label='')=>'<button data-do="'+a+'" class="'+cls+'" '+(label?'title="'+label+'" aria-label="'+label+'"':'')+'>'+inner+'</button>'
const email='s25hasan@uwaterloo.ca',pdfURL=URL.createObjectURL(new Blob([Uint8Array.from(atob(pdfData),c=>c.charCodeAt(0))],{type:'application/pdf'}))
const apple='<svg viewBox="0 0 180 210" width="15" height="17" fill="currentColor"><path d="M144 106C144 88 154 77 164 70C153 54 136 48 122 48C108 48 96 57 88 57C79 57 69 49 55 49C37 49 12 66 12 102C12 143 41 192 60 192C71 192 78 184 93 184C108 184 113 192 126 192C145 192 161 162 169 141C153 134 144 121 144 106ZM90 45C111 46 129 25 128 4C107 6 89 25 90 45Z"/></svg>'
document.body.style.setProperty('--wall','url('+wallURL+')')
const views=[['phone','Smartphone','Phone'],['desk','PanelsTopLeft','Desk'],['mac','Monitor','Mac']]
$('views').innerHTML=views.map(([id,i,t],n)=>btn('view:'+id,ico(i,17)+t,'camera',t+' ('+(n+1)+')')).join('')
$('help').innerHTML=ico('SlidersHorizontal',18)
const time=()=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}),date=()=>new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
function clock(){
 $('status').innerHTML='<time>'+time().split(' ')[0]+'</time><i></i><span>'+ico('Signal',17)+ico('Wifi',17)+ico('BatteryFull',22)+'</span>'
 $('menu').innerHTML=btn('menu:apple',apple,'','Apple menu')+['Finder','File','View','Go','Window','Help'].map(t=>btn('menu:'+t,t)).join('')+'<span></span>'+btn('search',ico('Search',15),'','Search')+ico('Wifi',16)+btn('guide',ico('SlidersHorizontal',15),'','View settings')+'<time>'+date()+' &nbsp;'+time()+'</time>'
}
clock();setInterval(clock,15000)
let view='desk',change,flat=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let mobile='home',dir='apps',z=10,timer,sidebar=true,list=false,historyDirs=[],future=[],filter='',zoom=1,drag=null,remote=false
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2200)}
const tip=(s,e)=>{let el=$('tooltip');el.hidden=!s;if(!s)return;el.textContent=s==='phone'?'Open phone':'Use Mac';el.style.left=Math.min(innerWidth-128,e.clientX+13)+'px';el.style.top=e.clientY+17+'px'}
tip()
function ready(v){
 document.body.dataset.settled=v;if(v==='phone'&&mobile==='remote')preview()
 $('expand').hidden=flat||!['mac','focus'].includes(v)
 $('expand').innerHTML=ico(v==='mac'?'Maximize2':'Monitor',16)+(v==='mac'?'Expand screen':'Full monitor')
 all('.win',$('wins')).forEach(el=>{if(!el.dataset.moved&&!el.classList.contains('min')){el.style.left=Math.max(0,($('mac').clientWidth-el.offsetWidth)/2)+'px';el.style.top=Math.max(v==='mac'?57:33,($('mac').clientHeight-el.offsetHeight)/2-(v==='mac'?14:46))+'px'}clampWin(el)})
 
 $('mac').inert=v!=='mac'&&v!=='focus';$('phone').inert=v!=='phone'
}
function go(v){
 tip();closeMenu()
 if(v==='mac'&&flat)v='focus'
 if(!views.some(a=>a[0]===v)&&v!=='focus')return
 $('expand').hidden=true
 if(v==='mac'&&!qs('.win'))open('finder')
 if(v==='phone'&&mobile==='remote')renderMobile();$('phone').inert=true;$('mac').inert=true
 view=v;document.body.dataset.mode=v;document.body.dataset.settled=''
 all('.camera').forEach((o,i)=>o.setAttribute('aria-pressed',views[i][0]===(v==='focus'?'mac':v)))
 if(flat){ready(v);return}
 change(v,reduce)
}
const contact=()=>'<div class="contact"><a href="mailto:'+email+'">'+ico('Mail',17)+' Email me</a>'+btn('copy',ico('Copy',16),'','Copy email')+'<a href="https://www.linkedin.com/in/saubaan/" target="_blank" rel="noopener">LinkedIn '+ico('ArrowUpRight',15)+'</a></div>'
const projects={
 games:['Games Hub','Gamepad2','#c1b8ff','TextNow · iOS & Android','6M+','users reached','I built a games hub for iOS and Android.','I used Jetpack Compose and SwiftUI to open HTML5 games inside TextNow. The games loaded from Amazon S3 using signed URLs.',['Native app','Signed URL','HTML5 game']],
 yello:['Yello!','Phone','#ffda8c','TextNow · Android','Android','prototype','I pitched a kids’ phone to TextNow and built the Android prototype.','The prototype locked down the device and limited calls and texts to contacts approved by a parent. I built the sync between the parent portal and the phone. The product launched in October 2026.',['Parent portal','Approved contacts','Phone']],
 wallet:['Points Wallet','BriefcaseBusiness','#9adcd6','TextNow · Android','Kotlin','Jetpack Compose','I built the front end for a loyalty points wallet.','I connected the wallet to the backend and added offline caching so the app could keep a local copy of wallet data.',['Backend','Local cache','Wallet']],
 cluo:['Cluo','Monitor','#a9d5ff','PinkByte · iOS, macOS & Android','5,000+','users','I built a remote desktop app that streams a computer to another device.','I built a location manager that routed users to the closest available server, reducing latency by up to 25%. Try a simulation of this portfolio’s desktop below.',['Client','Nearest server','Desktop']],
 hand:['Robotic hand','Hand','#a2dfca','Personal project · STM32 & Kotlin','3 pads','5 servo motors','I built a Kotlin app to monitor muscle activity and control a 3D-printed robotic hand.','Three EMG pads read forearm activity. The STM32 smooths the signals and maps them to groups of fingers. Each finger has its own servo. Manual commands from the app bypass the EMG input over Bluetooth.',['EMG pads','STM32','Servos']],
 homekit:['Smart home','House','#ffce93','Personal project · Arduino & Flutter','Arduino','C++ & Dart','I built a smart home system with an app to monitor and control household devices.','The Arduino runs C++. I built the cross-platform companion app in Flutter and Dart.',['Flutter','Arduino','Devices']],
 kernel:['Real-time kernel','Cpu','#b0ceff','ECE 350 · Course project','STM32F4','Embedded C','I wrote parts of a real-time operating system kernel in C.','The kernel ran on an STM32F4 microcontroller. I used STM32CubeIDE to work on the firmware.'],
 digital:['Digital design','CircuitBoard','#c8b6fe','ECE 327 · Coursework','FPGA','Quartus & Vivado','I studied digital circuit design in Verilog, SystemVerilog and VHDL.','My coursework covered synthesis, timing verification, pipelining and moving registers to shorten the slowest path.']
}
const names={finder:'Finder',apps:'Mobile work',hardware:'Hardware',about:'About me',resume:'Résumé',contact:'Contact',...Object.fromEntries(Object.entries(projects).map(([k,v])=>[k,v[0]]))}
const collections={apps:['games','yello','wallet','cluo'],hardware:['hand','homekit','kernel','digital']}
const iconArt=(i,color)=>'<span class="art" style="--ink:'+color+'">'+ico(i,54)+'</span>'
function story(id,small=false){
 if(id==='about')return '<article><div class="profile">SH</div><h1>Saubaan Hasan</h1><h4>Mobile engineer · Waterloo</h4><p>At 12, I ran a phone and computer repair business from my basement. Today I study Computer Engineering at Waterloo and build apps for iOS and Android.</p>'+btn(small?'app:hardware':'folder:hardware',ico('Cpu')+' Hardware projects '+ico('ChevronRight'),'action')+'<p>I got into robotics in high school. Now I build the software on both ends of the connection, from the Android app to the microcontroller.</p>'+contact()+'</article>'
 if(id==='resume')return '<div class="pdfbar">'+btn('zoom:-',ico('Minus',17),'','Zoom out')+btn('zoom:+',ico('Plus',17),'','Zoom in')+'<a href="'+pdfURL+'" target="_blank">Open PDF '+ico('ExternalLink',14)+'</a><a href="'+pdfURL+'" download="Saubaan-Hasan.pdf">'+ico('Download',16)+' Save</a></div><div class="paper"><img width="100%" alt="Saubaan Hasan, University of Waterloo Computer Engineering, résumé. Open PDF for selectable text." src="'+resumeURL+'"></div>'
 if(id==='contact')return '<article><h1>Get in touch</h1><p>'+email+'</p>'+contact()+'</article>'
 let [title,icon,color,company,value,unit,lead,copy,flow]=projects[id]
 return '<article class="project" style="--ink:'+color+'"><h4>'+company+'</h4><h1>'+title+'</h1>'+iconArt(icon,color)+'<div class="metric">'+value+' <small>'+unit+'</small></div><p>'+lead+'</p>'+(id==='cluo'?btn('remote',ico('SquareMousePointer',18)+' Try desktop demo','action'):'')+'<details '+(!small?'open':'')+'><summary>How it works</summary><p>'+copy+'</p>'+(flow?'<div class="flow">'+flow.join(' '+ico('ChevronRight',13)+' ')+'</div>':'')+'</details>'+(small?btn('show:'+id,ico('Monitor',18)+' View on Mac','textlink'):'')+'</article>'
}
const phoneApps=[
 ['games','TextNow','<svg viewBox="0 0 48 48"><path fill="white" d="M4 23C4 12 14 5 24 5S44 12 44 23 34 40 24 40Q20 40 16 39L7 43 9 34Q4 29 4 23"/><path d="M17 23H31M24 16V30" fill="none" stroke="#8452e8" stroke-linecap="round" stroke-width="3.6"/></svg>'],
 ['cluo','Cluo','<svg viewBox="0 0 48 48"><rect x="4" y="6" width="34" height="26" rx="7" fill="#b3edff"/><rect x="11" y="13" width="33" height="26" rx="7" fill="#fff"/><path d="M24 21L24 35 28 31 33 36 35 34 30 29 35 28Z" fill="#1a68dc"/></svg>'],
 ['wasly','Wasly','<svg viewBox="0 0 48 48"><path d="M5 13L14 36 24 15 33 36 43 13" fill="none" stroke="#0a3d37" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'],
 ['snipr','Snipr','<svg viewBox="0 0 48 48"><path fill="#fff" d="M39 7H18L5 23H20L14 31 23 31 19 41 42 20H25L29 15H34Z"/><path fill="#ffc1bc" d="M5 40H15L20 34H10Z"/></svg>'],
 ['nomi','nomi','<span class="nomi-letter">n<span>.</span></span>']
]
const phoneArt=k=>'<span aria-hidden="true" class="square ios-'+k+'">'+phoneApps.find(a=>a[0]===k)[2]+'</span>'
const newApps={wasly:{},snipr:{},nomi:{}}
const phoneUtility=[['contact','Mail','contact'],['about','About me','about'],['resume','Résumé','resume'],['guide','Settings','guide']]
function launcher(){
 return '<div class="ioshome">'+btn('app:about','<div class="initial">SH</div><div class="widgetName"><b>Saubaan Hasan</b><small>Mobile Engineer</small></div>'+ico('ChevronRight',17),'widget')+'<div class="appgrid">'+phoneApps.map(([k,title])=>btn('app:'+k,phoneArt(k)+title,'appicon')).join('')+'</div>'+btn('app:search',ico('Search',14)+'Search','spot')+'<div class="iosdock">'+phoneUtility.map(([k,title,img])=>btn(k==='guide'?'guide':'app:'+k,'<img src="'+nativeIcons[img]+'" alt="" draggable="false">','iosUtil',title)).join('')+'</div></div>'
}
function projectSheet(k){
 const label=phoneApps.find(a=>a[0]===k)[1]
 const data=newApps[k]
 return '<article class="projectSheet">'+phoneArt(k)+'<h1>'+label+'</h1><h4>App by Saubaan Hasan</h4>'+(data.desc?'<p>'+data.desc+'</p>':'')+'<a class="action" href="mailto:'+email+'?subject='+encodeURIComponent('About '+label)+'">'+ico('Mail')+' Ask me about '+label+'</a>'+btn('app:home','All apps','textlink')+'</article>'
}
function spotlight(){
 return '<div class="spotlight"><input id="spotInput" type="search" autocomplete="off" placeholder="Search apps" aria-label="Search apps">'+[...phoneApps,...phoneUtility].map(([k,label,icon])=>btn(k==='guide'?'guide':'app:'+k,(phoneApps.some(a=>a[0]===k)?phoneArt(k):'<img width="48" height="48" src="'+nativeIcons[icon]+'" alt="">')+label+ico('ChevronRight',15),'spotrow')).join('')+'</div>'
}
$('phone').style.setProperty('--ios','url('+iosURL+')')
function renderMobile(){
 $('phone').classList.toggle('unlocked',mobile==='home')
 $('mobile').scrollTop=0
 let id=mobile,tn=['games','yello','wallet'],idx=tn.indexOf(id),hw=collections.hardware.includes(id)
 let body=''
 if(id==='home')body=launcher()
 else{
 let prev=hw?'hardware':id==='hardware'?'about':id==='remote'?'cluo':'home'
 body='<div class="titlebar">'+btn('app:'+prev,ico('ChevronLeft',22)+(prev==='home'?'Home':names[prev]))+(idx>=0?'<span>0'+(idx+1)+' / 03</span>'+btn('app:'+tn[(idx+1)%3],'Next '+ico('ChevronRight',18)):'')+'</div>'
 if(newApps[id])body+=projectSheet(id)
 else if(id==='search')body+=spotlight()
 else if(id==='hardware')body+='<article><h1>Hardware</h1>'+collections.hardware.map(k=>btn('app:'+k,ico(projects[k][1])+names[k]+ico('ChevronRight'),'row')).join('')+'</article>'
 else if(id==='remote'){
 let top=front(),current=top?.dataset.win
 body+='<article><h4>Cluo · Simulation</h4><h1>Remote desktop</h1><div class="remote" id="remotePreview"></div><div class="rowset">'+['apps','hardware'].map(k=>btn('remoteFolder:'+k,ico('Folder',19)+names[k],'row')).join('')+'</div>'+btn('view:mac',ico('Monitor',18)+' Show on monitor','action')+'<p class="fine">This demo controls the portfolio desktop. Open a folder here and see it on the monitor.</p></article>'
 }else body+='<div class="read">'+story(id,true)+'</div>'
 }
 $('mobile').innerHTML=body
 if(id==='remote')preview()
 if(id==='search'){
 let input=$('spotInput');input.focus({preventScroll:true})
 input.oninput=()=>all('.spotrow').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(input.value.toLowerCase()))
 }
}
function preview(){
 let panel=$('remotePreview');if(!panel)return
 let mirror=document.createElement('div');mirror.className='mirror';let w=Math.max(1100,$('mac').clientWidth),h=Math.max(630,Math.round(w*.55));mirror.style.width=w+'px';mirror.style.height=h+'px';mirror.style.transform='scale('+(320/w)+')'
 for(let el of [$('files'),$('wins'),$('dock')]){let clone=el.cloneNode(true);clone.removeAttribute('id');clone.className='clone'+el.id;all('[id]',clone).forEach(n=>n.removeAttribute('id'));mirror.append(clone)}
 all('.win',mirror).forEach(el=>{if(!el.dataset.moved||innerWidth<740){el.style.top='65px';el.style.left=(w-790)/2+'px';el.style.width='790px';el.style.height='380px'}})
 mirror.inert=true;panel.replaceChildren(mirror);panel.style.height=(320*h/w)+'px';panel.onclick=()=>go('mac')
}
renderMobile()
const dockItems=[['finder','Folder','Finder'],['resume','FileText','Preview'],['about','BookOpen','Notes'],['contact','Mail','Mail'],['guide','Settings2','Settings']]
$('files').innerHTML=['apps','hardware','resume'].map(k=>btn(k==='resume'?'open:resume':'folder:'+k,(k==='resume'?'<img alt="" src="'+resumeURL+'">':'<img class="folderMac" alt="" src="'+nativeIcons.folder+'">')+(k==='resume'?'Résumé.pdf':names[k]),'desktopIcon')).join('')
$('dock').innerHTML=dockItems.map(([k,i,name])=>btn(k==='guide'?'guide':'open:'+k,'<img draggable="false" alt="" src="'+nativeIcons[k]+'">','dockicon '+k,name)).join('')
function front(){return all('.win:not(.min)',$('wins')).sort((a,b)=>+b.style.zIndex- +a.style.zIndex)[0]}
function focusWin(o){
 all('.win',$('wins')).forEach(el=>el.classList.toggle('active',el===o))
 if(o){o.style.zIndex=++z;o.classList.remove('min')}
 for(let [k] of dockItems){let el=qs('.'+k,$('dock'));if(el)el.classList.toggle('running',!!$('win-'+k))}
 updateDock()
}
function updateDock(){
 all('.temp',$('dock')).forEach(e=>e.remove())
 all('.win.min',$('wins')).forEach(o=>{let k=o.dataset.win;if(projects[k])$('dock').insertAdjacentHTML('beforeend',btn('open:'+k,ico(projects[k][1],24),'dockicon temp',names[k]))})
}
function open(k){
 if(view==='mac'&&k!=='finder'&&(k==='resume'||innerWidth<960))go('focus')
 let o=$('win-'+k)
 if(o){focusWin(o);clampWin(o);return o}
 o=document.createElement('section');o.dataset.win=k;o.id='win-'+k;o.className='win '+(k==='resume'?'pdfWin':k==='finder'?'finderWin':'docWin')
 let count=all('.win',$('wins')).length
 o.innerHTML='<header class="handle"><div class="lights">'+[['close','Close','X'],['min','Minimize','Minus'],['max','Zoom','Maximize2']].map(([t,l,i])=>btn(t,ico(i,9),'light',l)).join('')+'</div><b>'+names[k]+'</b></header><div class="inside">'+(k==='finder'?'':story(k))+'</div>'
 $('wins').append(o);if(k==='finder')finder()
 o.style.left=Math.max(0,($('mac').clientWidth-o.offsetWidth)/2+(count%4)*17-18)+'px'
 o.style.top=Math.max(38,($('mac').clientHeight-o.offsetHeight)/2-46+count%4*6)+'px'
 clampWin(o);focusWin(o)
 o.onpointerdown=()=>focusWin(o)
 let bar=qs('.handle',o)
 bar.ondblclick=e=>{if(!e.target.closest('button,input'))o.classList.toggle('max')}
 bar.onpointerdown=e=>{if(e.target.closest('button,input')||o.classList.contains('max'))return;bar.setPointerCapture(e.pointerId);let r=$('mac').getBoundingClientRect();let sx=$('mac').offsetWidth/r.width,sy=$('mac').offsetHeight/r.height;drag=[o,e.clientX*sx-o.offsetLeft,e.clientY*sy-o.offsetTop,sx,sy]}
 bar.onpointermove=e=>{if(!drag||drag[0]!==o)return;o.dataset.moved=1;o.style.left=e.clientX*drag[3]-drag[1]+'px';o.style.top=e.clientY*drag[4]-drag[2]+'px';clampWin(o)}
 bar.onlostpointercapture=()=>drag=null
 return o
}
function clampWin(o){if(!o||o.classList.contains('max'))return;let m=$('mac');o.style.left=Math.max(0,Math.min(m.clientWidth-o.offsetWidth,o.offsetLeft))+'px';o.style.top=Math.max(30,Math.min(m.clientHeight-o.offsetHeight-4,o.offsetTop))+'px'}
window.addEventListener('resize',()=>{all('.win',$('wins')).forEach(clampWin);if(mobile==='remote')preview()})
function folder(k,push=true){
 if(push&&k!==dir){historyDirs.push(dir);future=[]}dir=k;filter='';open('finder');finder()
}
function finder(){
 let o=$('win-finder');if(!o)return
 let head=qs('.handle',o)
 qs('b',head)?.remove();qs('.tools',head)?.remove()
 head.insertAdjacentHTML('beforeend','<div class="tools">'+btn('side',ico('PanelLeft',17),'','Toggle sidebar')+btn('back',ico('ChevronLeft',18),'','Go back')+btn('forward',ico('ChevronRight',18),'','Go forward')+'<b>'+names[dir]+'</b>'+btn('list',ico(list?'LayoutGrid':'List',18),'','Change layout')+btn('search',ico('Search',17),'','Search projects')+'</div>')
 let side='<aside><small>Favorites</small>'+[['apps','Smartphone'],['hardware','Cpu'],['about','UserRound'],['resume','FileText'],['contact','Mail']].map(([k,i])=>btn((collections[k]?'folder:':'open:')+k,ico(i,17)+names[k],k===dir?'chosen':'')).join('')+'</aside>'
 qs('.inside',o).innerHTML=(sidebar?side:'')+'<div class="listing"><input type="search" id="query" placeholder="Search all projects" aria-label="Search all projects" hidden><div id="items"></div></div>'
 $('query').oninput=e=>{filter=e.target.value.toLowerCase();items()}
 items()
}
function items(){
 let keys=filter?Object.keys(projects).filter(k=>projects[k].join(' ').toLowerCase().includes(filter)):collections[dir]
 $('items').className=list?'list':''
 $('items').innerHTML=keys.map(k=>btn('open:'+k,iconArt(projects[k][1],projects[k][2])+names[k],'entry')).join('')||'<p>No matching projects</p>'
}
function dismiss(o=front(),min=false){
 if(!o)return;if(min)o.classList.add('min');else o.remove()
 focusWin(front())
}
function closeMenu(){$('popover').hidden=true}
function menu(k,b){
 let entries={apple:[['About this Mac','spec'],['About Saubaan','open:about'],['View desk','view:desk']],Finder:[['Mobile work','folder:apps'],['Hardware','folder:hardware'],['Search','search']],File:[['Open résumé','open:resume'],['Contact','open:contact'],['Close window','close']],View:[['Toggle sidebar','side'],['Change layout','list'],['View desk','view:desk']],Go:[['Phone','view:phone'],['Mobile work','folder:apps'],['Hardware','folder:hardware']],Window:[['Minimize','min'],['Zoom','max'],...all('.win',$('wins')).map(o=>[names[o.dataset.win],'open:'+o.dataset.win])],Help:[['Controls','guide'],['Contact','open:contact']]}
 let p=$('popover');p.innerHTML=entries[k].map(([t,a])=>btn(a,t)).join('');p.style.left=Math.min(b.offsetLeft,$('mac').clientWidth-190)+'px';p.hidden=false
}
function guide(spec=false){
 let g=$('guide');g.innerHTML=btn('bye',ico('X'),'bye','Close')+(spec?'<center>'+apple+'<h2>Mac mini</h2><p>Apple M4 · Odyssey OLED G9</p><p>MX Mechanical · MX Master 4<br>IKEA BEKANT</p><small>Interactive portfolio simulation</small></center>':'<h2>Studio controls</h2><p>Choose a device on the desk or use the camera buttons below. Press Esc to go back.</p><div class="choices">'+views.map(([k,i,t],n)=>btn('view:'+k,ico(i,20)+' '+t+' <kbd>'+(n+1)+'</kbd>')).join('')+'</div><p>Camera speed</p><div class="choices">'+[['Slow',1.55],['Normal',1],['Instant',0]].map(([t,v])=>btn('speed:'+v,t,(reduce?0:(window.speed||1))===v?'selected':'')).join('')+'</div><p>Open Cluo on the phone to try the shared desktop demo. Select Expand screen on the Mac to read at full size.</p>'+contact())
 if(!g.open)g.showModal()
}
$('guide').onclick=e=>{if(e.target===$('guide')&&(e.clientX<$('guide').getBoundingClientRect().left||e.clientX>$('guide').getBoundingClientRect().right||e.clientY<$('guide').getBoundingClientRect().top||e.clientY>$('guide').getBoundingClientRect().bottom))$('guide').close()}
$('help').onclick=()=>guide()
$('expand').onclick=()=>go(view==='mac'?'focus':'mac')
document.body.style.setProperty('--desk','url('+deskURL+')')
function fit(){document.body.style.setProperty('--fit',Math.min((innerWidth-28)/390,(innerHeight-110)/820))}
fit();window.addEventListener('resize',fit)

$('homeLine').onclick=()=>{mobile='home';renderMobile()}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#popover,#menu'))closeMenu()})
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b)return
 const [a,k]=b.dataset.do.split(':'),o=b.closest('.win')||front();closeMenu()
 if(a==='view'){$('guide').close();go(k)}
 if(a==='app'){
 let t=b.getBoundingClientRect(),r=$('phone').getBoundingClientRect()
 $('mobile').style.setProperty('--launchX',100*(t.left+t.width/2-r.left)/r.width+'%')
 $('mobile').style.setProperty('--launchY',100*(t.top+t.height/2-r.top)/r.height+'%')
 mobile=k;renderMobile()
 }
 if(a==='show'){open(k);go('mac')}
 if(a==='open')open(k)
 if(a==='folder')folder(k)
 if(a==='remote'){if(view==='mac'||view==='focus')go('phone');folder('apps');mobile='remote';renderMobile()}
 if(a==='remoteFolder'){folder(k);preview()}
 if(a==='min'||a==='close')dismiss(o,a==='min')
 if(a==='max'&&o){if(view==='mac')go('focus');else {o.classList.toggle('max');clampWin(o)}}
 if(a==='side'){sidebar=!sidebar;open('finder');finder()}
 if(a==='list'){list=!list;open('finder');items()}
 if(a==='back'&&historyDirs.length){future.push(dir);folder(historyDirs.pop(),false)}
 if(a==='forward'&&future.length){historyDirs.push(dir);folder(future.pop(),false)}
 if(a==='search'){open('finder');if(view==='mac'&&innerWidth<850)go('focus');$('query').hidden=false;$('query').focus()}
 if(a==='menu')menu(k,b)
 if(a==='spec'||a==='guide')guide(a==='spec')
 if(a==='speed'){reduce=k==='0';window.speed=+k;guide()}
 if(a==='bye')$('guide').close()
 if(a==='zoom'){let im=qs('.paper img',b.parentNode.parentNode);im.style.width=Math.min(260,Math.max(100,(parseFloat(im.style.width)||100)+(k==='+'?30:-30)))+'%'}
 if(a==='copy'){if(navigator.clipboard)navigator.clipboard.writeText(email).then(()=>toast('Email copied')).catch(()=>toast(email));else toast(email)}
})
window.addEventListener('keydown',e=>{
 if(e.target.matches('input')&&e.key==='Escape'){if(e.target.id==='spotInput'){mobile='home';renderMobile()}else{filter='';finder()}return}
 if(e.target.matches('input')||e.altKey||e.metaKey||e.ctrlKey||$('guide').open)return
 if(['1','2','3'].includes(e.key))go(views[+e.key-1][0])
 if(e.key==='?')guide()
 if(e.key==='Escape'){
 if(!$('popover').hidden)closeMenu()
 else if(view==='phone'&&mobile!=='home'){mobile='home';renderMobile()}
 else if(view==='focus')go(flat?'desk':'mac');else if(view==='mac'&&front()&&front().dataset.win!=='finder')dismiss()
 else go('desk')
 }
})
$('phone').addEventListener('click',e=>{if(view==='desk'){e.stopPropagation();e.preventDefault();go('phone')}},true)
try{change=studio(go,tip,ready)}catch(err){console.error(err);flat=true;document.body.classList.add('flat')}
if(flat)$('scene').onclick=e=>{if(view==='desk')go(e.clientX<innerWidth*.34&&e.clientY>innerHeight*.45?'phone':'mac')}
open('finder')
$('phone').addEventListener('touchstart',e=>{let t=e.touches[0];$('phone').touchStart=[t.clientX,t.clientY]},{passive:true})
$('phone').addEventListener('touchend',e=>{let t=e.changedTouches[0],r=$('phone').getBoundingClientRect(),[x,y]=$('phone').touchStart||[-1,-1]
 if(y>r.bottom-44&&y-t.clientY>35){mobile='home';renderMobile()}
 else if(mobile==='home'&&t.clientY-y>75&&Math.abs(x-t.clientX)<60){mobile='search';renderMobile()}
},{passive:true})
go('desk')
