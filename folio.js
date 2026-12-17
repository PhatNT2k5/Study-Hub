import {courses,pad,url,PI,sin,cos,clamp,smooth,W,H,artwork} from './paper.js'
const $=s=>document.querySelector(s)
const canvas=$('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true}),ctx=gl?null:canvas.getContext('2d')
// Each spread is made from ruled surfaces. Both renderers use the same 3D vertices.
const textures=new Map(),painted=new Map()
function texture(type,i=0){
 const key=type+i
 if(textures.has(key))return textures.get(key)
 const img=painted.get(key)??artwork(type,i)
 painted.delete(key)
 if(gl){
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D)
  textures.set(key,t);img.close?.()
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
const strip=new Float32Array(12*113),faces=new Uint8Array(112)
function surface(img,point,reverse=false,n=40,verso=null){
 const verts=strip
 for(let j=0;j<=n;j++){
  const t=j/n
  for(let v of [0,1]){
   const [x,y,z,l]=point(t,v)
   const k=j*12+v*6
   verts[k]=x;verts[k+1]=y;verts[k+2]=z;verts[k+3]=reverse?1-t:t;verts[k+4]=v;verts[k+5]=l
  }
 }
 // A curled sheet can show both faces at once. Switch texture at each silhouette.

 for(let i=0;i<n;i++){
  const j=i*12
  faces[i]=verso ? (verts[j+12]+verts[j+18]<verts[j]+verts[j+6]) : reverse
 }
 if(gl){
  for(let start=0;start<n;){
   const back=!!faces[start]
   let end=start+1
   while(end<n&&faces[end]===faces[start])end++
   const data=verts.subarray(start*12,(end+1)*12)
   if(verso)for(let j=3;j<data.length;j+=6){
    const u=(start+Math.floor(j/12))/n
    data[j]=back?1-u:u
   }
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
 const page=Math.floor(p),turn=(p-page)*.76+.24*smooth(p-page),opened=smooth(p),shut=1-opened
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
 if(p>=1&&!small)bottom(-1,leftDepth)
 bottom(1,rightDepth)
 const shadowRight=page<6?sin(turn*PI):0
 const curl=t=>.019*sin(PI*t)-.016*sin(2*PI*t)
 let buttonPoint=(u,v)=>project(u,(v-.5)*1.3,curl(u))
 const leaf=(side,index,shade=0)=>{
  const art=texture(side<0?'left':'right',index)
  surface(art,(t,v)=>{
   const z=curl(t)
   return project(side*t,(v-.5)*1.3,z,1-.07*Math.exp(-t*12)-shade*.27*Math.exp(-t*2.6))
  },side<0)
 }
 if(page>0)leaf(-1,page-1,shadowRight*turn)
 if(turn>0||page===0)leaf(1,page,shadowRight*(1-turn))
 if(turn===0&&page>0)leaf(1,page-1)
 else if(turn<1){
  const rigid=page===0,f=sin(turn*PI)
  // Integrate the tangent from the spine to the fore-edge to keep paper length constant.
  const segments=rigid?(gl?24:112):(gl?96:72),verts=[]
  for(let v=0;v<=1;v++){
   let x=0,z=rigid?.022*(1-turn):0
   for(let k=0;k<=segments;k++){
    const u=k/segments
    // The lower corner leads, then the bend travels towards the tip.
    const mid=(k-.5)/segments
    const bend=.52*cos(PI*mid)+.13*sin(2*PI*(mid-turn))
    const twist=.26*(v-.5)*sin(PI*mid)
    const angle=PI*turn+(rigid?0:f*(bend+twist))
    if(k){x+=cos(angle)/segments;z+=sin(angle)/segments}
    const light=1-(rigid?.18:.30)*f*(.5+.5*sin(angle+u*PI))
    const resting=rigid?smooth(turn):1-f
    verts[k*2+v]=[x,(v-.5)*1.3,z+resting*curl(u),light-.07*resting*Math.exp(-u*12)]
   }
  }
  // Keep the link attached to the printed button even when the sheet is paused.
  if(!rigid&&turn<.5){
   buttonPoint=(u,v)=>{
    const k=Math.floor(u*segments),r=u*segments-k
    const a=verts[k*2],b=verts[k*2+1],c=verts[k*2+2],d=verts[k*2+3]
    const mix=j=>(a[j]*(1-v)+b[j]*v)*(1-r)+(c[j]*(1-v)+d[j]*v)*r
    return project(mix(0),mix(1),mix(2))
   }
  }
  const back=turn>.5
  const art=rigid?texture('cover'):texture('right',page-1)
  if(rigid){
   // Only the thin exposed edges of the board need filling.
   const edge=(u,v,k)=>{
    const [x,y,z]=verts[Math.round(u*segments)*2+v]
    return project(x-.036*k*f,y,z-.036*k*cos(PI*turn),.83)
   }
   const board=texture('board')
   surface(board,(u,v)=>edge(1,v,u),back,2)
   for(const side of [0,1])surface(board,(u,v)=>edge(u,side,v),back,4)
  }
  surface(art,(u,v)=>project(...verts[Math.round(u*segments)*2+v]),false,segments,texture('left',page))
 }
 const fade=clamp(1-p*3.6)
 intro.style.opacity=fade;intro.inert=!fade;intro.style.visibility=fade?'visible':'hidden'
 intro.style.translate=(-Math.min(1,p)*80)+'px 0'
 shadow.style.transform='translate3d('+(spine-opened*width)+'px,'+(center-height*.39)+'px,0) scale('+width*(1+opened)/500+','+height*.95/600+')'
 step=page===0&&turn>.42?1:Math.round(p)
 go.hidden=!step
 if(!go.hidden){
  const i=step-1
  go.href=url(i);go.setAttribute('aria-description',courses[i][1].replace('|',' ')+'. '+courses[i][2]);go.setAttribute('aria-label','Ôn '+courses[i][0]+' ngay')
  const a=buttonPoint(88/W,762/H),b=buttonPoint(562/W,762/H)
  const c=buttonPoint(88/W,865/H),d=buttonPoint(562/W,865/H)
  const left=Math.max(spine,Math.min(a[0],c[0])),top=Math.min(a[1],b[1])
  const right=Math.max(b[0],d[0]),bottom=Math.max(c[1],d[1])
  go.hidden=right-left<24
  Object.assign(go.style,{left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px'})
 }
 const label=step?pad(step)+' / 06  ·  '+courses[step-1][0]:'Trang bìa'
 if($('#status').textContent!==label)$('#status').textContent=label
 $('#progress').style.transform='scaleX('+p/6+')'
 if(hint.dataset.step!=step){hint.dataset.step=step;hint.innerHTML=step===6?'Cuộn lên để xem lại <span>↑</span>':step?'Cuộn để lật trang <span>↓</span>':'Cuộn để mở sách <span>↓</span>'}
 $('#prev').disabled=p===0;$('#next').disabled=p===6
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Manual scrolling owns the fractional page position. Only explicit navigation
// requests a whole page. No scroll-end timer or rounding on release.
const screensPerTurn=3.25
const bounded=n=>Math.max(0,Math.min(6,n))
const progress=()=>bounded(scrollY/spacing)
// Give each wheel increment a finite velocity curve. Overlapping increments
// add together instead of restarting an ease on every scroll event.
let raf=0,jump=null,requested=0,direction=0,direct=false
const increments=[]
function resetMotion(at){
 increments.length=0
 requested=at
 direction=0
}
function sample(now){
 const to=progress()
 if(reduced.matches){resetMotion(to);return to}
 if(to!==requested){
  const delta=to-requested,sign=Math.sign(delta)
  // On a reversal discard the outstanding travel from the previous direction.
  if(direction&&direction!==sign)resetMotion(position)
  const distance=to-requested
  const duration=direct?60:80+138*smooth((Math.abs(delta*spacing)-3)/25)
  increments.push({distance,start:now-9,duration})
  direction=sign;requested=to
 }
 let remaining=0
 for(let i=increments.length-1;i>=0;i--){
  const inc=increments[i],t=clamp((now-inc.start)/inc.duration)
  if(t>=1){increments.splice(i,1);continue}
  // Integrate a raised cosine. Both ends have zero speed and acceleration.
  remaining+=inc.distance*(1-t+sin(2*PI*t)/(2*PI))
 }
 return bounded(to-remaining)
}
function tick(now){
 raf=0
 if(jump){
  const t=clamp((now-jump.start)/jump.duration)
  position=jump.from+(jump.to-jump.from)*smooth(t)
  scrollTo(0,Math.round(position*spacing))
  if(t===1){jump=null;resetMotion(position)}
 }else position=sample(now)
 draw(position)
 if(jump||increments.length||position!==progress())wake()
}
function wake(){
 if(ready&&!raf)raf=requestAnimationFrame(tick)
}
function cancelJump(){
 if(!jump)return
 jump=null;resetMotion(position)
 wake()
}
function turnTo(n){
 resetMotion(position)
 const to=bounded(n)
 if(reduced.matches||position===to){
  jump=null;scrollTo(0,to*spacing);wake();return
 }
 jump={from:position,to,start:performance.now(),duration:Math.min(2400,280+Math.abs(to-position)*620)}
 wake()
}
function resize(){
 const current=ready?progress():0
 jump=null;w=innerWidth;h=innerHeight;small=w<=760||w<=h
 dpr=Math.min(2,devicePixelRatio,1920/Math.max(w,h))
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(viewport,w,h)}
 spacing=Math.round(Math.max(1200,h*screensPerTurn))
 document.body.style.height=(6*spacing+h)+'px'
 position=current;resetMotion(current);scrollTo(0,Math.round(spacing*current))
 if(ready)draw(current)
}
for(const name of ['wheel','touchstart','pointerdown'])window.addEventListener(name,e=>{
 direct=e.type!=='wheel'
 cancelJump()
},{passive:true})
window.addEventListener('pointerup',()=>{direct=false},{passive:true})
window.addEventListener('scroll',wake,{passive:true})
function move(dir){
 const at=jump?.to??progress()
 turnTo(dir>0?Math.floor(at)+1:Math.ceil(at)-1)
}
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
 if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))cancelJump()
 const dir={ArrowLeft:-1,ArrowRight:1}[e.key]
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
// Paint the next spreads outside the input/render thread. Upload one face per idle slot.
const jobs=[]
for(let i=1;i<6;i++)jobs.push(['right',i],['left',i])
let worker
function enqueue(){
 if(!jobs.length){worker?.terminate();return}
 if(worker){worker.postMessage(jobs[0]);return}
 idle(prepare)
}
function idle(fn){
 if('requestIdleCallback' in window)requestIdleCallback(fn,{timeout:250})
 else setTimeout(fn,50)
}
function prepare(){
 if(!jobs.length)return
 const [type,i]=jobs[0]
 if(raf&&!worker){idle(prepare);return}
 if(!raf)texture(type,i)
 jobs.shift()
 enqueue()
}
function fallback(){
 worker?.terminate();worker=null
 enqueue()
}
if(typeof OffscreenCanvas!=='undefined'&&typeof Worker!=='undefined'){
 try{
  worker=new Worker(new URL('./paper.js',import.meta.url),{type:'module'})
  worker.onerror=fallback
  worker.onmessage=({data:{key,bitmap}})=>{
   if(textures.has(key))bitmap.close()
   else painted.set(key,bitmap)
   if(raf)prepare()
   else idle(prepare)
  }
 }catch{worker=null}
}
enqueue()
