import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id)
const pi=Math.PI,vec=(...v)=>new T.Vector3(...v)
export function studio(onSelect,tip,ready){
const scene=new T.Scene(), cam=new T.PerspectiveCamera(37,1,8,6700),canvas=$('scene')
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
scene.background=new T.Color(0x090a0e)
let dirty=true
const group=(parent,x=0,y=0,z=0,action='')=>{let g=new T.Group;parent.add(g);g.position.set(x,y,z);g.userData.device=action;return g}
const std=(color,metalness=.08,roughness=.52)=>new T.MeshStandardMaterial({color,metalness,roughness})
const basic=color=>new T.MeshBasicMaterial({color})
const mesh=(p,geo,mat,x=0,y=0,z=0)=>{let o=new T.Mesh(geo,mat);p.add(o);o.position.set(x,y,z);return o}
const box=(p,x,y,z,w,h,d,r,m)=>mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
function slab(p,x,y,z,w,h,d,r,m,b=.45){
let a=w/2-b,k=d/2-b;r-=b
let sh=new T.Shape();sh.moveTo(-a+r,-k);sh.lineTo(a-r,-k);sh.absarc(a-r,-k+r,r,-pi/2,0);sh.lineTo(a,k-r);sh.absarc(a-r,k-r,r,0,pi/2);sh.lineTo(-a+r,k);sh.absarc(-a+r,k-r,r,pi/2,pi);sh.lineTo(-a,-k+r);sh.absarc(-a+r,-k+r,r,pi,pi*1.5)
let geo=new T.ExtrudeGeometry(sh,{depth:h-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:9}).rotateX(-pi/2)
return mesh(p,geo,m,x,y-h/2+b,z)
}
const cyl=(p,x,y,z,r,h,m,n=48)=>mesh(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z)
function bitmap(w,h,fn){
let c=document.createElement('canvas');c.width=w;c.height=h;let ctx=c.getContext('2d');fn(ctx,w,h)
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex
}
function plane(p,x,y,z,w,d,tex,opacity=1){
let s=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({transparent:true,opacity,map:tex,depthWrite:false}),x,y,z);s.rotation.x=-pi/2;return s
}
function label(p,x,y,z,w,d,str,color='#d5d9dd',size=80){
return plane(p,x,y,z,w,d,bitmap(256,128,c=>{c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='600 '+size+'px Arial';c.fillText(str,128,66)}))
}
function ao(p,x,z,w,d,r,blur,opacity,y=.23){
let m=blur*3,k=Math.min(3,1100/(w+2*m));let tex=bitmap((w+m*2)*k,(d+m*2)*k,c=>{c.scale(k,k);c.fillStyle='#000';c.filter='blur('+(blur*k*.63)+'px)';c.beginPath();c.roundRect(m,m,w,d,r);c.fill()})
return plane(p,x,y,z,w+m*2,d+m*2,tex,opacity)
}
const metal=std(0xbfc2c6,.22,.41),edge=std(0x85888d,.45,.3),black=std(0x090a0d),dark=std(0x25262a),shadow=basic(0x030305),glass=std(0x111216,.2,.16)
scene.add(new T.HemisphereLight(0xe4ebfa,0x696667,.52))
function light(x,y,z,c,power){let l=new T.DirectionalLight(c,power);l.position.set(x,y,z);scene.add(l)}
light(-620,530,-150,0xe0eaff,.84);light(200,180,640,0xfff7f2,.52);light(320,150,-360,0xc4d4ef,.25)
let rim=new T.PointLight(0xe7eeff,62500,860,2);rim.position.set(492,240,-325);scene.add(rim)
let spot=new T.PointLight(0xf0f4ff,255000,1800,2);spot.position.set(-520,238,35);scene.add(spot)
let seed=24
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
let ash=bitmap(3072,1536,(c,w,h)=>{
 c.fillStyle='#1b1b1d';c.fillRect(0,0,w,h)
 for(let i=0;i<17000;i++){
 let z=rnd()*h,x=rnd()*w-320,dx=30+rnd()**3*940;c.strokeStyle=rnd()>.6?'rgba(198,195,192,'+(rnd()*.085)+')':'rgba(0,0,0,'+(rnd()*.36)+')'
 c.lineWidth=rnd()**3*2+.35;c.beginPath()
 for(let u=x;u<=x+dx;u+=14)c.lineTo(u,z+Math.sin(u/162+z/28)*2+Math.sin(u/64+z/48)*.58+rnd()*.65)
 c.stroke()}
 let im=c.getImageData(0,0,w,h);for(let i=0;i<im.data.length;i+=4){let v=(rnd()-.5)*12;for(let j=0;j<3;j++)im.data[i+j]+=v}c.putImageData(im,0,0)
})
const wood=new T.MeshStandardMaterial({map:ash,bumpMap:ash,bumpScale:.79,roughness:.6,color:0xdddddd})
slab(scene,0,-9.6,0,1600,19,800,25,dark,1)
let surface=mesh(scene,new T.PlaneGeometry(1600,800),wood);surface.rotation.x=-pi/2
// M4 enclosure, vertical USB-C sockets, status LED, headphone jack and recessed fan base
let mini=group(scene,330,0,-147,'mac')
ao(mini,8,8,129,125,17,19,.84);ao(mini,1,1,123,123,18,5,.92)
cyl(mini,0,3.4,0,55,6.8,black,96);const satin=std(0xd4d4d4,.16,.36);slab(mini,0,28,0,127,44,127,17,satin,1.25)
let apple=bitmap(180,210,c=>{c.fillStyle='#121214';c.fill(new Path2D('M144 106C144 88 154 77 164 70C153 54 136 48 122 48C108 48 96 57 88 57C79 57 69 49 55 49C37 49 12 66 12 102C12 143 41 192 60 192C71 192 78 184 93 184C108 184 113 192 126 192C145 192 161 162 169 141C153 134 144 121 144 106ZM90 45C111 46 129 25 128 4C107 6 89 25 90 45Z'))})
plane(mini,0,50.32,0,34,39,apple)
for(let x of [-41,-24]){
 let port=slab(mini,x,27.5,63.53,3.65,.38,9.6,1.8,shadow,.11);port.rotation.x=pi/2
 box(mini,x,27.5,63.78,.6,6.6,.28,.1,edge)
}
for(let [x,r,m] of [[25,.78,basic(0xffffff)],[41,2.65,dark],[41,1.98,shadow]])cyl(mini,x,27.5,63.55+(r===1.98?.2:0),r,.32,m).rotation.x=pi/2
// actual cylindrical panel, curved along the horizontal axis
let backWall=bitmap(1100,510,(ctx,w,h)=>{
 let g=ctx.createRadialGradient(548,351,35,540,356,290);g.addColorStop(0,'#3c4755');g.addColorStop(.64,'#1e222b');g.addColorStop(1,'#090a0e');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 for(let i=0;i<1600;i++){ctx.fillStyle='rgba(0,0,0,'+rnd()*.05+')';ctx.fillRect(rnd()*w,0,1,h)}
})
mesh(scene,new T.PlaneGeometry(4000,2700),new T.MeshBasicMaterial({map:backWall}),0,790,-423)
let screen=group(scene,0,0,-236,'mac')
ao(screen,8,7,357,222,12,20,.7);ao(screen,0,0,350,213,9,5,.8)
slab(screen,0,4.5,0,350,9,213,9,metal,.8);box(screen,0,125,-55,78,250,40,6,edge)
let wall=new Image;wall.src=wallURL
let desktop=bitmap(3200,900,()=>{})
function paint(){
let c=desktop.image.getContext('2d')
c.drawImage(wall,0,-132,3200,1145)
c.fillStyle='#11141ccb';c.fillRect(0,0,3200,27)
c.fillStyle='#e4e4e7';c.font='bold 16px system-ui';c.fillText('●    Finder     File     Edit     View     Go     Window     Help',22,20)
c.fillText(new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}),3090,20)
c.fillStyle='#777d895e';c.beginPath();c.roundRect(1445,817,310,72,21);c.fill()
;['#67bfff','#819dcb','#f7cd60','#56acfa','#e0e1e4'].forEach((co,i)=>{c.fillStyle=co;c.beginPath();c.roundRect(1459+i*59,827,50,50,12);c.fill();c.fillStyle='#28303a';c.font='30px system-ui';c.fillText(['☺','▰','≡','✉','⚙'][i],1470+i*59,862)})
;['Mobile work','Hardware','Résumé.pdf'].forEach((n,i)=>{c.fillStyle=i<2?'#5cbfff':'#e6e5e6';c.fillRect(3072,69+115*i,62,50);c.fillStyle='white';c.textAlign='center';c.font='18px system-ui';c.fillText(n,3104,145+i*115)})
desktop.needsUpdate=true;dirty=true
}
wall.onload=paint;if(wall.complete&&wall.naturalWidth)paint()
const bend=(w,h,z,y,m)=>{let g=new T.PlaneGeometry(w,h,96,1),a=g.attributes.position;for(let i=0;i<a.count;i++){let v=a.getX(i)/1800;a.setXYZ(i,1800*Math.sin(v),a.getY(i),1800*(1-Math.cos(v)))}g.computeVertexNormals();return mesh(screen,g,m,0,y,z)}
bend(1211,359,-2,262,edge);bend(1209,357,-1,262,black);bend(1196.7,339.2,0,265,new T.MeshBasicMaterial({map:desktop,color:0xbfc5d4}))
ao(screen,0,36,400,265,26,58,.43);let sam=label(screen,0,90,1,67,8,'SAMSUNG','#aaa',47);sam.rotation.x=0
// phone glass, bezel, brushed frame, side buttons
let phone=group(scene,-304,0,154,'phone');phone.rotation.y=.19
ao(phone,3,3,77,157,13,7,.94);ao(phone,0,0,76,156,12,2,.9)
slab(phone,0,5.2,0,77,9,157,13,edge,1.45);slab(phone,0,9.6,0,76.4,1.55,156.4,12.7,glass,.66)
slab(phone,0,10.39,0,74,.2,154,11.5,shadow,.06)
for(let [x,z,l] of [[38.55,-15,19],[-38.55,-21,13],[-38.55,-4,13],[-38.55,-41,7]])box(phone,x,5,z,1.1,3.1,l,.5,edge)
box(phone,0,5,78.53,10,3,.45,.2,black)
for(let s of [-1,1])for(let j=0;j<6;j++)cyl(phone,s*(11+j*2.25),5,78.52,.67,.36,black,12).rotation.x=pi/2
// MX Mechanical US full size. Batch all keycaps, then use one transparent legend atlas.
const keys=group(scene,0,0,130,'mac')
ao(keys,8,8,445,145,11,19,.92);ao(keys,2,3,436,133,9,4,.96)
slab(keys,0,7,0,433.85,13,131.55,7,dark,1.3)
slab(keys,0,13,3.8,433.7,2,123.6,5,std(0x505055),.6)
label(keys,0,13.62,-61,17,8,'logi','#bfbfbe',85)
let batch=[[],[]]
let legends=bitmap(2604,792,(c,w,h)=>{
 c.scale(6,6);c.translate(217,66)
 let rows=[
 'esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ♫ ◀',
 '~ 1 2 3 4 5 6 7 8 9 0 - = back:2',
 'tab:1.5 Q W E R T Y U I O P [ ] ∖:1.5',
 'caps:1.75 A S D F G H J K L ; ’ enter:2.25',
 'shift:2.25 Z X C V B N M , . / shift:2.75',
 'ctrl:1.25 ⊞:1.25 ⌘:1.25 _:6.25 ⌘:1.25 fn:1.25 alt:1.25 ctrl:1.25']
 function row(n,left,str){
 for(let item of str.split(' ')){
 let [txt,u,t]=item.split(':'),width=(+u||1)*19.05,depth=(+t||1)*19.05
 let x=left+width/2,z=-53.45+n*19.05+depth/2;left+=width
 if(txt==='*skip')continue
 let tone=txt.length>1||n===5||txt==='◀'||txt==='♫'||(n===0&&x>10)
 let g=new RoundedBoxGeometry(width-1.36,11.9,depth-1.48,1,1.95)
 let a=g.attributes.position;for(let i=0;i<a.count;i++){let f=(a.getY(i)+6)/12;a.setX(i,a.getX(i)*(1-f*1.4/width));a.setZ(i,a.getZ(i)*(1-f*1.4/depth))}
 g.translate(x,20.15,z);batch[+tone].push(g)
 c.textAlign='center';c.fillStyle='#e0e2e6';c.font=(txt.length>1?'3.4':'4.25')+'px Arial';c.fillText(txt==='_'?'—':txt,x,z-.25)
 }}
 rows.forEach((r,i)=>row(i,-214,r))
 ;['1▱ 2▱ 3▱','ins home pgup','del end pgdn','*skip','*skip ▲','◀ ▼ ▶'].forEach((r,i)=>row(i,77,r))
 ;['▣ ◉ ▤ ⌂','clear ÷ × −','7 8 9 +:1:2','4 5 6','1 2 3 enter:1:2','0:2 .'].forEach((r,i)=>row(i,137,r))
})
batch.forEach((a,i)=>{mesh(keys,mergeGeometries(a),std(i?0x242428:0x3b3c40,.06,.44));a.forEach(g=>g.dispose())})
plane(keys,0,26.18,0,434,132,legends,.9)
// MX Master 4. Cross sections are in mm, with a separate sculpted thumb ledge.
const mouse=group(scene,300,0,136,'mac');mouse.rotation.y=.105
ao(mouse,8,8,74,114,36,10,.91);ao(mouse,9,2,58,109,29,4,.91)
const rows=[[-64,-14,-8,12],[-61,-19,1,18],[-55,-20,23,22],[-49,-20,34,25],[-42,-20,39,28],[-27,-20,41,34],[-15,-20,41.5,40],[0,-18,42,46],[14,-17,44,50.4],[27,-17,44,50.8],[38,-15,41,48],[49,-10,36,41],[57,-4,29,32],[62,3,21,21],[64.15,9,14,12]]
function section(z){
 let n=rows.findIndex(v=>v[0]>=z);if(n<=0)return rows[n===0?0:rows.length-1]
 let a=rows[n-1],b=rows[n];return a.map((v,i)=>T.MathUtils.lerp(v,b[i],(z-a[0])/(b[0]-a[0])))
}
function top(x,z){
 let [,a,b,h]=section(z),t=Math.max(-1,Math.min(1,(x-a)/(b-a)*2-1))
 return 6+(h-6)*Math.pow(Math.max(0,1-Math.abs(t)**(z<-16?5:3)),.27)*(1-.19*Math.max(0,t))
}
function skin(n,m,f,mat){
 let vs=[],idx=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 let v=f(i/n,j/m);vs.push(...v)
 if(i<n&&j<m){let k=i+(n+1)*j;idx.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}
 }
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx);g.computeVertexNormals();mat.side=T.DoubleSide;mesh(mouse,g,mat)
}
skin(60,96,(u,v)=>{let z=-64+128.15*v,[,a,b]=section(z),x=a+(b-a)*(.5-.5*Math.cos(u*pi));return [x,top(x,z),z]},std(0x38393c,.04,.52))
skin(60,18,(u,v)=>{let z=-64+128.15*u,[,a,b]=section(z);return [a+(b-a)*v,1+5*Math.abs(2*v-1)**2,z]},std(0x1a1b1c))
skin(50,22,(u,v)=>{let z=-16+70*v,l=-20-24.35*Math.sin(pi*v)**.7,r=10,x=l+(r-l)*u;return [x,3+Math.sin(pi*u)*7+18*u*u,z]},std(0x26272c))
skin(35,30,(u,v)=>{let z=-10+52*v,l=-21-18*Math.sin(pi*v)**.7,r=-13,x=l+(r-l)*u;return [x,5+Math.sin(pi*u)*7+17*u*u+.24*Math.sin(55*(u+v)),z]},std(0x17181d))
function seam(x1,z1,x2,z2,r=.47){
let a=[];for(let j=0;j<=30;j++){let t=j/30,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t;a.push(vec(x,top(x,z)+.18,z))}
mesh(mouse,new T.TubeGeometry(new T.CatmullRomCurve3(a),32,r,6,false),black)
}
seam(-19,-13,41,-21);seam(10,-57,10,-17)
// underside and side button plates
for(let j=0;j<2;j++)box(mouse,-17,19,-4+j*12,3.2,4.8,10,1.5,dark)
function wheel(x,y,z,r,w,side){
 let grip=group(mouse,x,y,z);grip.rotation.x=side?pi/2:-.36
 let a=side?0:pi/2
 cyl(grip,0,0,0,r,w,metal,36).rotation.z=a
 for(let i=0;i<28;i++){let ang=i*pi/14,dx=r*Math.cos(ang),dz=r*Math.sin(ang);cyl(grip,side?dx:0,side?0:dx,dz,.23,w+.15,edge,5).rotation.z=a}
}
box(mouse,10,top(10,-35),-35,10,2.6,21,1,black).rotation.x=-.35
wheel(10,top(10,-35)-2,-35,8,6.9,false);wheel(-18,30,0,4,19,true)
box(mouse,10,top(10,-10),-10,6,2.2,8,1,dark).rotation.x=-.35
cyl(mouse,10,top(10,-2)+.5,-2,.95,.65,basic(0x74bd8e))
label(mouse,-8,top(-8,-24)+1,-24,16,7,'logi','#d4d4d4',86).rotation.x=-pi/2-.35
// camera poses use a shared pivot, orbit elevation, roll, and subject distance.
let current,flight,view='desk',readyView=true,w,h,rect
const mobile=()=>innerWidth<670
function pose(v){
 let small=mobile(),ar=w/h
 if(v==='phone'){
 let shift= Math.min(17,6060/Math.max(240,h-100))
 return [-304+Math.sin(.19)*shift,10,154+Math.cos(.19)*shift,pi/2,-.19,Math.max(162/(.669*Math.max(.54,1-107/h)),85/(ar*.669))]
 }
 if(v==='focus')return [0,265,-236,.004,0,Math.min(471,1070/(ar*.669))]
 if(v==='mac')return [0,small?88:160,-236,small?.345:.222,0,Math.max(949,1285/(ar*.669)+112)]
 return [0,108,-1,1.035,0,Math.max(1380,1285/(ar*.669)+225)]
}
function project(obj,x,y,z){
 let v=vec(x,y,z).applyMatrix4(obj.matrixWorld).project(cam);return [(v.x+1)*w*.5,(1-v.y)*h*.5,v.z]
}
function projectPhone(){
 let el=$('phone'),a=project(phone,-36.2,10.65,-76.1),b=project(phone,36.2,10.65,-76.1),c=project(phone,36.2,10.65,76.1),d=project(phone,-36.2,10.65,76.1)
 let dx=b[0]-c[0],dy=b[1]-c[1],ex=d[0]-c[0],ey=d[1]-c[1],vx=a[0]-b[0]+c[0]-d[0],vy=a[1]-b[1]+c[1]-d[1],det=dx*ey-dy*ex
 let u=(vx*ey-vy*ex)/det,v=(dx*vy-dy*vx)/det
 let m=[(b[0]*(1+u)-a[0])/390,(b[1]*(1+u)-a[1])/390,0,u/390,(d[0]*(1+v)-a[0])/820,(d[1]*(1+v)-a[1])/820,0,v/820,0,0,1,0,a[0],a[1],0,1]
 el.style.transform=(!flight&&view==='phone')?'matrix('+[m[0],m[1],m[4],m[5],a[0],a[1]].join(',')+')':'matrix3d('+m.join(',')+')'
 el.style.visibility=a[2]>1||a[2]<-1||(!flight&&view==='focus')?'hidden':'visible'
}
function projectMac(){
 let el=$('mac')
 if(view!=='mac'||flight)return
 const r=1800,arc=598.35/r,ox=r*Math.sin(arc),oz=r*(1-Math.cos(arc))
 let l=project(screen,-ox,434.6,oz),b=project(screen,-ox,95.4,oz)
 let tc=project(screen,0,434.6,0),bc=project(screen,0,95.4,0)
 let width=w-2*l[0],height=b[1]-l[1],factor=width/(w-2*b[0])-1
 let topDrop=100*(tc[1]-l[1])/height,botRise=100*(b[1]-bc[1])/height
 let points=[]
 for(let i=0;i<=48;i++){let f=i/48;points.push((100*f)+'% '+(topDrop*4*f*(1-f))+'%')}
 for(let i=48;i>=0;i--){let f=i/48;points.push((100*f)+'% '+(100-botRise*4*f*(1-f))+'%')}
 let W=1480,H=432
 el.style.setProperty('--macTx','matrix3d('+[width/W,0,0,0,((b[0]*(1+factor))-l[0])/H,(b[1]*(1+factor)-l[1])/H,0,factor/H,0,0,1,0,l[0],l[1],0,1].join(',')+')')
 el.style.setProperty('--macClip','polygon('+points.join(',')+')')
 el.style.setProperty('--mt',(H*topDrop/100+1)+'px')
 el.style.setProperty('--mb',(H*botRise/100+4)+'px')
}
function draw(){
 let [x,y,z,e,r,dist]=current
 cam.position.set(x,y+dist*Math.sin(e),z+dist*Math.cos(e))
 cam.up.set(Math.sin(r),Math.cos(e),-Math.sin(e)*Math.cos(r))
 cam.lookAt(x,y,z);cam.updateMatrixWorld()
 renderer.render(scene,cam);projectPhone();projectMac();dirty=false
}
function resize(){
 w=innerWidth;h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(2,Math.max(1.25,devicePixelRatio),2600/w));renderer.setSize(w,h);current=pose(view);flight=null;draw();ready(view)
}
function go(v,instant=false){
 if(view===v&&!flight){ready(v);return}
 view=v;flight={from:current,to:pose(v),start:performance.now(),duration:instant?0:Math.round(880*(window.speed||1))};dirty=true
}
function frame(now){
 if(flight){
 let {from,to,start,duration}=flight,t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1
 let f=t*t*t*(10+t*(-15+6*t))
 current=from.map((n,i)=>i===5?Math.exp(T.MathUtils.lerp(Math.log(n),Math.log(to[i]),f))*(1+((Math.abs(from[3]-to[3])>1.25)?.98:.19)*Math.sin(f*pi)):T.MathUtils.lerp(n,to[i],f))
 if(t===1){flight=null;ready(view)}dirty=true
 }
 if(dirty)draw()
 requestAnimationFrame(frame)
}
const ray=new T.Raycaster()
function pick(e){
 if(flight||(view!=='desk'&&view!=='mac'))return ''
 ray.setFromCamera(new T.Vector2(e.clientX/w*2-1,1-e.clientY/h*2),cam)
 let obj=ray.intersectObjects([mini,phone,keys,mouse,screen],true)[0]?.object
 while(obj&&!obj.userData.device)obj=obj.parent
 return obj?.userData.device
}
canvas.onpointermove=e=>{if(e.pointerType==='touch')return;let s=pick(e);canvas.style.cursor=s?'pointer':'default';tip(s,e)}
canvas.onpointerleave=()=>tip()
canvas.onclick=e=>{let s=pick(e);if(s)onSelect(s);else if((view==='phone'||view==='mac')&&!flight)onSelect('desk')}
window.addEventListener('resize',resize);resize();requestAnimationFrame(frame)
return go
}
