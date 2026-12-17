const makeCanvas=()=>typeof document==='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas')
const courses=[
 ['VNR202','Lịch sử Đảng|Cộng sản Việt Nam','Ôn các mốc lịch sử theo chương. Luyện đề và xây đảo kiến thức qua từng câu trả lời đúng.','vnr202-ontap-fpt','#a45135','Lịch sử'],
 ['HCM202','Tư tưởng|Hồ Chí Minh','Hệ thống lại các luận điểm chính và luyện trắc nghiệm với 18 đề trong khu vườn pixel.','hcm202-ontap-psi','#466451','Tư tưởng'],
 ['MLN122','Kinh tế chính trị|Mác – Lênin','Ôn từng chương, luyện trắc nghiệm và xem lại những câu đã làm sai.','mln122-on','#9b692b','Kinh tế'],
 ['IMP302','Xử lý ảnh','Ôn các kỹ thuật xử lý ảnh qua từng bài học ngắn và kiểm tra đáp án ngay sau mỗi câu.','imp302-fpt-ontap','#426481','Hình ảnh'],
 ['REL301m','Học tăng cường','Xem bài giảng có phụ đề tiếng Việt rồi luyện trắc nghiệm theo chương.','rel301m-fpt-on-tap','#40685f','Học máy'],
 ['AID301c','Luyện đề FE','Ôn 235 câu hỏi, làm đề theo kỳ hoặc thi thử có giới hạn thời gian.','aid301c-ontap','#80516a','Thi thử']
]
const pad=i=>String(i).padStart(2,'0'),url=i=>'https://'+courses[i][3]+'.vercel.app/'
const PI=Math.PI,sin=Math.sin,cos=Math.cos,clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
const W=800,H=1040,navy='#142d49',gold='#e6b476',paper='#faf0dc'
// Reuse a small grain tile instead of painting 42,000 translucent dots per sheet.
const grain=makeCanvas()
grain.width=grain.height=128
{
 const g=grain.getContext('2d'),pixels=g.createImageData(128,128)
 let seed=6541
 for(let k=0;k<pixels.data.length;k+=4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  pixels.data.fill(seed&0x80000000?255:22,k,k+3)
  pixels.data[k+3]=(seed>>>24)%8===0?22:0
 }
 g.putImageData(pixels,0,0)
}
function artwork(type,i=0){
 const img=makeCanvas();img.width=type==='board'||type==='edge'?8:W;img.height=type==='board'?8:H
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
 rect(0,0,W,H,c.createPattern(grain,'repeat'))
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

export {courses,pad,url,PI,sin,cos,clamp,smooth,W,H,artwork}
if(typeof document==='undefined' && typeof self!=='undefined'){
 self.onmessage=({data:[type,i]})=>{
  const bitmap=artwork(type,i).transferToImageBitmap()
  self.postMessage({key:type+i,bitmap},[bitmap])
 }
}
