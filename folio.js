const courses=[
 ['VNR202','Lịch sử Đảng|Cộng sản Việt Nam','Ôn các mốc lịch sử theo chương. Luyện đề và xây đảo kiến thức qua từng câu trả lời đúng.','vnr202-ontap-fpt','#a45135','Lịch sử'],
 ['HCM202','Tư tưởng|Hồ Chí Minh','Hệ thống lại các luận điểm chính và luyện trắc nghiệm với 18 đề trong khu vườn pixel.','hcm202-ontap-psi','#466451','Tư tưởng'],
 ['MLN122','Kinh tế chính trị|Mác – Lênin','Ôn từng chương, luyện trắc nghiệm và xem lại những câu đã làm sai.','mln122-on','#9b692b','Kinh tế'],
 ['IMP302','Xử lý ảnh','Ôn các kỹ thuật xử lý ảnh qua từng bài học ngắn và kiểm tra đáp án ngay sau mỗi câu.','imp302-fpt-ontap','#426481','Hình ảnh'],
 ['REL301m','Học tăng cường','Xem bài giảng có phụ đề tiếng Việt rồi luyện trắc nghiệm theo chương.','rel301m-fpt-on-tap','#40685f','Học máy'],
 ['AID301c','Luyện đề FE','Ôn 235 câu hỏi, làm đề theo kỳ hoặc thi thử có giới hạn thời gian.','aid301c-ontap','#80516a','Thi thử']
]
const $=s=>document.querySelector(s),pad=i=>String(i).padStart(2,'0'),url=i=>'https://'+courses[i][3]+'.vercel.app/'
const PI=Math.PI,sin=Math.sin,cos=Math.cos,clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
const canvas=$('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true}),ctx=gl?null:canvas.getContext('2d')
const W=800,H=1040,navy='#142d49',gold='#e6b476',paper='#faf0dc'
function artwork(type,i=0){
 const img=document.createElement('canvas');img.width=W;img.height=H
 const c=img.getContext('2d'),cover=type==='cover',left=type==='left',accent=cover?gold:courses[i][4],ink=cover?'#ffe0a8':'#1c2e42'
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,color,w=2){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function label(str,x,y,font,color=ink,align='center',max=700){c.font=font;c.textAlign=align;c.fillStyle=color;c.fillText(str,x,y,max)}
 function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
 function star(x,y,r){for(let n=0;n<4;n++){c.save();c.translate(x,y);c.rotate(n*PI/2);c.fillStyle=accent;c.beginPath();c.moveTo(0,0);c.lineTo(-r*.19,r*.18);c.lineTo(0,r);c.lineTo(r*.19,r*.18);c.fill();c.restore()}}
 function grad(x,w,colors){let g=c.createLinearGradient(x,0,x+w,0);colors.forEach((v,k)=>g.addColorStop(k/(colors.length-1),v));rect(x,0,w,H,g)}
 rect(0,0,W,H,cover?navy:paper)
 if(type==='edge'||type==='board'){
  rect(0,0,W,H,type==='board'?'#162d44':'#cebca0')
  for(let j=0;j<80;j++)rect(0,13*j,W,2,'#38271c30')
  return img
 }
 let seed=1234+i
 function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 for(let j=0;j<42000;j++)rect(rnd()*W,rnd()*H,1+rnd()*2,1,rnd()>.52?'#ffffff19':'#22150512')
 if(cover||left){
  const x=cover?427:385,y=cover?530:529,r=cover?230:250
  if(cover){
   grad(0,73,['#050e21','#365475','#10253d','#071525','#142d4900'])
   for(let h of [100,125,910,935])rect(1,h,49,7,gold)
   for(let d of [0,10]){c.strokeStyle=accent;c.lineWidth=d?1:3;c.strokeRect(92+d,41+d,667-2*d,958-2*d)}
   for(let a of [130,722])for(let b of [78,960])star(a,b,16)
   label('P H Á T    S T U D Y',x,152,'25px Mono, monospace',accent)
   label('Sổ ôn tập',x,287,'italic 121px Georgia,serif')
  }else{
   label('P H Á T    S T U D Y',x,104,'23px Mono,monospace',accent)
   line(85,139,682,139,'#92795180')
   label('Chương  '+pad(i+1),x,258,'italic 64px Georgia,serif',accent)
  }
  c.save();c.translate(x,y);c.strokeStyle=accent;c.lineWidth=2
  c.beginPath();c.arc(0,47,r,PI,2*PI);c.lineTo(r,183);c.lineTo(-r,183);c.closePath();c.stroke();c.clip()
  const sx=cover?0:sin(i*2)*69,sy=cover?6:cos(i*3)*22
  for(let k=0;k<47;k++){let a=PI+k*PI/46;line(sx+cos(a)*72,sy+sin(a)*72,sx+cos(a)*350,sy+sin(a)*350,accent,k%3?1:2)}
  circle(sx,sy,57,accent)
  for(let j=0;j<3;j++){
   const terrain=t=>39+40*j+sin(t*.015+i+j*3)*33+cos(.032*t+j+i)*14+sin(t*.072+i)*4
   c.beginPath();c.moveTo(-r,210)
   for(let t=-r;t<=r;t+=2)c.lineTo(t,terrain(t))
   c.lineTo(r,210);c.fillStyle=cover?navy:paper;c.fill()
   for(let k=0;k<14;k++){c.beginPath();for(let t=-r;t<=r;t+=2)c.lineTo(t,terrain(t)+k*7);c.lineWidth=k?1.4:3;c.stroke()}
  }
  c.restore()
  for(let s of [-1,1]){star(x+s*231,y-135,22);star(x+s*264,y-70,9);star(x+s*267,y+56,13)}
  if(cover){
   for(let s of [-1,1])for(let a=0;a<3;a++){c.beginPath();c.moveTo(x,836+a*12);c.quadraticCurveTo(x+s*29,802+a*12,x+s*82,810+a*12);c.stroke()}
   star(x,787,15);label('F P T    /    0 6   M Ô N',x,928,'22px Mono,monospace',accent)
  }else{
   label(courses[i][5],x,860,'italic 52px Georgia,serif',accent)
   label('✦',x,949,'31px Georgia',accent)
  }
 }else{
  const [code,title,desc]=courses[i]
  label('M Ô N   '+pad(i+1)+'    /    0 6',88,104,'24px Mono,monospace',accent,'left')
  line(88,139,717,139,'#92795180');star(688,93,18)
  label(code,86,300,'bold 100px Georgia,serif',accent,'left',640)
  title.split('|').forEach((v,k)=>label(v,88,399+k*68,'56px Georgia,serif',ink,'left',635))
  let row='',y=562;c.font='32px Arial'
  for(const word of desc.split(' ')){
   if(c.measureText(row+word).width>608){label(row,90,y,c.font,'#49525a','left');row='';y+=48}
   row+=word+' '
  }
  label(row,90,y,c.font,'#49525a','left')
  c.fillStyle=accent;c.beginPath();c.roundRect(88,762,474,103,52);c.fill()
  label('Ôn '+code+' ngay',128,825,'bold 32px Arial',paper,'left',332)
  label('↗',505,827,'42px Arial',paper)
  line(88,927,717,927,'#92795180')
  label('FPT UNIVERSITY',88,981,'21px Mono,monospace',accent,'left')
  label(pad(i+1),712,981,'italic 31px Georgia',accent,'right')
  rect(782,170+i*110,18,99,accent)
 }
 if(!cover){
  const shades=['#26160544','#55341416','#ffffff02','#0000']
  grad(left?W-100:0,100,left?shades.reverse():shades)
 }
 return img
}
// Each spread is made from ruled surfaces. Both renderers use the same 3D vertices.
const textures=new Map()
function texture(type,i=0){
 const key=type+i
 if(textures.has(key))return textures.get(key)
 const img=artwork(type,i)
 if(gl){
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D)
  textures.set(key,t)
 }else textures.set(key,img)
 return textures.get(key)
}
let w,h,dpr,small,buffer,viewport
if(gl){
 const program=gl.createProgram()
 function compile(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(program,s)
 }
 compile(gl.VERTEX_SHADER,`layout(location=0) in vec3 p; layout(location=1) in vec3 a;
 uniform vec2 size; out vec3 uv;
 void main(){gl_Position=vec4((2.*p.x/size.x-1.)*p.z,(1.-2.*p.y/size.y)*p.z,0.,p.z);uv=a;}`)
 compile(gl.FRAGMENT_SHADER,`precision highp float; in vec3 uv;uniform sampler2D page;out vec4 color;
 void main(){color=vec4(texture(page,uv.xy).rgb*uv.z,1.);}`)
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program);viewport=gl.getUniformLocation(program,'size')
 buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
}
function surface(img,point,reverse=false,n=40,verso=null){
 const verts=[]
 for(let j=0;j<=n;j++){
  const t=j/n
  for(let v of [0,1]){
   const [x,y,z,l]=point(t,v)
   verts.push(x,y,z,reverse?1-t:t,v,l)
  }
 }
 // A curled sheet can show both faces at once. Switch texture at each silhouette.
 const faces=[]
 for(let i=0;i<n;i++){
  const j=i*12
  faces.push(verso ? (verts[j+12]+verts[j+18]<verts[j]+verts[j+6]) : reverse)
 }
 if(gl){
  for(let start=0;start<n;){
   const back=faces[start]
   let end=start+1
   while(end<n&&faces[end]===back)end++
   const data=new Float32Array(verts.slice(start*12,(end+1)*12))
   if(back!==reverse)for(let j=3;j<data.length;j+=6)data[j]=1-data[j]
   gl.bindTexture(gl.TEXTURE_2D,back&&verso?verso:img)
   gl.bufferData(gl.ARRAY_BUFFER,data,gl.STREAM_DRAW)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,data.length/6)
   start=end
  }
  return
 }
 // Project narrow textured strips when hardware acceleration is unavailable.
 for(let i=0;i<n;i++){
  let j=i*12,a=faces[i]?j+12:j,b=faces[i]?j:j+12
  const x=verts[a],y=verts[a+1],dx=verts[b]-x,dy=verts[b+1]-y
  const vx=verts[a+6]-x,vy=verts[a+7]-y
  if(Math.abs(dx*vy-dy*vx)<.02)continue
  const sw=W/n,sx=(faces[i]?n-i-1:i)*sw
  ctx.setTransform(dpr*dx/sw,dpr*dy/sw,dpr*vx/H,dpr*vy/H,dpr*x,dpr*y)
  const extra=Math.min(sw*.5,.75*sw/Math.max(1,Math.abs(dx)))
  ctx.drawImage(faces[i]&&verso?verso:img,sx,0,sw,H,0,0,sw+extra,H)
  const shade=1-(verts[a+5]+verts[b+5])/2
  if(shade>.012){ctx.fillStyle='rgba(23,13,6,'+shade+')';ctx.fillRect(0,0,sw+extra,H)}
 }
 ctx.setTransform(1,0,0,1,0,0)
}
const intro=$('#intro'),go=$('#go'),shadow=$('#shadow'),hint=$('#hint'),dialog=$('dialog')
let position=0,step=0,spacing=1,ready=false
function draw(p){
 if(gl)gl.clear(gl.COLOR_BUFFER_BIT)
 else ctx.clearRect(0,0,canvas.width,canvas.height)
 const page=Math.min(5,Math.floor(p)),turn=smooth(p-page),opened=smooth(p),shut=1-opened
 const size=(small?Math.min(w*.84,h*.531):Math.min(w*.381,h*.556))
 const width=size*(1-shut*(small?.25:.09)),height=width*1.3
 const spine=small?w*.5-width*.5:w*.5+shut*(w*.195-width*.5)
 const center=h*(.495+(small?.108:0)*shut)
 const pitch=.155*shut,yaw=-.27*shut,roll=-.115*shut
 function project(x,y,z,l=1){
  const X=(x-.5)*cos(yaw)+z*sin(yaw)+.5,Z=z*cos(yaw)-(x-.5)*sin(yaw)
  const Y=y*cos(pitch)-Z*sin(pitch),D=1-(Z*cos(pitch)+y*sin(pitch))*.17
  return [spine+width*(.5+((X-.5)*cos(roll)-Y*sin(roll))/D),center+width*((X-.5)*sin(roll)+Y*cos(roll))/D,D,l]
 }
 const bottom=(side,depth)=> {
  const end=side*1.012
  const plane=(t,v,z,l)=>project(end*t,(v-.5)*1.32,z,l)
  surface(texture('board'),(t,v)=>plane(t,v,-depth-.026,.94),side<0,4)
  surface(texture('edge'),(t,v)=>project(end,(v-.5)*1.30,-depth*t,.77),false,2)
  surface(texture('edge'),(t,v)=>project(end*t,.65,-depth*v,.87),false,12)
  surface(texture('board'),(t,v)=>project(0,(v-.5)*1.32,-depth*t),false,2)
 }
 const rightDepth=.019+.028*(6-p),leftDepth=.024+.028*p
 if(p>=1)bottom(-1,leftDepth)
 bottom(1,rightDepth)
 const shadowRight=page<6?sin(turn*PI):0
 const leaf=(side,index,shade=0)=>{
  const art=texture(side<0?'left':'right',index)
  surface(art,(t,v)=>{
   const z=.019*sin(PI*t)-.016*sin(2*PI*t)
   return project(side*t,(v-.5)*1.3,z,1-.07*Math.exp(-t*12)-shade*.27*Math.exp(-t*2.6))
  },side<0)
 }
 if(page>0)leaf(-1,page-1,shadowRight*turn)
 if(turn>0||page===0)leaf(1,page,shadowRight*(1-turn))
 if(turn===0&&page>0)leaf(1,page-1)
 else if(turn<1){
  const rigid=page===0,f=sin(turn*PI)
  // Integrate the tangent from the spine to the fore-edge to keep paper length constant.
  const segments=64,verts=[]
  for(let v=0;v<=1;v++){
   let x=0,z=rigid?.022:.002
   for(let k=0;k<=segments;k++){
    const u=k/segments
    const angle=PI*turn+(rigid?0:f*(.74*cos(PI*u)+.17*(v-.5)*sin(PI*u)))
    if(k){x+=cos(angle)/segments;z+=sin(angle)/segments}
    const light=1-(rigid?.18:.30)*f*(.5+.5*sin(angle+u*PI))
    verts[k*2+v]=[x,(v-.5)*1.3,z,light]
   }
  }
  const back=turn>.5
  const art=rigid?texture('cover'):texture('right',page-1)
  if(rigid){
   for(let k=6;k>=1;k--)surface(texture('board'),(u,v)=>{
    const [x,y,z]=verts[Math.round(u*segments)*2+v]
    return project(x-.006*k*f,y,z-.006*k*cos(PI*turn),.8)
   },back,4)
  }
  surface(art,(u,v)=>project(...verts[Math.round(u*segments)*2+v]),false,segments,texture('left',page))
 }
 const fade=clamp(1-p*3.6)
 intro.style.opacity=fade;intro.inert=!fade;intro.style.visibility=fade?'visible':'hidden'
 intro.style.translate=(-p*80)+'px 0'
 Object.assign(shadow.style,{width:width*(1+opened)+'px',height:height*.95+'px',top:(center-height*.39)+'px',left:(spine-opened*width)+'px'})
 step=Math.round(p)
 const settled=Math.abs(p-step)<.01
 go.hidden=!step||!settled
 if(!go.hidden){
  const i=step-1
  go.href=url(i);go.setAttribute('aria-description',courses[i][1].replace('|',' ')+'. '+courses[i][2]);go.setAttribute('aria-label','Ôn '+courses[i][0]+' ngay')
  Object.assign(go.style,{left:spine+.11*width+'px',top:center+height*(762/H-.5)+'px',width:width*474/W+'px',height:height*103/H+'px'})
 }
 const label=step?pad(step)+' / 06  ·  '+courses[step-1][0]:'Trang bìa'
 if($('#status').textContent!==label)$('#status').textContent=label
 $('#progress').style.transform='scaleX('+p/6+')'
 if(hint.dataset.step!=step){hint.dataset.step=step;hint.innerHTML=step===6?'Cuộn lên để xem lại <span>↑</span>':step?'Cuộn để lật trang <span>↓</span>':'Cuộn để mở sách <span>↓</span>'}
 $('#prev').disabled=!step;$('#next').disabled=step===6
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let raf=0,previous=0,timer,anchor=0,flight=null
function tick(now){
 const dt=Math.min(45,now-previous||16)
 previous=now
 if(flight){
  const t=clamp((now-flight.start)/flight.duration)
  position=flight.from+(flight.to-flight.from)*smooth(t)
  scrollTo(0,position*spacing)
  if(t===1){position=anchor=flight.to;flight=null}
 }else{
  const to=clamp(scrollY/(6*spacing))*6
  position+=(to-position)*(reduced.matches?1:1-Math.exp(-dt/69))
  if(Math.abs(position-to)<.001)position=to
 }
 draw(Math.max(0,Math.min(6,position)))
 raf=flight||Math.abs(scrollY/spacing-position)>.0015?requestAnimationFrame(tick):0
}
function wake(){if(ready&&!raf){previous=performance.now();raf=requestAnimationFrame(tick)}}
function turnTo(n){
 clearTimeout(timer);n=Math.max(0,Math.min(6,n))
 const diff=Math.abs(n-position)
 if(diff<.002||reduced.matches){
  flight=null;anchor=position=n;scrollTo(0,n*spacing);if(ready)draw(n);return
 }
 flight={from:position,to:n,start:performance.now(),duration:Math.min(1750,220+diff*650)}
 wake()
}
function resize(){
 const current=ready?(flight?.to??Math.round(position)):0
 flight=null;w=innerWidth;h=innerHeight;small=w<=760||w<=h
 dpr=Math.min(2,devicePixelRatio,2200/Math.max(w,h))
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(viewport,w,h)}
 spacing=Math.round(Math.max(390,h*.77))
 document.body.style.height=(6*spacing+h)+'px'
 anchor=position=current;scrollTo(0,spacing*current)
 if(ready)draw(current)
}
function interrupt(){
 if(flight){
  flight=null;anchor=Math.round(position)
  clearTimeout(timer);timer=setTimeout(()=>turnTo(Math.round(scrollY/spacing)),210)
 }
}
window.addEventListener('wheel',interrupt,{passive:true})
window.addEventListener('touchstart',interrupt,{passive:true})
window.addEventListener('scroll',()=>{
 if(!ready||flight||dialog.open)return
 const value=scrollY/spacing
 if(Math.abs(value-anchor)<.0015){clearTimeout(timer);wake();return}
 wake();clearTimeout(timer)
 timer=setTimeout(()=>{
  const at=scrollY/spacing,diff=at-anchor
  turnTo(Math.abs(diff)>.075&&Math.abs(diff)<1?anchor+Math.sign(diff):Math.round(at))
 },170)
},{passive:true})
function move(dir){turnTo((flight?.to??step)+dir)}
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
$('#open').onclick=()=>turnTo(1)
$('.logo').onclick=e=>{e.preventDefault();turnTo(0)}
$('#contents').onclick=()=>dialog.showModal()
$('dialog button').onclick=()=>dialog.close()
courses.forEach(([code,title],i)=>{
 const a=document.createElement('a');a.href='#'+code;a.innerHTML='<b>'+code+'</b>'+title.replace('|',' ')
 a.onclick=e=>{e.preventDefault();dialog.close();turnTo(i+1)}
 dialog.appendChild(a)
})
window.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return
 const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,PageUp:-1,PageDown:1,Home:-8,End:8}[e.key]
 if(dir){e.preventDefault();if(!e.repeat)move(dir)}
})
canvas.onclick=e=>{if(!step)turnTo(1);else move(e.clientX<w*(small?.28:.5)?-1:1)}
let touch
canvas.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
canvas.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)
 touch=null
},{passive:true})
history.scrollRestoration='manual'
window.addEventListener('resize',()=>{if(innerWidth!==w||Math.abs(innerHeight-h)>120||!small)resize()})
resize()
await document.fonts.ready
ready=true;draw(0)
if(!reduced.matches)canvas.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'})
let i=0
function prepare(){texture('left',i);texture('right',i);if(++i<6)setTimeout(prepare,80)}
setTimeout(prepare,70)
