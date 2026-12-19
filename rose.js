/* rose.js — a bouquet of lilies made of "I love you" in 117 languages. Call openRose() to show it. */
(function(){
const P=["I love you","Te quiero","Je t’aime","Ich liebe dich","Ti amo","Eu te amo","Ik hou van jou","Jag älskar dig","Jeg elsker deg","Rakastan sinua","Kocham cię","Miluji tě","Szeretlek","Te iubesc","Σ’ αγαπώ","Я тебя люблю","Я тебе кохаю","Seni seviyorum","أحبك","אני אוהב אותך","دوستت دارم","मैं तुमसे प्यार करता हूँ","আমি তোমাকে ভালোবাসি","நான் உன்னை காதலிக்கிறேன்","నేను నిన్ను ప్రేమిస్తున్నాను","ฉันรักเธอ","Anh yêu em","Aku cinta kamu","Mahal kita","我爱你","愛してる","사랑해요","Nakupenda","Ngiyakuthanda","Ek is lief vir jou","Tá grá agam duit","Dw i’n dy garu di","Tha gaol agam ort","Ég elska þig","Te amo","Mi amas vin","Kei te aroha au ki a koe","Aloha au iā ʻoe","Ou te alofa ia te oe","T’estimo","Maite zaitut","Volim te","Jeg elsker dig",
"Ľúbim ťa","Ljubim te","Волим те","Обичам те","Те сакам","Я цябе кахаю","Aš tave myliu","Es tevi mīlu","Ma armastan sind","Të dua","Inħobbok","Ech hunn dech gär","Eg elski teg","Quérote","T’aimi","Da garout a ran","Ti tengu caru","Jau t’am","Ik hâld fan dy","איך האַב דיך ליב","მიყვარხარ","Ես քեզ սիրում եմ","Mən səni sevirəm","Мен сені сүйемін","Men seni sevaman","Мен сени сүйөм","Ман туро дӯст медорам","Men seni söýýärin","Би чамд хайртай","Мин сине яратам","زه تا سره مینه کوم","Ez te hez dikim","ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ","હું તને પ્રેમ કરું છું","मी तुझ्यावर प्रेम करतो","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ","ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു","म तिमीलाई माया गर्छु","මම ඔබට ආදරෙයි","মই তোমাক ভাল পাওঁ","ချစ်တယ်","ខ្ញុំស្រលាញ់អ្នក","ຂ້ອຍຮັກເຈົ້າ","我鍾意你","Aku tresna karo kowe","Abdi bogoh ka anjeun","Gihigugma tika","ʻOku ou ʻofa ʻia koe","Au domoni iko","Tiako ianao","እወድሻለሁ","Waan ku jeclahay","Ina son ka","Mo nífẹ̀ ẹ́","A hụrụ m gị n’anya","Ndinokuda","Ndiyakuthanda","Kea o rata","Ndagukunda","Maa ngi lay bëgg","Mwen renmen w","Munani","Rohayhu","Ua here au ia oe","Ayóó ánííníshní","अहं त्वां प्रेम करोमि","Ndimakukonda","Ke a go rata","Mi stima bo"];
const COLS=11,ROWS=11,CS=128;
const N=matchMedia('(pointer:coarse)').matches?500000:1100000; /* how many words: phones / computers */
const GLOW=.125*Math.sqrt(220000/N),SIZE=.27; /* tuning: GLOW = brightness, SIZE = size of each word */
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let S=null,raf=0,t0=0,dist=9,zt=9,ryU=0,rx=.12,curRy=0,fx=0,fy=-.5,fz=0;const ptr=new Map();let pd=0,pmx=0,pmy=0;const basePR=Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.5:2);const farPR=matchMedia('(pointer:coarse)').matches?1:basePR;let curPR=basePR,lastZ=0,lastR=0,lvl=0,fcount=0,ema=0,frozen=false,settled=false,lodOn=-1;const LODF=matchMedia('(pointer:coarse)').matches?.6:.45,lodPR=matchMedia('(pointer:coarse)').matches?1:Math.min(basePR,1.5);const FR=[1,.8,.62,.48,.36,.28];
const zoom=f=>{lastZ=performance.now();zt=Math.max(1.8,Math.min(S?S.base*1.3:14,zt*f))};
const R=Math.random;
const H=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const CR=H(0xe0102a),PK=H(0xff5c8a),YO=H(0xffb01f),YG=H(0xc8ec50),SPOT=H(0x4a0010),PALE=H(0xffe8f0),
 GB=H(0x6bd44a),YB=H(0xf0e850),O1=H(0xffc247),O2=H(0xff8a2a),ST=H(0xd8e86a),AN=H(0xff7a14),
 LV=H(0x3ddc6e),LV2=H(0xb8ff9a),S1=H(0x2fbf5a),S2=H(0x6bff9a);

/* The bouquet: p = position, d = direction the flower faces, s = size, open = 0 (bud) to 1 (open), v = 0 red, 1 faded, 2 bud */
const FL=[
 {p:[.45,.5,.5],d:[.15,.35,1],s:1.3,open:1,spin:.2,v:0},
 {p:[-.9,1.5,.1],d:[-.7,.6,.5],s:1.05,open:1,spin:1,v:0},
 {p:[-1.5,-.5,.2],d:[-1,.2,.4],s:1,open:1,spin:2,v:0},
 {p:[1.55,.1,0],d:[.9,.4,.4],s:.9,open:.9,spin:.5,v:0},
 {p:[1,-1.3,.4],d:[.5,-.4,.8],s:.8,open:.7,spin:1.5,v:1},
 {p:[1.1,2,-.2],d:[.5,1,.1],s:.9,open:0,spin:0,v:2},
 {p:[-.1,2.3,-.3],d:[-.1,1,0],s:.7,open:0,spin:1,v:2},
 {p:[-.3,.9,-.6],d:[0,.5,1],s:1,open:1,spin:.7,v:0},
 {p:[-.7,-1.4,.5],d:[-.5,-.3,1],s:.85,open:.8,spin:1.2,v:0},
 {p:[.2,1.2,-1.2],d:[.1,.4,-1],s:1.2,open:1,spin:.4,v:0},
 {p:[-1.3,.6,-1],d:[-.7,.3,-1],s:1.05,open:1,spin:1.3,v:0},
 {p:[1.4,.9,-1],d:[.7,.4,-1],s:1.05,open:1,spin:2.4,v:0},
 {p:[.3,-.9,-1.1],d:[0,-.1,-1],s:1,open:.9,spin:.9,v:0},
 {p:[-.6,2.2,-.9],d:[-.3,.8,-.6],s:.9,open:.8,spin:.2,v:0},
 {p:[-2,1.2,-.2],d:[-1,.5,-.2],s:.95,open:1,spin:1.8,v:0},
 {p:[1.9,-.9,-.3],d:[1,-.1,-.3],s:.9,open:.9,spin:.6,v:0},
 {p:[-.9,-1.2,-.9],d:[-.5,-.5,-1],s:.8,open:.7,spin:2.2,v:1},
 {p:[2,1.8,-.5],d:[.6,1,-.2],s:.8,open:0,spin:0,v:2},
 {p:[-1.7,2.2,-.4],d:[-.5,1,0],s:.75,open:0,spin:1,v:2},
 {p:[1,1.1,.9],d:[.4,.4,1],s:.9,open:1,spin:1.1,v:0}];
FL.forEach(f=>{const l=Math.hypot(...f.d);f.d=f.d.map(x=>x/l);f.s*=1.4});
const fw=f=>f.s*f.s*(f.v===2?.35:1)*(f.v===1?.8:1);

function lily(f,budget,start,put){
 const dm=f.p[2]<-.4?.7:1,open=f.open,v=f.v,sc=f.s,[dx,dy,dz]=f.d;
 let ax=0,ay=1,az=0;if(Math.abs(dy)>.95){ax=1;ay=0}
 let ux=ay*dz-az*dy,uy=az*dx-ax*dz,uz=ax*dy-ay*dx;const ul=Math.hypot(ux,uy,uz);ux/=ul;uy/=ul;uz/=ul;
 const vx=dy*uz-dz*uy,vy=dz*ux-dx*uz,vz=dx*uy-dy*ux;
 let wx,wy,wz;
 const tw=(x,y,z)=>{wx=f.p[0]+sc*(x*ux+y*dx+z*vx);wy=f.p[1]+sc*(x*uy+y*dy+z*vy);wz=f.p[2]+sc*(x*uz+y*dz+z*vz)};
 const M=40,rt=[0],ht=[0],A0=.30+.20*open,A1=-.85+2.75*open,Lq=1.2-.2*open,Wd=.58+.06*(1-open);
 for(let i=1;i<=M;i++){const s=(i-.5)/M,a=A0+A1*s*s;rt[i]=rt[i-1]+Math.sin(a)/M;ht[i]=ht[i-1]+Math.cos(a)/M}
 const tab=(arr,s)=>{const x=s*M,i=Math.min(M-1,x|0);return arr[i]+(arr[i+1]-arr[i])*(x-i)};
 const sf=s=>Math.pow(Math.sin(Math.PI*Math.pow(s,.7)),.55);
 const stam=open>.3,nPet=Math.floor(budget*(stam?.88:1)/12);
 for(let k=0;k<12;k++){
  const lr=k>5?.82:1,ph=(k%6)*1.0472+(k>5?.5236:0)+f.spin,cp=Math.cos(ph),sp=Math.sin(ph);
  for(let j=0;j<nPet;j++){
   let s,w=R()*2-1;
   do{s=R()}while(R()>sf(s)+.04);
   const halo=R()<.12;if(halo)w=(w<0?-1:1)*(.96+R()*.1);
   const ww=w*Wd*sf(s)*(halo?1+R()*.3:1),r=.04+lr*Lq*tab(rt,s),h=lr*Lq*tab(ht,s)+.9*ww*ww+.035*Math.sin(s*16+k*2+w*3)*Math.abs(w)+(R()-.5)*.2;
   tw(cp*r-sp*ww,h,sp*r+cp*ww);
   let c;
   if(v===2)c=mix(GB,YB,s*s);
   else{
    c=v===1?mix(O1,O2,s):mix(CR,PK,s*.8);
    if(v===0){if(s<.4)c=mix(c,YO,(1-s/.4)*.8*(1-Math.abs(w)*.5));if(s<.55&&Math.abs(w)<.16)c=mix(c,YG,.85)}
    if(s>.12&&s<.68&&Math.sin(s*47+k*3.1+w*31)*Math.sin(w*53+s*29)>.82)c=SPOT;
   }
   if(halo)c=mix(c,PALE,.8);
   put(wx,wy,wz,start+.3*(s*.75+R()*.25),dm===1?c:[c[0]*dm,c[1]*dm,c[2]*dm],halo?.3:.45+R()*.25);
  }
 }
 if(stam){const per=Math.floor(budget*.12/7);
  for(let j=0;j<7;j++){
   const a=j*1.0472+.52+f.spin,ca=Math.cos(a),sa=Math.sin(a),reach=j===6?.08:.5+.12*(j%2);
   for(let i=0;i<per*.5;i++){const t=R(),q=Math.pow(t,1.6);
    tw(ca*reach*q+(R()-.5)*.02,.05+.95*t,sa*reach*q+(R()-.5)*.02);put(wx,wy,wz,start+.2+.1*t,j===6?GB:ST,.4)}
   for(let i=0;i<per*.5;i++){const u=R()-.5;
    tw(ca*reach+ca*.175*u+(R()-.5)*.03,1+.27*u+(R()-.5)*.03,sa*reach+sa*.175*u+(R()-.5)*.03);
    put(wx,wy,wz,start+.28,j===6?mix(GB,YG,.5):AN,.55)}
  }}
}

function stem(f,cnt,put){
 const p=f.p,d=f.d,e=[(R()-.5)*.5,-3.6,(R()-.5)*.4],c=[p[0]-d[0],p[1]-d[1]-1,p[2]-d[2]];
 for(let i=0;i<cnt;i++){const t=R(),a=1-t,B=k=>a*a*p[k]+2*a*t*c[k]+t*t*e[k]+(R()-.5)*.5;
  put(B(0),B(1),B(2),.02+.28*(1-t),mix(S1,S2,R()),.4)}
}

function leaves(cnt,put){
 for(let l=0;l<7;l++){
  const az=l*.9+.3,el=.6+.25*R(),L=2+R()*.8,sx=(R()-.5)*.3,sy=-2.6-R()*.7,sz=(R()-.5)*.3,hx=Math.cos(az),hz=Math.sin(az);
  for(let i=0;i<cnt;i++){
   const s=R(),w=R()*2-1,wid=.46*Math.sin(Math.PI*Math.pow(s,.6)),re=L*s,hor=re*Math.cos(el),ver=re*Math.sin(el)-.09*re*re;
   put(sx+hx*hor-hz*w*wid,sy+ver+w*w*.02,sz+hz*hor+hx*w*wid,.15+.25*s,Math.abs(w)<.08?LV2:LV,.4);
  }
 }
}

function gen(){
 const cap=N+8000,pos=new Float32Array(cap*3),cel=new Float32Array(cap),T=new Float32Array(cap),col=new Float32Array(cap*3),sz=new Float32Array(cap);
 let n=0;
 const put=(x,y,z,t,c,s)=>{if(n>=cap)return;const i=n*3;pos[i]=x;pos[i+1]=y;pos[i+2]=z;col[i]=c[0];col[i+1]=c[1];col[i+2]=c[2];T[n]=t;sz[n]=s;cel[n]=(R()*P.length)|0;n++};
 const wsum=FL.reduce((a,f)=>a+fw(f),0);
 FL.forEach((f,i)=>{lily(f,.78*N*fw(f)/wsum,.15+.55*i/(FL.length-1),put);stem(f,Math.floor(.14*N/FL.length),put)});
 leaves(Math.floor(.08*N/7),put);
 for(let i=n-1;i>0;i--){const j=(R()*(i+1))|0;for(let k=0;k<3;k++){let a=pos[i*3+k];pos[i*3+k]=pos[j*3+k];pos[j*3+k]=a;a=col[i*3+k];col[i*3+k]=col[j*3+k];col[j*3+k]=a}
  let a=cel[i];cel[i]=cel[j];cel[j]=a;a=T[i];T[i]=T[j];T[j]=a;a=sz[i];sz[i]=sz[j];sz[j]=a}
 return{pos:pos.slice(0,n*3),cel:cel.slice(0,n),T:T.slice(0,n),col:col.slice(0,n*3),sz:sz.slice(0,n),n};
}

function loadThree(){return new Promise((res,rej)=>{
 if(window.THREE)return res();
 const s=document.createElement('script');
 s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
 s.onload=res;s.onerror=rej;document.head.appendChild(s)})}

function build(){
 const at=document.createElement('canvas');at.width=COLS*CS;at.height=ROWS*CS;
 const g=at.getContext('2d');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
 P.forEach((s,i)=>{let f=34;g.font=f+'px sans-serif';while(g.measureText(s).width>CS-8&&f>10){f--;g.font=f+'px sans-serif'}
  g.fillText(s,(i%COLS)*CS+CS/2,Math.floor(i/COLS)*CS+CS/2)});
 const tex=new THREE.CanvasTexture(at);tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
 const G=gen(),geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(G.pos,3));
 geo.setAttribute('aCell',new THREE.BufferAttribute(G.cel,1));
 geo.setAttribute('aT',new THREE.BufferAttribute(G.T,1));
 geo.setAttribute('aCol',new THREE.BufferAttribute(G.col,3));
 geo.setAttribute('aSz',new THREE.BufferAttribute(G.sz,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending,
  uniforms:{uTex:{value:tex},uP:{value:0},uK:{value:300},uTime:{value:0},uS:{value:SIZE},uG:{value:GLOW}},
  vertexShader:`attribute float aCell,aT,aSz;attribute vec3 aCol;uniform float uP,uK,uTime,uS;varying float vC,vA;varying vec3 vCol;
  void main(){vec3 p=position;p.y+=.02*sin(uTime+p.x*4.);vec4 m=modelViewMatrix*vec4(p,1.);
  float s=smoothstep(aT,aT+.06,uP);vC=aCell;vCol=aCol;vA=s;
  float sz=uK*aSz*s*uS/(-m.z),lim=uK*.014,hh=fract(sin(dot(position,vec3(12.9898,78.233,37.719)))*43758.5453);if(sz>lim&&hh>lim*lim/(sz*sz))sz=0.;gl_PointSize=sz;gl_Position=sz<.5?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,
  fragmentShader:`precision mediump float;uniform sampler2D uTex;uniform float uG;varying float vC;varying float vA;varying vec3 vCol;
  void main(){float cx=mod(vC,${COLS}.),cy=floor(vC/${COLS}.);
  vec2 uv=(vec2(cx,${ROWS}.-1.-cy)+gl_PointCoord*vec2(1.,-1.)+vec2(0.,1.))/vec2(${COLS}.,${ROWS}.);
  float a=texture2D(uTex,uv).a;if(a<.05||vA<.01)discard;gl_FragColor=vec4(vCol*1.2,a*uG);}`});
 const scene=new THREE.Scene();scene.add(new THREE.Points(geo,mat));
 const cam=new THREE.PerspectiveCamera(50,1,.05,60);
 const cv=$('#rc');
 const rd=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,depth:false,stencil:false,powerPreference:'high-performance'});
 rd.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.5:2));
 const out={mat,cam,rd,scene,geo,n:G.n,base:8};
 const rs=()=>{const w=innerWidth,h=innerHeight;rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  mat.uniforms.uK.value=h*rd.getPixelRatio()*.9;settled=false;out.base=Math.max(9.5,7/(w/h))};
 addEventListener('resize',rs);rs();out.setPR=v=>{rd.setPixelRatio(v);rs()};
 cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(ptr.size===2){const a=[...ptr.values()];pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);pmx=(a[0][0]+a[1][0])/2;pmy=(a[0][1]+a[1][1])/2}});
 const up=e=>{ptr.delete(e.pointerId)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('pointermove',e=>{
  if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===1){ryU+=(e.clientX-o[0])*.008;rx=Math.max(-1,Math.min(1,rx+(e.clientY-o[1])*.006))}
  else if(ptr.size===2){const a=[...ptr.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),mx=(a[0][0]+a[1][0])/2,my=(a[0][1]+a[1][1])/2;
   if(pd>0&&d>0)zoom(pd/d);pd=d;
   const k=.933*dist/innerHeight,cr=Math.cos(curRy),sr=Math.sin(curRy);
   fx=Math.max(-3,Math.min(3,fx-(mx-pmx)*k*cr));fz=Math.max(-3,Math.min(3,fz+(mx-pmx)*k*sr));fy=Math.max(-4,Math.min(4,fy+(my-pmy)*k));pmx=mx;pmy=my}});
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0012))},{passive:false});
 return out;
}

function loop(now){
 raf=requestAnimationFrame(loop);
 const el=(now-t0)/1000,p=reduce?1:Math.min(1,el/8),e=1-Math.pow(1-p,2);
 const moving=ptr.size>0||Math.abs(zt-dist)>.02||performance.now()-lastZ<350;
 if(p>=1&&!moving&&settled&&reduce)return;
 S.mat.uniforms.uP.value=e*1.2;S.mat.uniforms.uTime.value=el;
 $('#rn').textContent=Math.floor(e*S.n).toLocaleString('en-US');
 $('#rl').textContent=Math.ceil(e*P.length)+' languages';
 if(p>=1){$('#rmsg').classList.add('on');const sb=$('#rsub');if(sb.style.opacity!=='1'){sb.textContent='\u201cI love you\u201d\nin '+S.n.toLocaleString('en-US')+' words\nin different languages';sb.style.opacity=1}}
 dist+=(zt-dist)*.12;
 const sway=reduce?0:Math.sin(el*.35)*.45;
 const lod=(p<1||moving||!reduce)?1:0;
 if(lod!==lodOn){lodOn=lod;S.geo.setDrawRange(0,lod?Math.floor(S.n*LODF):S.n);S.mat.uniforms.uS.value=lod?SIZE*Math.pow(1/LODF,.25):SIZE;S.mat.uniforms.uG.value=lod?GLOW/Math.sqrt(LODF):GLOW}
 const want=lod?lodPR:basePR;if(want!==curPR){curPR=want;S.setPR(want)}
 const ry=curRy=ryU+sway;
 S.cam.position.set(fx+Math.sin(ry)*Math.cos(rx)*dist,fy+Math.sin(rx)*dist,fz+Math.cos(ry)*Math.cos(rx)*dist);
 S.cam.lookAt(fx,fy,fz);S.rd.render(S.scene,S.cam);
 settled=p>=1&&!moving}

function close(){cancelAnimationFrame(raf);$('#rose').classList.remove('on');document.body.style.overflow=''}

window.openRose=async function(){
 $('#rose').classList.add('on');document.body.style.overflow='hidden';
 $('#rmsg').classList.remove('on');
 if(!$('#rsub')){const d=document.createElement('div');d.id='rsub';d.style.cssText='margin-top:6px;font-size:.95rem;font-style:italic;color:#e8c9d0;max-width:min(320px,80vw);line-height:1.3;white-space:pre-line;opacity:0;transition:opacity 1.5s';$('.rhud').appendChild(d)}
 $('#rsub').style.opacity=0;
 try{await loadThree();$('#rl').textContent='Preparing\u2026';await new Promise(r=>setTimeout(r,60));if(!S)S=build()}
 catch(e){$('#rl').textContent='Could not load the 3D bouquet (check your connection)';$('#rmsg').classList.add('on');return}
 dist=zt=S.base;fx=0;fy=-.5;fz=0;frozen=false;settled=false;lodOn=-1;
 t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};

document.addEventListener('DOMContentLoaded',()=>{
 $('#rclose').onclick=close;
 const rd=$('#rdive');rd.style.display='none';
 const mk=(t,f)=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.style.minWidth='56px';b.onclick=f;rd.parentNode.insertBefore(b,rd)};
 mk('\u2212',()=>zoom(1.3));mk('+',()=>zoom(.77));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#rose').classList.contains('on'))close()});
});
})();