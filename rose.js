/* rose.js — a rose made of "I love you" in 117 languages. Call openRose() to show it. */
(function(){
const P=["I love you","Te quiero","Je t’aime","Ich liebe dich","Ti amo","Eu te amo","Ik hou van jou","Jag älskar dig","Jeg elsker deg","Rakastan sinua","Kocham cię","Miluji tě","Szeretlek","Te iubesc","Σ’ αγαπώ","Я тебя люблю","Я тебе кохаю","Seni seviyorum","أحبك","אני אוהב אותך","دوستت دارم","मैं तुमसे प्यार करता हूँ","আমি তোমাকে ভালোবাসি","நான் உன்னை காதலிக்கிறேன்","నేను నిన్ను ప్రేమిస్తున్నాను","ฉันรักเธอ","Anh yêu em","Aku cinta kamu","Mahal kita","我爱你","愛してる","사랑해요","Nakupenda","Ngiyakuthanda","Ek is lief vir jou","Tá grá agam duit","Dw i’n dy garu di","Tha gaol agam ort","Ég elska þig","Te amo","Mi amas vin","Kei te aroha au ki a koe","Aloha au iā ʻoe","Ou te alofa ia te oe","T’estimo","Maite zaitut","Volim te","Jeg elsker dig",
"Ľúbim ťa","Ljubim te","Волим те","Обичам те","Те сакам","Я цябе кахаю","Aš tave myliu","Es tevi mīlu","Ma armastan sind","Të dua","Inħobbok","Ech hunn dech gär","Eg elski teg","Quérote","T’aimi","Da garout a ran","Ti tengu caru","Jau t’am","Ik hâld fan dy","איך האַב דיך ליב","მიყვარხარ","Ես քեզ սիրում եմ","Mən səni sevirəm","Мен сені сүйемін","Men seni sevaman","Мен сени сүйөм","Ман туро дӯст медорам","Men seni söýýärin","Би чамд хайртай","Мин сине яратам","زه تا سره مینه کوم","Ez te hez dikim","ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ","હું તને પ્રેમ કરું છું","मी तुझ्यावर प्रेम करतो","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ","ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു","म तिमीलाई माया गर्छु","මම ඔබට ආදරෙයි","মই তোমাক ভাল পাওঁ","ချစ်တယ်","ខ្ញុំស្រលាញ់អ្នក","ຂ້ອຍຮັກເຈົ້າ","我鍾意你","Aku tresna karo kowe","Abdi bogoh ka anjeun","Gihigugma tika","ʻOku ou ʻofa ʻia koe","Au domoni iko","Tiako ianao","እወድሻለሁ","Waan ku jeclahay","Ina son ka","Mo nífẹ̀ ẹ́","A hụrụ m gị n’anya","Ndinokuda","Ndiyakuthanda","Kea o rata","Ndagukunda","Maa ngi lay bëgg","Mwen renmen w","Munani","Rohayhu","Ua here au ia oe","Ayóó ánííníshní","अहं त्वां प्रेम करोमि","Ndimakukonda","Ke a go rata","Mi stima bo"];
const COLS=11,ROWS=11,CS=128,TOTAL=22186;
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let S=null,raf=0,t0=0,dive=false,tgt=6.2,dist=6.2,ry=0,rx=.25,drag=false,lx=0,ly=0;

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
 const NP=15000,NS=2600,N=NP+NS;
 const pos=new Float32Array(N*3),cell=new Float32Array(N),T=new Float32Array(N),col=new Float32Array(N*3),sz=new Float32Array(N);
 const pink=new THREE.Color('#ff6fae'),deep=new THREE.Color('#b0124f'),green=new THREE.Color('#5dffa0');
 for(let i=0;i<N;i++){
  let x,y,z,t,s;const c=new THREE.Color();
  if(i<NP){const u=(i+.5)/NP,th=i*2.39996,r=Math.sqrt(u);
   const rad=1.25*r*(1-.28*Math.pow(r,3))*(1+.07*Math.sin(5*th+r*9));
   x=rad*Math.cos(th);z=rad*Math.sin(th);y=1.5*Math.pow(r,1.7)-.15+.07*Math.sin(th*5+r*12)+(Math.random()-.5)*.04;
   t=.3+.7*u;c.copy(deep).lerp(pink,Math.min(1,r*1.2+Math.random()*.2));s=.5+Math.random()*.35;
  }else{const k=i-NP,u=k/NS,a=Math.random()*6.283;
   y=-.1-u*3.2;const rr=.045+.02*Math.sin(u*18);x=rr*Math.cos(a)+.12*Math.sin(u*2.2);z=rr*Math.sin(a);
   t=.02+.25*u;c.copy(green).multiplyScalar(.7+Math.random()*.3);s=.35}
  pos.set([x,y,z],i*3);col.set([c.r,c.g,c.b],i*3);cell[i]=Math.floor(Math.random()*P.length);T[i]=t;sz[i]=s}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 geo.setAttribute('aCell',new THREE.BufferAttribute(cell,1));
 geo.setAttribute('aT',new THREE.BufferAttribute(T,1));
 geo.setAttribute('aCol',new THREE.BufferAttribute(col,3));
 geo.setAttribute('aSz',new THREE.BufferAttribute(sz,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  uniforms:{uTex:{value:tex},uP:{value:0},uK:{value:300},uTime:{value:0}},
  vertexShader:`attribute float aCell,aT,aSz;attribute vec3 aCol;uniform float uP,uK,uTime;varying float vC,vA;varying vec3 vCol;
  void main(){vec3 p=position;p.y+=.02*sin(uTime+p.x*4.);vec4 m=modelViewMatrix*vec4(p,1.);
  float s=smoothstep(aT,aT+.06,uP);vC=aCell;vCol=aCol;vA=s;
  gl_PointSize=uK*aSz*s*.16/(-m.z);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform sampler2D uTex;varying float vC;varying float vA;varying vec3 vCol;
  void main(){float cx=mod(vC,${COLS}.),cy=floor(vC/${COLS}.);
  vec2 uv=(vec2(cx,${ROWS}.-1.-cy)+gl_PointCoord*vec2(1.,-1.)+vec2(0.,1.))/vec2(${COLS}.,${ROWS}.);
  float a=texture2D(uTex,uv).a;if(a<.05||vA<.01)discard;gl_FragColor=vec4(vCol*1.4,a*.9);}`});
 const scene=new THREE.Scene();scene.add(new THREE.Points(geo,mat));
 const cam=new THREE.PerspectiveCamera(50,1,.05,50);
 const cv=$('#rc');
 const rd=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
 rd.setPixelRatio(Math.min(devicePixelRatio,2));
 const rs=()=>{const w=innerWidth,h=innerHeight;rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();mat.uniforms.uK.value=h*rd.getPixelRatio()*.9};
 addEventListener('resize',rs);rs();
 cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointerup',()=>drag=false);
 cv.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-lx)*.008;rx=Math.max(-1.2,Math.min(1.3,rx+(e.clientY-ly)*.006));lx=e.clientX;ly=e.clientY});
 return{mat,cam,rd,scene}
}

function loop(now){
 raf=requestAnimationFrame(loop);
 const el=(now-t0)/1000,p=reduce?1:Math.min(1,el/12),e=1-Math.pow(1-p,2);
 S.mat.uniforms.uP.value=e*1.1;S.mat.uniforms.uTime.value=el;
 $('#rn').textContent=Math.floor(e*TOTAL).toLocaleString('en-US');
 $('#rl').textContent=Math.ceil(e*P.length)+' languages';
 if(p>=1)$('#rmsg').classList.add('on');
 if(!drag&&!reduce)ry+=.004;dist+=(tgt-dist)*.04;
 S.cam.position.set(Math.sin(ry)*Math.cos(rx)*dist,(dive?.7:-.8)+Math.sin(rx)*dist,Math.cos(ry)*Math.cos(rx)*dist);
 S.cam.lookAt(0,dive?.6:-.8,0);S.rd.render(S.scene,S.cam)}

function close(){cancelAnimationFrame(raf);$('#rose').classList.remove('on');document.body.style.overflow=''}

window.openRose=async function(){
 const box=$('#rose');box.classList.add('on');document.body.style.overflow='hidden';
 $('#rmsg').classList.remove('on');dive=false;tgt=dist=6.2;$('#rdive').textContent='Dive into the petals';
 try{await loadThree();if(!S)S=build()}
 catch(e){$('#rl').textContent='Could not load the 3D rose (check your connection)';$('#rmsg').classList.add('on');return}
 t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};

document.addEventListener('DOMContentLoaded',()=>{
 $('#rclose').onclick=close;
 $('#rdive').onclick=()=>{dive=!dive;tgt=dive?1.7:6.2;$('#rdive').textContent=dive?'Pull back':'Dive into the petals'};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#rose').classList.contains('on'))close()});
});
})();