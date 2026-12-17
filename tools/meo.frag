#version 300 es
precision highp float;
uniform vec2 res; uniform float u; uniform vec2 jit; out vec4 o;
const float TAU=6.2831853;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cone(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a;float l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il2=1./l2;vec3 pa=p-a;float y=dot(pa,ba),z=y-l2;vec3 q=pa*l2-ba*y;float x2=dot(q,q),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;
 if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;return (sqrt(x2*a2*il2)+y*rr)*il2-r1;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float breathe,tilt,blink;
vec3 H(vec3 p){ // hệ tọa độ đầu
 p-=vec3(0.,.34+breathe*.035,.05);p.xy*=rot(tilt);p.yz*=rot(-.13);return p;}
// vật liệu: 1 lông 2 mắt 3 mũi 4 bát 5 xu 6 nền 7 miệng 8 lòng tai
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float coinY(float t){return mix(1.75,-.36,t*t);}
vec2 map(vec3 p){
 vec3 s=vec3(sqrt(p.x*p.x+.0025),p.yz);
 // thân
 float d=ell(p-vec3(0.,-.74,-.05),vec3(.56+breathe*.012,.6,.48));
 d=smin(d,ell(s-vec3(.36,-1.18,.22),vec3(.27,.17,.34)),.16);
 d=smin(d,cone(s,vec3(.42,-.42,.2),vec3(.36,-.66,.62),.17,.14),.12);
 // đuôi
 float w=sin(u*TAU)*.12;
 {float td=9.;vec3 a=vec3(.35,-1.12,-.25);for(int i=1;i<=7;i++){float f=float(i)/7.;vec3 A=vec3(.35,-1.12,-.25),B=vec3(1.12,-1.16,-.35),C=vec3(1.12+w*.4,-.62,-.32),D=vec3(.9+w,-.2,-.28);float g=1.-f;vec3 c=A*g*g*g+B*3.*g*g*f+C*3.*g*f*f+D*f*f*f;td=smin(td,cone(p,a,c,.135-.004*float(i-1),.135-.004*float(i)),.03);a=c;}d=smin(d,td,.1);}
 // đầu
 vec3 h=H(p),k=vec3(sqrt(h.x*h.x+.0012),h.yz);
 float e=ell(h,vec3(.8,.62,.6));
 e=smin(e,ell(k-vec3(.36,-.2,.26),vec3(.4,.31,.34)),.22);
 float tw=(h.x>0.?1.:0.)*max(0.,sin(u*TAU*2.+1.)-.75)*.5;
 float ear=cone(k,vec3(.46,.42,-.02),vec3(.64+tw*.4,.92-tw*.3,-.04),.27,.055);
 ear=smax(ear,-ell(k-vec3(.575,.62,.23),vec3(.15,.27,.15)),.07);
 e=smin(e,ear,.12);
 e=smin(e,ell(k-vec3(.1,-.19,.6),vec3(.17,.12,.1)),.22);
 // hốc mắt lõm nhẹ
 e=smax(e,-ell(k-vec3(.33,.03,.7),vec3(.2,.2,.14)),.06);
 d=smin(d,e,.1);
 vec2 r=vec2(d,1.);
 float eye=ell(k-vec3(.32,.03,.46),vec3(.2,.215,.17));
 float lid=h.y-.03-mix(.25,-.26,blink);eye=max(eye,lid);
 r=U(r,vec2(eye,2.));
 r=U(r,vec2(ell(h-vec3(0.,-.095,.725),vec3(.062,.042,.04)),3.));
 // miệng ω
 // bát
 vec3 b=p-vec3(0.,-.5+breathe*.012,.8);float bl=length(b*vec3(1.,1.12,1.));float bw=smax(abs(bl-.46)-.035,b.y,.04);
 bw=min(bw,length(vec2(length(b.xz)-.462,b.y+.005))-.05);bw=min(bw,ell(b-vec3(0.,-.4,0.),vec3(.22,.06,.22)));
 r=U(r,vec2(bw,4.));
 // chân trước ôm bát
 float pw=ell(s-vec3(.43,-.64,.93),vec3(.14,.125,.13));pw=smin(pw,cone(s,vec3(.5,-.45,.45),vec3(.45,-.62,.85),.14,.12),.06);
 r=U(r,vec2(pw,1.));
 // xu trong bát và xu rơi
 for(int i=0;i<7;i++){float f=float(i);vec3 c=b-vec3(cos(f*2.4)*.235*(f<6.?1.:.1),-.07+f*.022,sin(f*2.4)*.225*(f<6.?1.:.1));c.xy*=rot(.35*sin(f*3.1));c.yz*=rot(.35*cos(f*2.3));vec2 q=abs(vec2(length(c.xz),c.y))-vec2(.15,.024);r=U(r,vec2(min(max(q.x,q.y),0.)+length(max(q,0.))-.014,5.));}
 for(int i=0;i<2;i++){float t=fract(u+float(i)*.5)/.46;if(t<1.){float g=1.-t,sd=i==0?-1.:1.,R=smoothstep(0.,.22,t);vec3 c=p-vec3(sd*(.05+.9*g),-.36+2.15*g-2.0*g*g,1.02-.16*t);c.yz*=rot(t*9.+float(i));c.xy*=rot(t*4.*sd);vec2 q=abs(vec2(length(c.xz),c.y))-vec2(.135,.024)*R;r=U(r,vec2((min(max(q.x,q.y),0.)+length(max(q,0.))-.014*R)*.8,5.));}}
 r=U(r,vec2(p.y+1.36,6.));
 return r;}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float shadow(vec3 p,vec3 l){float r=1.,t=.03;for(int i=0;i<48;i++){float h=map(p+l*t).x;r=min(r,7.*h/t);t+=clamp(h,.02,.16);if(r<.005||t>4.)break;}return smoothstep(0.,1.,clamp(r,0.,1.));}
float ao(vec3 p,vec3 n){float a=0.,s=1.;for(int i=1;i<6;i++){float d=.045*float(i);a+=(d-map(p+n*d).x)*s;s*=.8;}return clamp(1.-1.7*a,0.,1.);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=vec4(0.,57.,21.,78.)+dot(i,vec3(1.,57.,21.));vec4 b=fract(sin(a)*43758.5),c=fract(sin(a+1.)*43758.5);vec4 m=mix(b,c,f.x);return mix(mix(m.x,m.y,f.y),mix(m.z,m.w,f.y),f.z);}
void main(){
 breathe=sin(u*TAU);tilt=sin(u*TAU)*.07+.03;blink=smoothstep(.0,.035,abs(u-.62)-.012);blink=1.-blink;
 vec2 q=((gl_FragCoord.xy+jit)*2.-res)/res.x;
 vec3 ro=vec3(.06,.3,7.6),ta=vec3(0.06,-.09,0.),f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),up=cross(r,f);
 vec3 rd=normalize(f*6.2+r*q.x+up*q.y);
 float t=5.;vec2 h;bool hit=false;for(int i=0;i<220;i++){h=map(ro+rd*t);if(h.x<.0008){hit=true;break;}t+=h.x*.6;if(t>14.)break;}
 vec3 col=vec3(1.);
 if(hit){vec3 p=ro+rd*t,n=nor(p),l=normalize(vec3(-.55,.95,.8)),v=-rd;float id=h.y;
  float sh=shadow(p+n*.004,l),a=ao(p,n),df=max(dot(n,l),0.),wrap=max((dot(n,l)+.45)/1.45,0.),sky=.5+.5*n.y,fr=pow(1.-max(dot(n,v),0.),3.);
  if(id==6.){float g=mix(1.,.62+.38*sh,.75)*mix(1.,a,.55);float fade=1.-smoothstep(.75,1.35,length(p.xz*vec2(.95,1.1)-vec2(.12,0.)));g=clamp(g*1.04,0.,1.);col=mix(vec3(1.),mix(vec3(.93,.85,.8),vec3(1.),g)*mix(.75,1.,g),fade);}
  else{
   vec3 c=vec3(.8);float spec=0.,gl=20.,sss=0.;vec3 hp=H(p);
   if(id==1.){
    vec3 or=lin(vec3(.965,.64,.32)),cr=lin(vec3(1.,.955,.885)),dk=lin(vec3(.86,.45,.17));
    float headness=smoothstep(-.42,-.28,p.y-.02*breathe)*step(p.z*.0,1.);
    c=or;
    // vằn trên trán, má và đuôi
    float st=smoothstep(.055,.02,abs(hp.x))*smoothstep(.25,.34,hp.y)*smoothstep(0.,.2,hp.z);
    st=max(st,smoothstep(.05,.015,abs(abs(hp.x)-.17-.12*(hp.y-.3)))*smoothstep(.3,.38,hp.y)*smoothstep(0.,.2,hp.z));
    st=max(st,smoothstep(.04,.01,abs(hp.y-.02+.18*(abs(hp.x)-.7)))*smoothstep(.6,.68,abs(hp.x))*headness);
    st=max(st,smoothstep(.04,.01,abs(hp.y+.13+.18*(abs(hp.x)-.7)))*smoothstep(.6,.68,abs(hp.x))*headness);
    if(p.x>.72&&p.y<.1)st=max(st,smoothstep(.1,.35,sin(p.y*22.)));
    c=mix(c,dk,st*.85);
    // mõm, ngực, bàn chân và chóp đuôi màu kem
    float mz=smoothstep(.04,-.06,ell(hp-vec3(0.,-.25,.5),vec3(.42,.24,.4)))*headness;
    mz=max(mz,smoothstep(.02,-.05,ell(hp-vec3(0.,.02,.62),vec3(.075,.34,.3)))*headness*step(hp.y,.3));
    float bel=smoothstep(.06,-.06,ell(p-vec3(0.,-.82,.42),vec3(.34,.48,.34)));
    float paw=smoothstep(.78,.86,p.z)*step(p.y,-.4)+smoothstep(.36,.46,p.z)*smoothstep(-1.02,-1.1,p.y);
    float tip=smoothstep(-.34,-.24,p.y)*step(.72,p.x)*step(p.z,-.1);
    c=mix(c,cr,clamp(mz+bel+paw+tip,0.,1.));
    // lòng tai hồng, má hồng
    float in_=smoothstep(.02,-.03,ell(vec3(abs(hp.x),hp.yz)-vec3(.575,.62,.2),vec3(.15,.27,.17)));c=mix(c,lin(vec3(1.,.66,.64)),in_*headness);
    float bl=smoothstep(.15,.02,length((vec2(abs(hp.x),hp.y)-vec2(.53,-.18))*vec2(1.,1.45)))*step(.2,hp.z);c=mix(c,lin(vec3(1.,.5,.46)),bl*.6);
    {vec2 e=vec2(abs(hp.x)-.32,hp.y-.1);float arc=smoothstep(.026,.014,abs(length(e)-.17))*smoothstep(-.02,-.05,e.y)*step(.1,hp.z)*smoothstep(.75,.95,blink);c=mix(c,lin(vec3(.2,.1,.08)),arc);}
    {vec2 e=vec2(abs(hp.x)-.068,hp.y+.165);float m=smoothstep(.021,.011,abs(length(e)-.068))*smoothstep(.012,-.006,e.y)*step(.3,hp.z);c=mix(c,lin(vec3(.36,.16,.11)),m);}
    c*=.94+.12*n3(p*26.)*.6+.05*n3(p*70.);spec=.1;gl=14.;sss=.35;
   }
   if(id==2.){
    vec2 e=(vec2(abs(hp.x)-.32,hp.y-.03));vec2 ee=vec2(hp.x-sign(hp.x)*.32,hp.y-.03);
    c=mix(lin(vec3(.09,.06,.08)),lin(vec3(.5,.24,.12)),smoothstep(.02,-.2,e.y)*smoothstep(.2,.1,length(e)));
    if(blink>.9)c=lin(vec3(.3,.16,.1));
    spec=0.;
    vec2 g=vec2(sin(u*TAU)*.012,0.);
    float hi=smoothstep(.072,.058,length((ee-vec2(-.06,.075)-g)*vec2(1.,.9)))+smoothstep(.036,.026,length(ee-vec2(.065,-.02)-g))+smoothstep(.02,.012,length(ee-vec2(-.02,-.1)-g));
    vec3 E=c*(.35+.5*sky)+vec3(1.)*clamp(hi,0.,1.)*(1.-blink)+vec3(.55,.75,1.)*fr*.35;
    col=E;
   }
   if(id==3.){c=lin(vec3(.95,.45,.45));spec=.5;gl=40.;}
   if(id==7.){c=lin(vec3(.36,.17,.12));}
   if(id==4.){vec3 b=p-vec3(0.,-.5+breathe*.012,.8);c=lin(vec3(.22,.62,.6));float band=smoothstep(.012,.0,abs(b.y+.16)-.028);c=mix(c,lin(vec3(1.,.95,.86)),band);if(b.y>-.05)c=lin(vec3(.99,.93,.82));if(length(b.xz)<.43&&b.y>-.4&&dot(n,vec3(b.x,0.,b.z))<0.)c=lin(vec3(.17,.48,.48));spec=.6;gl=55.;}
   if(id==5.){c=lin(vec3(.98,.66,.16));spec=.55;gl=28.;c*=.9+.25*sky;}
   if(id!=2.){
    vec3 hv=normalize(l+v);float sp=pow(max(dot(n,hv),0.),gl)*spec*sh;
    vec3 L=lin(vec3(1.,.955,.89))*1.95*mix(df*sh,wrap*mix(.55,1.,sh),sss+.15)+lin(vec3(.86,.92,1.))*.5*sky*a+lin(vec3(1.,.85,.75))*.2*max(-n.y*.5+.5,0.)*a;
    col=c*L*mix(1.,a,.5)+sp+fr*.22*c*a+c*c*sss*.16;
   }
  }
  if(h.y!=6.)col=col/(1.+max(col-.8,0.)*.55);
 }
 o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1.);
}
