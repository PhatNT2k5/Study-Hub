const parts=[...document.querySelectorAll('#intro,#toolbox,.feature-section')].map(e=>[e.querySelector('h2').innerText,e.querySelector('p').textContent,e.querySelector('a')?.href])
document.querySelectorAll('link[rel=stylesheet]').forEach(e=>e.remove())
const picker=document.querySelector('dialog');document.body.innerHTML=`<style>
body{margin:0;background:#151514;color:#f7f5ee;font:18px Arial}header{position:fixed;top:0;left:0;right:0;padding:24px 6%;display:flex;gap:24px;align-items:center;background:#151514;z-index:2}a{color:inherit;text-decoration:none}header a:first-child{margin-right:auto;font:bold italic 30px Arial}b{color:#ff526c}canvas{position:fixed;right:0;top:11%;width:56%;height:82%;pointer-events:none}section{box-sizing:border-box;height:100svh;padding:0 5vw;display:flex;flex-direction:column;justify-content:center;align-items:start;width:52%}h2{font-size:6.7vw;letter-spacing:-.065em;line-height:.97;margin:0;white-space:pre-line}p{max-width:380px;line-height:1.45;color:#bbb}section a{border:1px solid #888;padding:14px;border-radius:9px;font:14px monospace}i{position:fixed;bottom:0;height:4px;background:#ff526c} @media(max-width:720px){canvas{width:100%;top:10%;height:42%}section{width:100%;padding-top:42svh}h2{font-size:10vw}p{font-size:16px}}
</style><header><a href="#">phát<b>.</b>study</a><a href="#courses">Môn học</a><a href="https://github.com/PhatNT2k5/Study-Hub">GitHub</a></header><canvas></canvas>`+parts.map(([h,p,url],k)=>`<section id="s${k}"><h2>${h}</h2><p>${p}</p><a href="${k===1?"#courses":k?url||'https://github.com/PhatNT2k5/Study-Hub':'#s1'}">${k?k===1?"Chọn môn ↗":"Mở môn ↗":'Khám phá ↓'}</a></section>`).join('')+'<i></i>'
document.body.append(picker);const {engineGeometry}=await import('./assets/js/chunks/chunk-72VQLDH6.js')
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),points=[],colors=['#ff5372','#ffac59','#f9efac','#83edb8','#83c9ff','#e3aaff']
for(const [k,g] of Object.values(await engineGeometry).entries()){
 const a=g.attributes.position
 for(let j=0;j<a.count;j+=Math.ceil(a.count/1300))points.push([a.getX(j),a.getY(j),a.getZ(j)+(k%6-2.5)*.66,k])
}
let mid=[],size=0
for(let j=0;j<3;j++){let v=points.map(p=>p[j]),l=Math.min(...v),r=Math.max(...v);mid.push((l+r)/2);size=Math.max(size,r-l)}
for(let p of points)for(let j=0;j<3;j++)p[j]=(p[j]-mid[j])/size
function draw(t){
 let w=c.width=c.clientWidth*1.5,h=c.height=c.clientHeight*1.5,s=Math.min(w,h)*.78,u=scrollY/innerHeight,a=.45+u*1.35+.16*Math.sin(t/1500),b=.32+.24*Math.sin(u*2),f=.28*Math.sin(u*Math.PI)**2
 document.querySelector('i').style.width=u/(parts.length-1)*100+'%'
 let last=-1
 for(let [x,y,z,k] of points){
 if(last!==k){ctx.fillStyle=colors[k%6];last=k}
 z+=f*Math.sin(k*17)
 let X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a),Y=y*Math.cos(b)-Z*Math.sin(b)
 let d=Math.max(.8,2.2+Z*2)
 ctx.fillRect(w/2+s*X,h/2-s*Y,d,d)
 }
 requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
