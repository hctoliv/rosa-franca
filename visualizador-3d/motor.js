// Motor do visualizador 3D Rosa França: cena, materiais, peças de marcenaria e interface.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';

export function iniciar(P){
const wrap=document.getElementById('cena');
const movel=matchMedia('(max-width:860px),(pointer:coarse)').matches;
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
const DPR=Math.min(devicePixelRatio,movel?1.5:1.75);
renderer.setPixelRatio(DPR);
renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=P.exposicao||.95;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
wrap.prepend(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#E1DCD2');
const pmrem=new THREE.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=.45;
const camera=new THREE.PerspectiveCamera(42,1,0.05,60);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=.3;controls.maxDistance=P.distMax||8;controls.minPolarAngle=.35;controls.maxPolarAngle=1.85;controls.zoomToCursor=false;
controls.minAzimuthAngle=(P.az||[-1.35,1.35])[0];controls.maxAzimuthAngle=(P.az||[-1.35,1.35])[1];

const ANI=Math.min(8,renderer.capabilities.getMaxAnisotropy());
let sujo=true;const pedir=()=>{sujo=true};const bake=()=>{renderer.shadowMap.needsUpdate=true};

// ---------- texturas ----------
const man=new THREE.LoadingManager();const ld=document.getElementById('load');
man.onProgress=(u,i,n)=>{if(ld)ld.textContent=`Carregando acabamentos ${Math.round(i/n*100)}%`};
man.onLoad=()=>{ld&&ld.remove();bake();pedir()};
const TL=new THREE.TextureLoader(man);const cache={};
const tex=(f,cor=true)=>{if(cache[f])return cache[f];const t=TL.load('tex/'+f,pedir);if(cor)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANI;return cache[f]=t};
let seed=7;const rnd=(a,b)=>{seed=(seed*16807)%2147483647;return a+(seed/2147483647)*(b-a)};
function tela(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
const tSom=new THREE.CanvasTexture(tela(16,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.35,'rgba(0,0,0,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}));
const tRad=new THREE.CanvasTexture(tela(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(.6,'rgba(0,0,0,.15)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}));

// ---------- materiais ----------
const std=o=>new THREE.MeshStandardMaterial(o);
const phys=o=>new THREE.MeshPhysicalMaterial(o);
const B=(f)=>tex(f,false);
const M={
  laca:std({color:P.laca||'#7d9a7f',roughness:P.lacaRough||.45,envMapIntensity:.8}),
  laca2:std({color:P.laca2||'#ece6da',roughness:.4}),
  mad:std({map:tex('madeira.webp'),bumpMap:B('madeira-relevo.webp'),bumpScale:.6,roughnessMap:B('madeira-relevo.webp'),color:P.madeira||'#dba97b',roughness:.75}),
  madP:std({map:tex('madeira.webp'),bumpMap:B('madeira-relevo.webp'),bumpScale:.6,color:P.madeira2||P.madeira||'#e2ae80',roughness:.7}),
  creme:std({color:'#ece6da',roughness:.38}),
  branco:std({color:'#f4f2ee',roughness:.55}),
  dentro:std({color:'#e7e2d9',roughness:.8}),
  marm:phys({map:tex('marmore.webp'),roughness:.22,clearcoat:.6,clearcoatRoughness:.12}),
  marmBege:phys({map:tex('marmore-bege.webp'),roughness:.2,clearcoat:.5,clearcoatRoughness:.12}),
  granito:phys({map:tex('granito.webp'),color:P.granito||'#ffffff',roughness:.3,clearcoat:.5,clearcoatRoughness:.15}),
  quartzo:phys({color:'#f3f1ec',roughness:.25,clearcoat:.5,clearcoatRoughness:.15}),
  parede:std({color:P.parede||'#ebe6de',roughness:.95,bumpMap:B('parede-relevo.webp'),bumpScale:.15}),
  parede2:std({color:P.parede2||P.parede||'#ebe6de',roughness:.95,bumpMap:B('parede-relevo.webp'),bumpScale:.4}),
  piso:P.piso==='porcelanato'?std({map:tex('porcelanato.webp'),bumpMap:B('porcelanato-relevo.webp'),bumpScale:.3,roughness:.28,color:P.pisoCor||'#ffffff'}):std({map:tex('piso.webp'),bumpMap:B('piso-relevo.webp'),bumpScale:.35,roughness:.5,color:P.pisoCor||'#f4efe9'}),
  palhinha:std({map:tex('palhinha.webp'),bumpMap:B('palhinha-relevo.webp'),bumpScale:1,roughness:.8}),
  inox:std({color:'#aeb2b6',metalness:.9,roughness:.34,envMapIntensity:.8}),
  inoxEsc:std({color:'#7d8085',metalness:.9,roughness:.42}),
  dourado:std({color:'#c9a45c',metalness:.9,roughness:.3}),
  preto:std({color:'#0d0d0f',metalness:.1,roughness:.06}),
  pretoFosco:std({color:'#19191b',roughness:.55}),
  vidro:std({color:'#e4eeeb',transparent:true,opacity:.18,roughness:.03,metalness:.1,depthWrite:false}),
  espelho:std({color:'#dfe6e6',metalness:1,roughness:.04,envMapIntensity:1.2}),
  led:new THREE.MeshBasicMaterial({color:'#fff1d6'}),
  verde:std({color:'#4f7d3c',roughness:.8}),
  verde2:std({color:'#2f5a2a',roughness:.8}),
  terra:std({color:'#5b4636',roughness:.9}),
  couro:std({color:P.couro||'#8a5a3c',roughness:.62,bumpMap:B('tecido-relevo.webp'),bumpScale:.5}),
  tecido:(c)=>std({color:c,roughness:.95,bumpMap:B('tecido-relevo.webp'),bumpScale:.8}),
};
const TILE=new Map([[M.mad,[.7,1.4]],[M.madP,[.7,1.4]],[M.marm,[3.2,1.6]],[M.marmBege,[2.4,1.2]],[M.granito,[.6,.6]],[M.piso,[P.piso==='porcelanato'?1.8:2.4,P.piso==='porcelanato'?1.8:2.4]],[M.parede,[1.2,1.2]],[M.parede2,[1.2,1.2]],[M.palhinha,[.12,.12]]]);
if(P.marmOffset!=null)M.marm.map.offset.x=P.marmOffset;
let raiz=scene;function em(g,fn){const r=raiz;raiz=g;g.updateMatrixWorld(true);fn();raiz=r}
function uvMundo(geo,ox,oy,oz,su,sv){const p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i)+ox,y=p.getY(i)+oy,z=p.getZ(i)+oz,ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let u,v;if(ay>=ax&&ay>=az){u=x;v=z}else if(ax>=az){u=z;v=y}else{u=x;v=y}uv.setXY(i,u/su,v/sv)}uv.needsUpdate=true}
const sombra=m=>{m.castShadow=m.receiveShadow=true;return m};
const mesh=(g,m,par=raiz)=>{const o=sombra(new THREE.Mesh(g,m));par.add(o);return o};
function bx(x0,x1,y0,y1,z0,z1,mat,par=raiz,r=0){const w=x1-x0,h=y1-y0,d=z1-z0;const geo=r&&Math.min(w,h,d)>2.2*r?new RoundedBoxGeometry(w,h,d,2,r):new THREE.BoxGeometry(w,h,d);const t=TILE.get(mat);const cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(z0+z1)/2;if(t){const q=new THREE.Vector3(cx,cy,cz);if(par!==scene){par.updateMatrixWorld(true);q.applyMatrix4(par.matrixWorld)}uvMundo(geo,q.x,q.y,q.z,t[0],t[1])}const m=sombra(new THREE.Mesh(geo,mat));m.position.set(cx,cy,cz);par.add(m);return m}
function cil(r,h,mat,x,y,z,par=raiz,seg=32,r2){const m=sombra(new THREE.Mesh(new THREE.CylinderGeometry(r,r2??r,h,seg),mat));m.position.set(x,y,z);par.add(m);return m}
function grupo(x=0,y=0,z=0,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;raiz.add(g);return g}
function plano(w,h,mat,x,y,z,rx=0,ry=0,par=raiz){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;par.add(m);return m}

// ---------- sala: cômodo fechado ----------
// paredes de um lado só: de dentro aparecem, de fora somem (vista em corte, tipo maquete)
const S=Object.assign({x0:-1,x1:5,prof:5,h:2.7,rodape:true,teto:true,frente:true,esq:true,dir:true},P.sala||{});
const AB=P.aberturas||[];
{const g=new THREE.PlaneGeometry(S.x1-S.x0,S.prof);g.rotateX(-Math.PI/2);const cx=(S.x0+S.x1)/2,cz=S.prof/2;const t=TILE.get(M.piso);uvMundo(g,cx,0,cz,t[0],t[1]);const c=new THREE.Mesh(g,M.piso);c.position.set(cx,-.004,cz);c.receiveShadow=true;scene.add(c);
 // laje por baixo (vista de fora)
 const l=new THREE.Mesh(new THREE.BoxGeometry(S.x1-S.x0+.3,.25,S.prof+.3),std({color:'#d9d4cc',roughness:.9}));l.position.set(cx,-.13,cz);scene.add(l)}
const LADOS={fundo:{rot:0,pos:[0,0,0],u:(a,b)=>[a,b],L:[S.x0,S.x1]},frente:{rot:Math.PI,pos:[0,0,S.prof],u:(a,b)=>[-b,-a],L:[-S.x1,-S.x0]},esq:{rot:Math.PI/2,pos:[S.x0,0,0],u:(a,b)=>[-b,-a],L:[-S.prof,0]},dir:{rot:-Math.PI/2,pos:[S.x1,0,0],u:(a,b)=>[a,b],L:[0,S.prof]}};
const paredesM=[];
function paredeCheia(lado,mat){const D=LADOS[lado];const sh=new THREE.Shape();sh.moveTo(D.L[0],0);sh.lineTo(D.L[1],0);sh.lineTo(D.L[1],S.h);sh.lineTo(D.L[0],S.h);sh.lineTo(D.L[0],0);
  AB.filter(o=>o.parede===lado&&o.tipo!=='porta').forEach(o=>{const[u0,u1]=D.u(o.a,o.b);const y0=o.y0??(o.tipo==='janela'?.95:0),y1=o.y1??2.2;const hp=new THREE.Path();hp.moveTo(u0,y0);hp.lineTo(u0,y1);hp.lineTo(u1,y1);hp.lineTo(u1,y0);hp.lineTo(u0,y0);sh.holes.push(hp)});
  const g=new THREE.ShapeGeometry(sh);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/1.2,uv.getY(i)/1.2);
  const m=new THREE.Mesh(g,mat);m.position.set(...D.pos);m.rotation.y=D.rot;m.receiveShadow=true;m.castShadow=true;scene.add(m);paredesM.push(m);return m}
const matLado=l=>S[l+'Mat']?M[S[l+'Mat']]:M.parede;
['fundo','frente','esq','dir'].forEach(l=>{if(S[l]!==false)paredeCheia(l,matLado(l))});
[M.parede,M.parede2,M.laca,M.marmBege].forEach(m=>m.shadowSide=THREE.DoubleSide);
if(S.teto){const g=new THREE.PlaneGeometry(S.x1-S.x0,S.prof);const m=new THREE.Mesh(g,std({color:'#f6f4f0',roughness:.9,shadowSide:THREE.DoubleSide}));m.rotation.x=Math.PI/2;m.position.set((S.x0+S.x1)/2,S.h,S.prof/2);m.castShadow=true;m.receiveShadow=true;scene.add(m);paredesM.push(m)}
// rodapé em todas as paredes (pula portas)
if(S.rodape){const RL=Array.isArray(S.rodape)?S.rodape:['fundo','frente','esq','dir'];const rm=S.rodapeMat?M[S.rodapeMat]:M.branco;const corta=(lado,a,b)=>{let seg=[[a,b]];AB.filter(o=>o.parede===lado&&(o.tipo==='porta'||(o.y0??(o.tipo==='janela'?.95:0))<.08)).forEach(o=>{seg=seg.flatMap(([p,q])=>o.b<=p||o.a>=q?[[p,q]]:[[p,o.a],[o.b,q]].filter(r=>r[1]-r[0]>.01))});return seg};
  if(S.fundo!==false&&RL.includes('fundo'))corta('fundo',S.x0,S.x1).forEach(([p,q])=>bx(p,q,0,.07,0,.012,rm));
  if(S.frente!==false&&RL.includes('frente'))corta('frente',S.x0,S.x1).forEach(([p,q])=>bx(p,q,0,.07,S.prof-.012,S.prof,rm));
  if(S.esq!==false&&RL.includes('esq'))corta('esq',0,S.prof).forEach(([p,q])=>bx(S.x0,S.x0+.012,0,.07,p,q,rm));
  if(S.dir!==false&&RL.includes('dir'))corta('dir',0,S.prof).forEach(([p,q])=>bx(S.x1-.012,S.x1,0,.07,p,q,rm))}
// ---------- peças de marcenaria ----------
const anim=[];const R=.0035,F=.0025,ANG=1.5;
function caixa(x0,x1,y0,y1,z0,z1,prat=[],o={}){const e=.018,L=o.lado||M.laca;bx(x0,x0+e,y0,y1,z0,z1,L);bx(x1-e,x1,y0,y1,z0,z1,L);bx(x0,x1,y0,y0+e,z0,z1,o.base||M.dentro);if(o.topo!==false)bx(x0,x1,y1-e,y1,z0,z1,o.topoMat||M.dentro);if(o.fundo!==false)bx(x0,x1,y0,y1,z0,z0+.01,o.fundoMat||M.dentro);(o.div||[]).forEach(x=>bx(x-e/2,x+e/2,y0+e,y1-e,z0+.01,z1,o.divMat||M.dentro));prat.forEach(y=>bx(x0+e,x1-e,y,y+.018,z0+.01,z1-.02,o.pratMat||M.dentro,raiz,.002))}
function porta(x0,x1,y0,y1,z,mat,o={}){const p=new THREE.Group(),L=o.hinge==='r'?x1:x0;const py=o.basc?y1:o.queda?y0:0;p.position.set(L,py,z);raiz.add(p);const a=x0-L+F,b=x1-L-F,dy=-py;y0+=dy;y1+=dy;
  if(o.vidro){const f=.04;[[a,a+f,y0,y1],[b-f,b,y0,y1],[a,b,y0,y0+f],[a,b,y1-f,y1]].forEach(r=>bx(r[0],r[1],r[2]+F,r[3]-F,0,.02,mat,p,R));const g=new THREE.Mesh(new THREE.PlaneGeometry(b-a-2*f,y1-y0-2*f),M.vidro);g.position.set((a+b)/2,(y0+y1)/2,.01);p.add(g)}
  else if(o.shaker||o.palhinha){const f=o.moldura||.06;bx(a+.01,b-.01,y0+.01,y1-.01,0,.01,o.palhinha?M.palhinha:mat,p);[[a,a+f,y0+F,y1-F],[b-f,b,y0+F,y1-F],[a+f,b-f,y0+F,y0+f],[a+f,b-f,y1-f,y1-F]].forEach(r=>bx(r[0],r[1],r[2],r[3],0,.02,mat,p,R))}
  else bx(a,b,y0+F,y1-F,0,.018,mat,p,R);
  if(o.cava)bx(a,b,y1-.032,y1-F,.018,.03,M.mad,p,.002);
  if(o.cavaV){const xx=o.hinge==='r'?a:b;bx(o.hinge==='r'?xx:xx-.03,o.hinge==='r'?xx+.03:xx,y0+.02,y1-.02,.018,.03,M.mad,p,.002)}
  if(o.bola){const bxp=o.bolaX!=null?a+o.bolaX:(o.hinge==='r'?a+.05:b-.05),byp=o.bolaY!=null?y0+o.bolaY:(o.basc?y0+.06:(y0+y1)/2);const k=mesh(new THREE.SphereGeometry(o.bolaR||.016,20,14),o.bolaMat||M.pretoFosco,p);k.position.set(bxp,byp,.036);}
  if(o.puxV){const xx=o.hinge==='r'?a+.04:b-.04;bx(xx-.006,xx+.006,o.puxV[0]+dy,o.puxV[1]+dy,.03,.042,o.puxMat||M.inox,p,.004);bx(xx-.004,xx+.004,o.puxV[0]+dy+.02,o.puxV[0]+dy+.03,.018,.03,o.puxMat||M.inox,p);bx(xx-.004,xx+.004,o.puxV[1]+dy-.03,o.puxV[1]+dy-.02,.018,.03,o.puxMat||M.inox,p)}
  if(o.concha){const k=mesh(new THREE.SphereGeometry(.03,20,10,0,Math.PI*2,0,Math.PI/2),o.conchaMat||M.inoxEsc,p);k.scale.set(1,.5,.5);k.rotation.x=Math.PI;k.position.set((a+b)/2,y1-.05,.022)}
  anim.push(o.queda?{o:p,eixo:'x',v:Math.PI/2}:o.basc?{o:p,eixo:'x',v:o.cima?1.3:-1.3}:{o:p,eixo:'y',v:(o.hinge==='r'?1:-1)*(o.ang||ANG)});return p}
function gaveta(x0,x1,y0,y1,z,o={}){const p=new THREE.Group();p.position.z=z;raiz.add(p);const mat=o.mat||(P.semLaca?M.mad:M.laca);
  if(o.palhinha){const f=.05;bx(x0+F+.01,x1-F-.01,y0+F+.01,y1-F-.01,0,.01,M.palhinha,p);[[x0+F,x0+f,y0+F,y1-F],[x1-f,x1-F,y0+F,y1-F],[x0+f,x1-f,y0+F,y0+f],[x0+f,x1-f,y1-f,y1-F]].forEach(r=>bx(r[0],r[1],r[2],r[3],0,.02,mat,p,R))}
  else bx(x0+F,x1-F,y0+F,y1-F,0,.018,mat,p,R);
  if(o.cava!==false&&!o.bola&&!o.palhinha&&!o.semPux)bx(x0+F,x1-F,y1-.032,y1-F,.018,.03,M.mad,p,.002);
  if(o.bola){const k=mesh(new THREE.SphereGeometry(o.bolaR||.016,20,14),o.bolaMat||M.mad,p);k.position.set((x0+x1)/2,(y0+y1)/2,.036)}
  const fd=o.prof||.45,e=.012,yt=o.topoCx||y1-.06;bx(x0+.03,x0+.03+e,y0+.03,yt,-fd,0,M.dentro,p);bx(x1-.03-e,x1-.03,y0+.03,yt,-fd,0,M.dentro,p);bx(x0+.03,x1-.03,y0+.03,y0+.03+e,-fd,0,M.dentro,p);bx(x0+.03,x1-.03,y0+.03,yt,-fd,-fd+e,M.dentro,p);anim.push({o:p,eixo:'z',v:o.abre||.38,z0:z});return p}
// fileira de portas iguais entre x0 e x1
function portas(x0,x1,n,y0,y1,z,mat,o={}){const w=(x1-x0)/n;for(let i=0;i<n;i++)porta(x0+i*w,x0+(i+1)*w,y0,y1,z,mat,Object.assign({hinge:o.alterna?(i%2?'r':'l'):(o.hinge||'l')},o))}
function led(x0,x1,y,z,luz=0){bx(x0,x1,y-.004,y,z-.015,z,M.led);if(luz){const l=new THREE.RectAreaLight('#ffd8a0',luz,x1-x0,.03);l.position.set((x0+x1)/2,y-.01,z-.03);l.rotation.x=-Math.PI/2;raiz.add(l)}}
function ledV(x,y0,y1,z){bx(x-.006,x+.006,y0,y1,z,z+.004,M.led)}
function contato(x0,x1,z0,prof=.35){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,prof),new THREE.MeshBasicMaterial({map:tSom,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,-.002,z0+prof/2);m.renderOrder=1;raiz.add(m)}
function sombraRed(x,z,r){const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:tRad,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,-.001,z);m.renderOrder=1;raiz.add(m)}
function ripado(x0,x1,y0,y1,z,mat,ripa=.03,vao=.015,prof=.02){bx(x0,x1,y0,y1,z,z+.006,M.pretoFosco);for(let x=x0;x+ripa<=x1+1e-6;x+=ripa+vao)bx(x,x+ripa,y0,y1,z+.006,z+.006+prof,mat,raiz,.002)}
// bancada com recorte opcional de cuba [sx0,sx1,sz0,sz1]
function bancada(x0,x1,z0,z1,y,mat,cuba,esp=.03,raio=.004){const y0=y-esp;if(!cuba){bx(x0,x1,y0,y,z0,z1,mat,raiz,raio);return}const[a,b,c,d]=cuba;bx(x0,a,y0,y,z0,z1,mat);bx(b,x1,y0,y,z0,z1,mat);bx(a,b,y0,y,z0,c,mat);bx(a,b,y0,y,d,z1,mat);const fu=y-.2,ce=.012,cub=std({color:'#2c2f33',metalness:.3,roughness:.45,envMapIntensity:.4});bx(a,b,fu,fu+ce,c,d,cub);bx(a,a+ce,fu,y0,c,d,cub);bx(b-ce,b,fu,y0,c,d,cub);bx(a,b,fu,y0,c,c+ce,cub);bx(a,b,fu,y0,d-ce,d,cub);cil(.025,.004,M.inoxEsc,(a+b)/2,fu+ce+.002,(c+d)/2,raiz,24)}

// ---------- objetos ----------
function torneira(x,y,z,mat=M.inox,gourmet=true){cil(.022,.06,mat,x,y+.03,z);cil(.011,.32,mat,x,y+.22,z,raiz,20);const cv=new THREE.CatmullRomCurve3([[x,y+.38,z],[x,y+.46,z+.02],[x,y+.47,z+.09],[x,y+.42,z+.16],[x,y+.32,z+.18]].map(p=>new THREE.Vector3(...p)));mesh(new THREE.TubeGeometry(cv,40,.011,14),mat);cil(.016,.07,mat,x,y+.29,z+.18,raiz,20);if(gourmet)for(let i=0;i<10;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.0145,.003,6,18),mat);t.rotation.x=Math.PI/2;t.position.set(x,y+.24+i*.013,z);raiz.add(t)}}
function torneiraParede(x,y,z,mat=M.inox){cil(.015,.05,mat,x,y,z+.025,raiz,16).rotation.x=Math.PI/2;cil(.01,.18,mat,x,y-.01,z+.12,raiz,16).rotation.x=Math.PI/2}
function bica(x,y,z,mat=M.inox){cil(.018,.03,mat,x,y+.015,z);const cv=new THREE.CatmullRomCurve3([[x,y,z],[x,y+.22,z],[x,y+.26,z+.04],[x,y+.24,z+.1],[x,y+.2,z+.11]].map(p=>new THREE.Vector3(...p)));mesh(new THREE.TubeGeometry(cv,30,.009,12),mat);cil(.006,.05,mat,x+.025,y+.2,z,raiz,10).rotation.z=Math.PI/2}
function cooktop(x0,x1,y,z0,z1,gas=false){bx(x0,x1,y,y+.006,z0,z1,M.preto,raiz,.002);const cx=[x0+(x1-x0)*.25,x0+(x1-x0)*.75],cz=[z0+(z1-z0)*.27,z0+(z1-z0)*.73];cx.forEach(x=>cz.forEach(z=>{if(gas){cil(.045,.02,M.pretoFosco,x,y+.016,z,raiz,20);for(let k=0;k<4;k++){const r=bx(x-.06,x+.06,y+.026,y+.032,z-.004,z+.004,M.pretoFosco);r.rotation.y=k*Math.PI/4}}else{const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.002,6,48),std({color:'#3b3b3e',roughness:.4}));t.rotation.x=Math.PI/2;t.position.set(x,y+.007,z);raiz.add(t)}}))}
function forno(x0,x1,y0,y1,z,inox=false){bx(x0,x1,y0,y1,z-.04,z+.012,inox?M.inox:M.preto,raiz,.004);bx(x0+.03,x1-.03,y0+.05,y1-.12,z+.012,z+.014,M.preto);const yh=y1-.06;cil(.009,(x1-x0)-.1,M.inox,(x0+x1)/2,yh,z+.04,raiz,16).rotation.z=Math.PI/2;[x0+.05,x1-.05].forEach(x=>cil(.006,.03,M.inox,x,yh,z+.026,raiz,8).rotation.x=Math.PI/2);if(inox)bx(x0+.03,x1-.03,y1-.05,y1-.01,z+.012,z+.016,M.preto)}
function microondas(x0,x1,y0,y1,z){bx(x0,x1,y0,y1,z-.04,z+.012,M.preto,raiz,.004);bx(x0+.03,x0+(x1-x0)*.62,y0+.04,y1-.04,z+.012,z+.014,std({color:'#2b2d30',metalness:.6,roughness:.25}));bx(x1-.09,x1-.03,y0+.05,y1-.05,z+.012,z+.013,M.pretoFosco)}
function geladeira(x0,x1,z0,z1,h=1.85){bx(x0,x1,.02,h,z0,z1-.03,M.inox,raiz,.01);bx(x0+.005,x1-.005,h*.62,h-.01,z1-.03,z1,M.inox,raiz,.008);bx(x0+.005,x1-.005,.03,h*.62-.008,z1-.03,z1,M.inox,raiz,.008);[[h*.68,h*.95],[h*.3,h*.58]].forEach(([a,b])=>{bx(x0+.03,x0+.045,a,b,z1,z1+.035,M.inoxEsc,raiz,.005)});bx(x0+.08,x0+.16,h*.78,h*.86,z1,z1+.002,M.preto)}
function panela(x,y,z,cor='#e0541f',r=.11){const m=std({color:cor,roughness:.3,side:THREE.DoubleSide});mesh(new THREE.LatheGeometry([[0,0],[r-.005,0],[r,.01],[r,.1],[r+.004,.104],[r+.004,.108]].map(p=>new THREE.Vector2(p[0],p[1])),40),m).position.set(x,y,z);mesh(new THREE.LatheGeometry([[.001,.042],[.03,.04],[r*.6,.03],[r*.9,.016],[r+.007,.004],[r+.008,-.003],[r,-.004]].map(p=>new THREE.Vector2(p[0],p[1])),48),m).position.set(x,y+.11,z);cil(.018,.022,M.pretoFosco,x,y+.162,z,raiz,20)}
function vaso(x,y,z,o={}){const r=o.r||.05,h=o.h||.1;cil(r,h,o.mat||M.pretoFosco,x,y+h/2,z,raiz,24,r*.85);const n=o.n||10;for(let i=0;i<n;i++){const s=mesh(new THREE.IcosahedronGeometry(rnd(.025,.045)*(o.esc||1),2),o.flores&&i%3===0?std({color:o.flores,roughness:.8}):(i%2?M.verde:M.verde2));s.position.set(x+rnd(-1,1)*r*1.6,y+h+rnd(.03,.15)*(o.esc||1),z+rnd(-1,1)*r*1.3)}}
function planta(x,z,esc=1,y=0){cil(.13*esc,.32*esc,std({color:'#e9e4dc',roughness:.7}),x,y+.16*esc,z,raiz,24,.1*esc);for(let i=0;i<14;i++){const f=mesh(new THREE.SphereGeometry(.09*esc,10,6),i%2?M.verde:M.verde2);f.scale.set(1,.35,.6);f.position.set(x+rnd(-.2,.2)*esc,y+(.4+rnd(0,.5))*esc,z+rnd(-.15,.15)*esc);f.rotation.set(rnd(-.6,.6),rnd(0,6),rnd(-.6,.6))}}
function pendente(x,y,z,n=6){cil(.06,.08,std({color:'#e9e4dc',roughness:.7}),x,y+.04,z,raiz,20,.05);for(let i=0;i<n;i++){let yy=y+.06,xx=x+rnd(-.05,.05);const L=rnd(4,9)|0;for(let k=0;k<L;k++){const f=mesh(new THREE.SphereGeometry(.022,8,6),k%2?M.verde:M.verde2);f.scale.set(1,.5,1);f.position.set(xx+rnd(-.02,.02),yy-k*.035,z+rnd(-.04,.04)+.03)}}}
function livros(x0,y,z,n,o={}){const cores=o.cores||['#6b5a4a','#c8b9a1','#2f3a3f','#a37b5c','#e4ddd0','#55624f','#8a3f2f'];let x=x0;for(let i=0;i<n;i++){const w=rnd(.018,.035),h=(o.h||.22)*rnd(.8,1);bx(x,x+w,y,y+h,z-.08,z+.08,std({color:cores[i%cores.length],roughness:.8}));x+=w+.002}return x}
function livrosDeitados(x,y,z,n=3){for(let i=0;i<n;i++)bx(x-.11+rnd(-.01,.01),x+.11,y+i*.025,y+i*.025+.024,z-.08,z+.08,std({color:['#e4ddd0','#2f3a3f','#a37b5c'][i%3],roughness:.8}))}
function quadro(x,y,z,w,h,arte,o={}){const g=grupo(x,y,z,o.ry||0);bx(-w/2,w/2,-h/2,h/2,0,.025,o.moldura||M.pretoFosco,g,.003);const c=tela(256,Math.round(256*h/w),arte);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(w-.04,h-.04),std({map:t,roughness:.7}));p.position.z=.026;g.add(p);return g}
const artes={abstrata:(g,w,h)=>{g.fillStyle='#efe9df';g.fillRect(0,0,w,h);[['#c9a36a',.3,.35,.25],['#2f3a3f',.65,.55,.2],['#b85c38',.45,.75,.15]].forEach(([c,x,y,r])=>{g.fillStyle=c;g.beginPath();g.arc(x*w,y*h,r*w,0,7);g.fill()})},
  folhas:(g,w,h)=>{g.fillStyle='#e8efe6';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=i%2?'#2f5a2a':'#4f7d3c';g.beginPath();g.ellipse(rnd(.1,.9)*w,rnd(.1,.9)*h,rnd(.08,.2)*w,rnd(.03,.07)*w,rnd(0,3),0,7);g.fill()}},
  foto:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#d9c7ae');gr.addColorStop(1,'#8b6f55');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#4a3a2e';g.fillRect(w*.3,h*.35,w*.4,h*.5)},
  pessoa:(g,w,h)=>{g.fillStyle='#d8c19b';g.fillRect(0,0,w,h);g.fillStyle='#3a2a20';g.beginPath();g.arc(w*.5,h*.28,w*.12,0,7);g.fill();g.fillStyle='#e8e2d6';g.fillRect(w*.3,h*.42,w*.4,h*.5);g.strokeStyle='#5a6f9a';g.lineWidth=4;for(let i=0;i<6;i++){g.beginPath();g.moveTo(w*.3,h*(.45+i*.08));g.lineTo(w*.7,h*(.45+i*.08));g.stroke()}},
  cartaz:(g,w,h)=>{g.fillStyle='#1d5e78';g.fillRect(0,0,w,h);g.fillStyle='#f0e6c8';g.font=`bold ${w*.12}px sans-serif`;g.fillText('SÃO PAULO',w*.08,h*.92);for(let i=0;i<7;i++){g.fillStyle=i%2?'#2f6a3a':'#4f8d4c';g.beginPath();g.ellipse(rnd(.1,.9)*w,rnd(.15,.75)*h,w*.18,w*.06,rnd(0,3),0,7);g.fill()}g.fillStyle='#c8412f';g.beginPath();g.ellipse(w*.55,h*.45,w*.08,w*.15,.3,0,7);g.fill()}};
function almofada(x,y,z,w,h,d,cor,ry=0,rx=0){const m=mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*.35),typeof cor==='string'?M.tecido(cor):cor);m.position.set(x,y,z);m.rotation.set(rx,ry,0);return m}
function sofa(x,z,w,o={}){const d=o.d||.95,c=M.tecido(o.cor||'#8b857d'),g=grupo(x,0,z,o.ry||0);const a=-w/2,b=w/2;bx(a,b,.08,.42,-d/2,d/2,c,g,.03);bx(a,b,.42,.85,-d/2,-d/2+.22,c,g,.05);bx(a,a+.16,.42,.66,-d/2,d/2,c,g,.05);bx(b-.16,b,.42,.66,-d/2,d/2,c,g,.05);const n=o.lug||2;const sw=(w-.32)/n;for(let i=0;i<n;i++){const s=mesh(new RoundedBoxGeometry(sw-.01,.14,d-.26,3,.05),c,g);s.position.set(a+.16+sw*(i+.5),.49,.1);const k=mesh(new RoundedBoxGeometry(sw-.02,.42,.18,3,.07),c,g);k.position.set(a+.16+sw*(i+.5),.74,-d/2+.3);k.rotation.x=-.18}[a+.05,b-.05].forEach(xx=>[-d/2+.05,d/2-.05].forEach(zz=>cil(.015,.08,M.pretoFosco,xx,.04,zz,g,8)));if(o.almofadas!==false){almofadaG(g,a+.38,.72,-d/2+.42,o.alm||'#c9c3b8',.35);almofadaG(g,b-.38,.72,-d/2+.42,o.alm||'#c9c3b8',-.35)}sombraRed(x,z,w*.62);return g}
function almofadaG(g,x,y,z,cor,rz){const m=mesh(new RoundedBoxGeometry(.42,.42,.12,3,.05),M.tecido(cor),g);m.position.set(x,y,z);m.rotation.set(-.25,0,rz);return m}
function sofaCurvo(cx,cz,r,a0,a1,o={}){const c=M.tecido(o.cor||'#ece6da'),n=10,da=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+da*(i+.5),g=grupo(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r,-a+Math.PI/2);const L=r*Math.abs(da)*1.08;bx(-L/2,L/2,.06,.42,-.4,.4,c,g,.03);bx(-L/2,L/2,.42,.78,-.4,-.2,c,g,.04);if(i%2===0){const k=mesh(new RoundedBoxGeometry(.42,.36,.14,3,.06),M.tecido(o.alm||'#f2eee6'),g);k.position.set(0,.6,-.12);k.rotation.x=-.2}}sombraRed(cx+Math.cos((a0+a1)/2)*r,cz+Math.sin((a0+a1)/2)*r,r)}
function xadrez(c1='#e9e1d3',c2='#2b2724'){const t=new THREE.CanvasTexture(tela(256,256,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.stroke();g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke()}}));t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return std({map:t,roughness:.95,bumpMap:B('tecido-relevo.webp'),bumpScale:.6})}
function cama(x,z,w,l,o={}){const g=grupo(x,0,z,o.ry||0);const a=-w/2,b=w/2;bx(a,b,.05,.3,0,l,M.tecido(o.base||'#d8d0c4'),g,.02);bx(a+.02,b-.02,.3,.52,.02,l-.02,M.tecido('#f4f1ea'),g,.05);const ed=o.edredom||xadrez();const e=bx(a-.03,b+.03,.4,.56,.45,l+.03,ed,g,.06);if(o.peseira){bx(a-.035,b+.035,.5,.575,l*.62,l*.82,M.tecido(o.peseira),g,.03)}const np=w>1.2?2:1;for(let i=0;i<np;i++){const px=np===1?0:(i?w/4:-w/4);const p1=mesh(new RoundedBoxGeometry(w/np-.1,.3,.14,3,.06),M.tecido(o.trav||'#3c3936'),g);p1.position.set(px,.7,.12);p1.rotation.x=-.25;const p2=mesh(new RoundedBoxGeometry(w/np-.18,.26,.12,3,.05),o.xad||xadrez('#efe9df','#2b2724'),g);p2.position.set(px,.66,.24);p2.rotation.x=-.25;const p3=mesh(new RoundedBoxGeometry(.36,.26,.1,3,.05),M.tecido(o.trav||'#3c3936'),g);p3.position.set(px,.62,.34);p3.rotation.x=-.2}sombraRed(x,z+l/2,Math.max(w,l)*.6);return g}
function tv(x,y,z,w,o={}){const h=w*.57;const g=grupo(x,y,z,o.ry||0);bx(-w/2,w/2,0,h,-.03,0,M.preto,g,.004);bx(-w/2+.005,w/2-.005,.005,h-.005,0,.001,std({color:'#06070a',roughness:.05,metalness:.3}),g);if(o.pe){cil(.02,y,M.pretoFosco,0,-y/2,-.06,g,12);bx(-.18,.18,-y,-y+.02,-.2,.1,M.pretoFosco,g)}return g}
function cadeiraEsc(x,z,ry=0,o={}){const g=grupo(x,0,z,ry);const cor=o.cor||'#1e1e20',mat=o.couro?std({color:cor,roughness:.4}):M.tecido(cor);for(let k=0;k<5;k++){const a=k*Math.PI*2/5;const p=bx(-.012,.012,.05,.07,0,.3,M.pretoFosco,g);p.position.set(Math.sin(a)*.15,.06,Math.cos(a)*.15);p.rotation.y=a;const rd=cil(.025,.03,M.pretoFosco,Math.sin(a)*.3,.025,Math.cos(a)*.3,g,12);rd.rotation.z=Math.PI/2}cil(.022,.35,o.base||M.inox,0,.25,0,g,16);bx(-.25,.25,.44,.52,-.24,.24,mat,g,.04);const enc=o.alto?.75:.5;const e=bx(-.23,.23,.55,.55+enc,-.03,.03,o.tela?std({color:cor,roughness:.9,transparent:true,opacity:.92}):mat,g,.03);e.position.z=-.26;e.rotation.x=-.12;[-1,1].forEach(s=>{bx(s*.27-.02,s*.27+.02,.52,.68,-.15,.1,M.pretoFosco,g,.01);bx(s*.27-.035,s*.27+.035,.68,.7,-.18,.12,M.pretoFosco,g,.01)});sombraRed(x,z,.4);return g}
function cadeira(x,z,ry=0,o={}){const g=grupo(x,0,z,ry);const m=o.mat||M.madP;[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([a,b])=>cil(.015,.45,m,a,.225,b,g,10));bx(-.23,.23,.45,.48,-.23,.23,o.assento||M.tecido('#d9cfc0'),g,.02);bx(-.22,.22,.6,.85,-.24,-.21,m,g,.01);[-.2,.2].forEach(a=>cil(.012,.4,m,a,.65,-.22,g,8));return g}
function tapete(x,z,r,cor='#8f8a84',ret){const m=M.tecido(cor);if(ret){bx(x-ret[0]/2,x+ret[0]/2,0,.008,z-ret[1]/2,z+ret[1]/2,m)}else{cil(r,.008,m,x,.004,z,raiz,64)}}
function cortina(x0,x1,z,h=2.6,cor='#d8cfc2'){const w=x1-x0,g=new THREE.PlaneGeometry(w,h,Math.round(w*40),1);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*28)*.03);g.computeVertexNormals();const m=new THREE.Mesh(g,std({color:cor,roughness:.95,side:THREE.DoubleSide}));m.position.set((x0+x1)/2,h/2+.02,z);m.castShadow=true;m.receiveShadow=true;raiz.add(m);cil(.012,w+.1,M.inoxEsc,(x0+x1)/2,h+.04,z,raiz,10).rotation.z=Math.PI/2}
const tCeu=new THREE.CanvasTexture(tela(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#cfe3f2');gr.addColorStop(.55,'#eaf2f7');gr.addColorStop(.56,'#b9c4b0');gr.addColorStop(1,'#93a088');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=`rgba(${rnd(180,240)|0},${rnd(180,230)|0},${rnd(170,220)|0},.9)`;const bw=rnd(6,18),bh=rnd(10,70);g.fillRect(rnd(0,w),h*.56-bh,bw,bh)}}));tCeu.colorSpace=THREE.SRGBColorSpace;
function janela(x0,x1,y0,y1,z,o={}){const p=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,y1-y0),new THREE.MeshBasicMaterial({map:tCeu}));p.position.set((x0+x1)/2,(y0+y1)/2,z-.01);raiz.add(p);const f=o.caixilho||M.pretoFosco;bx(x0,x1,y0,y0+.04,z-.02,z+.03,f);bx(x0,x1,y1-.04,y1,z-.02,z+.03,f);bx(x0,x0+.04,y0,y1,z-.02,z+.03,f);bx(x1-.04,x1,y0,y1,z-.02,z+.03,f);const n=o.folhas||2;for(let i=1;i<n;i++){const xx=x0+(x1-x0)*i/n;bx(xx-.015,xx+.015,y0,y1,z-.02,z+.02,f)}const l=new THREE.RectAreaLight('#fff6ea',o.luz??2.5,x1-x0,y1-y0);l.position.set((x0+x1)/2,(y0+y1)/2,z+.02);raiz.add(l)}
function janelaLado(x,z0,z1,y0,y1,lado,o={}){const g=grupo(x,0,(z0+z1)/2,lado==='esq'?Math.PI/2:-Math.PI/2);em(g,()=>janela(-(z1-z0)/2,(z1-z0)/2,y0,y1,0,o));return g}
function arCond(x,y,z){bx(x-.42,x+.42,y,y+.29,z,z+.2,std({color:'#f6f6f4',roughness:.4}),raiz,.03);bx(x-.38,x+.38,y+.02,y+.05,z+.2,z+.202,M.dentro)}
function luminariaMesa(x,y,z,ry=0){const g=grupo(x,y,z,ry);cil(.06,.015,M.pretoFosco,0,.008,0,g,20);const h=cil(.006,.4,M.dourado,0,.2,0,g,8);const c=mesh(new THREE.ConeGeometry(.06,.12,20,1,true),std({color:'#1b1b1d',roughness:.5,side:THREE.DoubleSide}),g);c.position.set(.04,.42,0);c.rotation.z=.5;const l=new THREE.PointLight('#ffd49a',.3,1.2,2);l.position.set(.06,.38,0);g.add(l);return g}
function arandela(x,y,z){cil(.03,.2,M.pretoFosco,x,y,z+.06,raiz,16).rotation.x=Math.PI/2;const c=mesh(new THREE.ConeGeometry(.05,.11,20,1,true),std({color:'#1b1b1d',roughness:.5,side:THREE.DoubleSide}));c.position.set(x,y-.04,z+.16)}
function bola(x,y,z,r,cor){const m=mesh(new THREE.SphereGeometry(r,24,16),std({color:cor,roughness:.6}));m.position.set(x,y+r,z);return m}
function caixaDeco(x,y,z,w,h,d,cor){return bx(x-w/2,x+w/2,y,y+h,z-d/2,z+d/2,std({color:cor,roughness:.7}),raiz,.004)}
function cesto(x,y,z,w=.2,h=.13){const m=std({map:tex('palhinha.webp'),color:'#c9a370',roughness:.9});bx(x-w/2,x+w/2,y,y+h,z-.08,z+.08,m,raiz,.01)}
function bicho(x,y,z,cor,esc=1){const c=std({color:cor,roughness:.95});const b=mesh(new THREE.SphereGeometry(.05*esc,16,12),c);b.position.set(x,y+.05*esc,z);b.scale.y=1.1;const h=mesh(new THREE.SphereGeometry(.038*esc,16,12),c);h.position.set(x,y+.13*esc,z+.005);[-1,1].forEach(s=>{const o=mesh(new THREE.SphereGeometry(.015*esc,10,8),c);o.position.set(x+s*.03*esc,y+.165*esc,z)})}
function arco(x,y,z,cor='#e9e1d3'){const t=mesh(new THREE.TorusGeometry(.05,.016,10,24,Math.PI),std({color:cor,roughness:.7}));t.position.set(x,y+.016,z)}
function copos(x,y,z,n=3){const v=phys({color:'#ffffff',transparent:true,opacity:.3,roughness:.04,clearcoat:1});for(let i=0;i<n;i++){mesh(new THREE.LatheGeometry([[0,0],[.025,0],[.006,.01],[.004,.06],[.03,.08],[.035,.13],[.034,.13]].map(p=>new THREE.Vector2(p[0],p[1])),20),v).position.set(x+i*.07,y,z)}}
function cafeteira(x,y,z){bx(x-.07,x+.07,y,y+.26,z-.12,z+.12,std({color:'#f4f4f2',roughness:.3}),raiz,.02);bx(x-.06,x+.06,y+.08,y+.2,z+.12,z+.125,M.preto)}
function purificador(x,y,z){bx(x-.07,x+.07,y,y+.38,z-.15,z+.15,std({color:'#e9eaec',roughness:.3}),raiz,.02);bx(x-.05,x+.05,y+.2,y+.3,z+.15,z+.152,M.preto)}
function ventiladorTeto(x,z,y=2.6){cil(.012,.25,M.inoxEsc,x,y-.125,z,raiz,8);cil(.07,.08,M.inoxEsc,x,y-.28,z,raiz,20);const pm=std({color:'#cfcac2',roughness:.6});for(let k=0;k<3;k++){const g=grupo(x,y-.3,z,k*Math.PI*2/3);bx(.06,.6,-.006,.006,-.07,.07,pm,g,.003)}const lu=cil(.06,.04,std({color:'#f6f1e6',emissive:'#fff1d6',emissiveIntensity:.6}),x,y-.34,z,raiz,20)}

let cidade=null;
// ---------- vista externa (cidade desenhada em canvas, em volta do prédio) ----------
function desenhaCidade(g,w,h){const hz=h*.5;const ceu=g.createLinearGradient(0,0,0,hz);ceu.addColorStop(0,'#6f9fd0');ceu.addColorStop(.6,'#a9c8e6');ceu.addColorStop(1,'#dfe8ee');g.fillStyle=ceu;g.fillRect(0,0,w,hz+2);
  for(let i=0;i<26;i++){const x=rnd(0,w),y=rnd(h*.08,hz*.75),r=rnd(40,140);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.save();g.translate(x,y);g.scale(2.6,.45);g.translate(-x,-y);g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
  const chao=g.createLinearGradient(0,hz,0,h);chao.addColorStop(0,'#b9bdb8');chao.addColorStop(1,'#7f8a78');g.fillStyle=chao;g.fillRect(0,hz,w,h-hz);
  // serras ao fundo
  g.fillStyle='#a7b6bd';g.beginPath();g.moveTo(0,hz);for(let x=0;x<=w;x+=40)g.lineTo(x,hz-18-Math.sin(x*.004)*14-Math.sin(x*.013)*6);g.lineTo(w,hz);g.fill();
  const camadas=[[.55,'#c3ccd2','#d6dde2',70,190,0],[.75,'#aab4bb','#c9d0d4',50,150,8],[1,'#8f8c86','#b8b1a6',30,120,22],[1.25,'#7c7468','#a69a88',20,95,40]];
  camadas.forEach(([esc,c1,c2,wmin,hmax,base])=>{let x=-20;while(x<w){const bw=rnd(wmin*.4,wmin)*esc,bh=rnd(.15,1)*hmax*esc;const yb=hz+base;const cor=Math.random()<.5?c1:c2;g.fillStyle=cor;g.fillRect(x,yb-bh,bw,bh+(h-yb));
    if(esc>=.75){g.fillStyle='rgba(40,50,60,.28)';for(let yy=yb-bh+4;yy<yb;yy+=6*esc)for(let xx=x+3;xx<x+bw-3;xx+=5*esc)if(Math.random()<.7)g.fillRect(xx,yy,2*esc,2.6*esc)}
    x+=bw+rnd(0,8)}});
  // copas de árvores e ruas lá embaixo
  for(let i=0;i<500;i++){const x=rnd(0,w),y=rnd(hz+45,h);g.fillStyle=Math.random()<.5?'#5f7a4a':'#4c6a3c';g.beginPath();g.arc(x,y,rnd(3,9),0,7);g.fill()}
  const nev=g.createLinearGradient(0,hz-90,0,hz+60);nev.addColorStop(0,'rgba(225,232,236,0)');nev.addColorStop(.6,'rgba(225,232,236,.45)');nev.addColorStop(1,'rgba(225,232,236,0)');g.fillStyle=nev;g.fillRect(0,hz-90,w,150)}
if(AB.some(o=>o.tipo==='janela')){const t=new THREE.CanvasTexture(tela(4096,1024,desenhaCidade));t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=ANI;
  const R=40,Hc=56;const cy=new THREE.Mesh(new THREE.CylinderGeometry(R,R,Hc,64,1,true),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide}));cy.position.set((S.x0+S.x1)/2,1.6,S.prof/2);scene.add(cy);cidade=cy;
  // horizonte do canvas fica no meio da altura do cilindro: alinha com a altura dos olhos
}
// ---------- janelas e portas nas paredes ----------
function abertura(o){const D=LADOS[o.parede];const g=new THREE.Group();g.position.set(...D.pos);g.rotation.y=D.rot;scene.add(g);const[u0,u1]=D.u(o.a,o.b);
  em(g,()=>{if(o.tipo==='porta'){const y1=o.y1??2.12;const lf=std({color:o.cor||'#f1eee8',roughness:.45});const al=M.branco;
      bx(u0-.07,u0,0,y1+.07,0,.025,al);bx(u1,u1+.07,0,y1+.07,0,.025,al);bx(u0-.07,u1+.07,y1,y1+.07,0,.025,al);bx(u0+.004,u1-.004,.005,y1-.004,0,.035,lf,g,.003);
      const hx=o.mao==='e'?u0+.08:u1-.08;cil(.025,.015,M.inox,hx,1.05,.043,g,16).rotation.x=Math.PI/2;bx(o.mao==='e'?hx:hx-.13,o.mao==='e'?hx+.13:hx,1.04,1.06,.05,.065,M.inox,g,.006);return}
    const y0=o.y0??(o.tipo==='janela'?.95:0),y1=o.y1??2.2,E=.14,cx=std({color:o.caixilho||'#2b2c2e',roughness:.45,metalness:.3});
    const rv=M.parede;bx(u0-.001,u0,y0,y1,-E,0,rv);bx(u1,u1+.001,y0,y1,-E,0,rv);
    const lad=(a,b,c,d,e,f,m)=>bx(a,b,c,d,e,f,m);lad(u0-.0,u0+.0001,y0,y1,-E,0,rv);
    bx(u0,u1,y1,y1+.002,-E,0,rv);
    if(y0>.05)bx(u0-.04,u1+.04,y0-.025,y0,-E,.035,std({color:'#f0ede7',roughness:.35}),g,.003);
    const z=-.08,f=.045;bx(u0,u1,y0,y0+f,z-.03,z+.03,cx);bx(u0,u1,y1-f,y1,z-.03,z+.03,cx);bx(u0,u0+f,y0,y1,z-.03,z+.03,cx);bx(u1-f,u1,y0,y1,z-.03,z+.03,cx);
    const n=o.folhas||Math.max(1,Math.round((u1-u0)/1.1));for(let i=1;i<n;i++){const xx=u0+(u1-u0)*i/n;bx(xx-.02,xx+.02,y0,y1,z-.03+(i%2)*.03,z+(i%2)*.03,cx)}
    if(o.peitoril){bx(u0,u1,y0+o.peitoril-.02,y0+o.peitoril+.02,z-.03,z+.03,cx)}
    const vd=new THREE.Mesh(new THREE.PlaneGeometry(u1-u0,y1-y0),std({color:'#dfe9ec',transparent:true,opacity:.12,roughness:.02,metalness:.2,depthWrite:false}));vd.position.set((u0+u1)/2,(y0+y1)/2,z);g.add(vd);
    const l=new THREE.RectAreaLight('#f3f6fa',o.luz??3,u1-u0,y1-y0);l.position.set((u0+u1)/2,(y0+y1)/2,.01);l.rotation.y=Math.PI;g.add(l);
    if(o.cortina){const cc=o.cortina===true?'#e6dfd4':o.cortina;const yy=Math.min(S.h-.05,y1+.25);cortina(u0-.45,u0+.15,.16,yy,cc);cortina(u1-.15,u1+.45,.16,yy,cc)}
    if(o.persiana){for(let y=y0+.03;y<y1-.03;y+=.035)bx(u0+.02,u1-.02,y,y+.025,.05,.07,std({color:'#f4f2ee',roughness:.5}))}
  })}
AB.forEach(abertura);
// ---------- teto: spots embutidos e luz geral suave ----------
if(S.teto){const sx=S.x1-S.x0,sz=S.prof;const nx=Math.max(1,Math.round(sx/1.4)),nz=Math.max(1,Math.round(sz/1.5));const aro=std({color:'#e9e6e1',roughness:.5}),luz=std({color:'#fff6e6',emissive:'#fff1d6',emissiveIntensity:1});
  if(P.spots!==false)for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const x=S.x0+sx*(i+.5)/nx,z=sz*(k+.5)/nz;cil(.055,.008,aro,x,S.h-.004,z,scene,24);cil(.035,.01,luz,x,S.h-.006,z,scene,20)}
  const l=new THREE.RectAreaLight('#ffe9cc',P.luzTeto??1.6,sx*.7,sz*.7);l.position.set((S.x0+S.x1)/2,S.h-.02,sz/2);l.rotation.x=-Math.PI/2;scene.add(l)}
// ---------- móveis soltos ----------
function mesa(x,z,w,d,o={}){const g=grupo(x,0,z,o.ry||0);const tp=o.tampo||M.madP,pe=o.pe||M.pretoFosco;const h=o.h||.76;bx(-w/2,w/2,h-.035,h,-d/2,d/2,tp,g,.006);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cil(.022,h-.035,pe,a*(w/2-.08),(h-.035)/2,b*(d/2-.08),g,12));sombraRed(x,z,Math.max(w,d)*.7);return g}
function mesaRedonda(x,z,r,o={}){const h=o.h||.76;cil(r,.035,o.tampo||M.madP,x,h-.018,z,raiz,48);cil(.04,h-.035,o.pe||M.pretoFosco,x,(h-.035)/2,z,raiz,16);cil(r*.45,.02,o.pe||M.pretoFosco,x,.01,z,raiz,32);sombraRed(x,z,r*1.4)}
function poltrona(x,z,ry=0,cor='#cfc6b8'){return sofa(x,z,.85,{ry,cor,lug:1,d:.82,almofadas:false})}
function pendenteLuz(x,z,o={}){const y=S.h,L=o.L||.8,r=o.r||.16;cil(.003,L,M.pretoFosco,x,y-L/2,z,raiz,6);cil(.04,.015,M.pretoFosco,x,y-.008,z,raiz,16);const c=mesh(new THREE.SphereGeometry(r,32,12,0,Math.PI*2,0,Math.PI/2),std({color:o.cor||'#1d1d1f',roughness:.45,side:THREE.DoubleSide}));c.position.set(x,y-L-r*.2,z);const b=mesh(new THREE.CircleGeometry(r*.55,24),std({color:'#fff4e0',emissive:'#ffe7c2',emissiveIntensity:1.2}));b.rotation.x=Math.PI/2;b.position.set(x,y-L-r*.18,z);return c}
function luminariaPe(x,z){cil(.12,.02,M.pretoFosco,x,.01,z,raiz,24);cil(.012,1.45,M.pretoFosco,x,.74,z,raiz,10);const c=mesh(new THREE.CylinderGeometry(.16,.2,.26,32,1,true),std({color:'#efe7da',roughness:.9,side:THREE.DoubleSide,emissive:'#ffdcae',emissiveIntensity:.25}));c.position.set(x,1.5,z);sombraRed(x,z,.25)}
function vasoSanitario(x,z,ry=0){const g=grupo(x,0,z,ry);const lo=std({color:'#f7f6f3',roughness:.15});bx(-.18,.18,.38,.78,0,.17,lo,g,.03);const b=mesh(new THREE.CylinderGeometry(.19,.15,.4,32),lo,g);b.position.set(0,.2,.4);b.scale.set(1,1,1.35);const t=mesh(new THREE.CylinderGeometry(.2,.2,.03,32),lo,g);t.position.set(0,.415,.42);t.scale.set(1,1,1.35);bx(-.03,.03,.78,.79,.06,.11,M.inox,g);sombraRed(x,z+.3,.35);return g}
function berco(x,z,ry=0,mat){const g=grupo(x,0,z,ry);const m=mat||M.laca;const W=1.3,D=.7;[[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2]].forEach(([a,b])=>bx(a-.025,a+.025,0,.95,b-.025,b+.025,m,g,.006));
  [-D/2,D/2].forEach(b=>{bx(-W/2,W/2,.88,.93,b-.02,b+.02,m,g,.006);bx(-W/2,W/2,.3,.34,b-.02,b+.02,m,g,.004);for(let a=-W/2+.08;a<W/2-.05;a+=.08)bx(a-.012,a+.012,.34,.88,b-.012,b+.012,m,g,.004)});
  [-W/2,W/2].forEach(a=>{bx(a-.02,a+.02,.3,.93,-D/2,D/2,m,g,.006)});bx(-W/2+.02,W/2-.02,.3,.42,-D/2+.02,D/2-.02,M.tecido('#f7f4ee'),g,.03);mesh(new THREE.SphereGeometry(.07,16,12),M.tecido('#e8d9c4'),g).position.set(.3,.47,0);sombraRed(x,z,.9);return g}
function banqueta(x,z,cor='#2b2b2d'){cil(.17,.05,M.tecido(cor),x,.66,z,raiz,24);[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>{const p=cil(.012,.66,M.madP,x+a*.12,.32,z+b*.12,raiz,8);p.rotation.set(b*.1,0,-a*.1)});cil(.13,.01,M.madP,x,.25,z,raiz,24)}
function relogio(x,y,z,ry=0){const g=grupo(x,y,z,ry);cil(.15,.03,M.pretoFosco,0,0,.015,g,32).rotation.x=Math.PI/2;const f=mesh(new THREE.CircleGeometry(.135,32),std({color:'#f4f1ea'}),g);f.position.z=.031;[[.0,.08,0],[.05,.0,-1.2]].forEach(([a,b,r])=>{const p=bx(-.004,.004,0,b||.06,.032,.036,M.pretoFosco,g);p.rotation.z=r});return g}
function tapeteRet(x,z,w,d,cor){bx(x-w/2,x+w/2,0,.01,z-d/2,z+d/2,M.tecido(cor),raiz,.004)}

// ---------- monta o projeto ----------
const K={THREE,scene,em,janelaLado,mesa,mesaRedonda,poltrona,pendenteLuz,luminariaPe,vasoSanitario,berco,banqueta,relogio,tapeteRet,M,std,phys,rnd,tela,bx,cil,mesh,grupo,plano,caixa,porta,portas,gaveta,led,ledV,contato,sombraRed,ripado,bancada,torneira,torneiraParede,bica,cooktop,forno,microondas,geladeira,panela,vaso,planta,pendente,livros,livrosDeitados,quadro,artes,almofada,sofa,sofaCurvo,xadrez,cama,tv,cadeiraEsc,cadeira,tapete,cortina,janela,arCond,luminariaMesa,arandela,bola,caixaDeco,cesto,bicho,arco,copos,cafeteira,purificador,ventiladorTeto,S};
RectAreaLightUniformsLib.init();
P.montar(K);

// ---------- luzes ----------
scene.add(new THREE.HemisphereLight('#fffaf2','#8a7a66',.25));
let sp=P.sol||[4.5,6,6],st=P.solAlvo||[(S.x0+S.x1)/2,1,0];
{const js=AB.filter(o=>o.tipo==='janela'&&!o.semSol).sort((a,b)=>(b.b-b.a)-(a.b-a.a));if(js.length&&!P.sol){const o=js[0],m=(o.a+o.b)/2,yc=((o.y0??.95)+(o.y1??2.2))/2;const N={fundo:[0,0,-1],frente:[0,0,1],esq:[-1,0,0],dir:[1,0,0]}[o.parede];const c=o.parede==='fundo'?[m,yc,0]:o.parede==='frente'?[m,yc,S.prof]:o.parede==='esq'?[S.x0,yc,m]:[S.x1,yc,m];const lat=P.solLado??1.6;const t=[-N[2],0,N[0]];
  sp=[c[0]+N[0]*7+t[0]*lat,yc+4.8,c[2]+N[2]*7+t[2]*lat];st=[c[0]-N[0]*2.4-t[0]*lat*.35,0,c[2]-N[2]*2.4-t[2]*lat*.35]}}
const sol=new THREE.DirectionalLight('#fff0dc',P.solInt||1.3);sol.position.set(...sp);sol.target.position.set(...st);scene.add(sol,sol.target);
sol.castShadow=true;sol.shadow.mapSize.set(movel?1024:2048,movel?1024:2048);const ext=Math.max(S.x1-S.x0,S.prof)*.75+1;Object.assign(sol.shadow.camera,{left:-ext,right:ext,top:ext,bottom:-ext,near:.5,far:30});sol.shadow.bias=-.0004;sol.shadow.normalBias=.015;
const fill=new THREE.DirectionalLight('#e8eef5',.3);fill.position.set(-3,3,5);scene.add(fill);
new THREE.ImageLoader(man).load('tex/interior-hdr.png',img=>{const w=img.width,h=img.height/2,c=document.createElement('canvas');c.width=w;c.height=h*2;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const d=g.getImageData(0,0,w,h*2).data,o=new Uint16Array(w*h*4),hf=THREE.DataUtils.toHalfFloat;
  for(let i=0,n=w*h;i<n;i++){const k=2**(d[(n+i)*4]-128)/255;o[i*4]=hf(d[i*4]*k);o[i*4+1]=hf(d[i*4+1]*k);o[i*4+2]=hf(d[i*4+2]*k);o[i*4+3]=hf(1)}
  const t=new THREE.DataTexture(o,w,h,THREE.RGBAFormat,THREE.HalfFloatType);t.flipY=true;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;t.mapping=THREE.EquirectangularReflectionMapping;scene.environment=pmrem.fromEquirectangular(t).texture;scene.environmentIntensity=.75;t.dispose();pmrem.dispose();pedir()});

// ---------- interface ----------
let alvo=0,prog=0;
function aplica(){const e=prog<.5?2*prog*prog:1-((-2*prog+2)**2)/2;anim.forEach(a=>{if(a.eixo==='z')a.o.position.z=a.z0+a.v*e;else a.o.rotation[a.eixo]=a.v*e})}
const btP=document.getElementById('portas');
if(!anim.length)btP.hidden=true;
btP.addEventListener('click',()=>{alvo=alvo?0:1;btP.setAttribute('aria-pressed',alvo?'true':'false');btP.firstElementChild.textContent=alvo?'Fechar portas e gavetas':'Abrir portas e gavetas';pedir()});
const CORES=P.cores?[['Original',P.laca],...P.cores]:[['Original',P.laca||'#7d9a7f'],['Verde sálvia','#7d9a7f'],['Azul petróleo','#36586a'],['Azul jeans','#4f6d9a'],['Off-white','#e9e4d9'],['Grafite','#4b4b4e'],['Terracota','#b56d4f'],['Fendi','#b9ab98']].filter((c,i,a)=>i===0||c[1]!==a[0][1]);
const MADS=[['Original',P.madeiraSw||'#c08d5f',P.madeira||'#dba97b'],['Carvalho claro','#dcbc94','#f2d6b2'],['Freijó','#c08d5f','#dba97b'],['Nogueira','#8c5d3f','#b98a68'],['Louro preto','#6b4a36','#8f6a55']].filter((c,i,a)=>i===0||c[2]!==a[0][2]);
function swatches(id,nomeId,lista,fn){const el=document.getElementById(id),nm=document.getElementById(nomeId);if(!el)return;el.innerHTML=lista.map((c,i)=>`<button aria-label="${c[0]}" aria-pressed="${i?'false':'true'}" style="background:${c[1]}"></button>`).join('');nm.textContent=lista[0][0];[...el.children].forEach((b,i)=>b.addEventListener('click',()=>{[...el.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');nm.textContent=lista[i][0];fn(i);pedir()}))}
if(P.rotuloCor)document.getElementById('h-cor').textContent=P.rotuloCor;if(P.rotuloMad)document.getElementById('h-mad').textContent=P.rotuloMad;
if(P.semLaca)document.getElementById('bl-cor').hidden=true;else swatches('sw-cor','n-cor',CORES,i=>M.laca.color.set(CORES[i][1]));
if(P.semMadeira)document.getElementById('bl-mad').hidden=true;else swatches('sw-mad','n-mad',MADS,i=>{M.mad.color.set(MADS[i][2]);if(P.madPSegue)M.madP.color.set(MADS[i][2])});
const V=P.vistas.filter(v=>v[0]!=='De cima').map(([n,p,t])=>[n,p.map((c,i)=>Math.min(Math.max(c,[S.x0+.2,.3,.2][i]),[S.x1-.2,S.h-.15,S.prof-.2][i])),t]);const vb=document.getElementById('vistas');
vb.innerHTML=V.map((v,i)=>`<button data-i="${i}" aria-pressed="${i?'false':'true'}">${v[0]}</button>`).join('');
let voo=null;
function voar(i){const [,p,t]=V[i];voo={t:0,p0:camera.position.clone(),t0:controls.target.clone(),p1:new THREE.Vector3(...p),t1:new THREE.Vector3(...t)};[...vb.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i?'true':'false'));pedir()}
[...vb.children].forEach((b,i)=>b.addEventListener('click',()=>voar(i)));
const v0=P.vista0||0;camera.position.set(...V[v0][1]);controls.target.set(...V[v0][2]);[...vb.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===v0?'true':'false'));
controls.addEventListener('start',()=>{voo=null;const d=document.getElementById('dica');if(d)d.style.opacity=0});
controls.addEventListener('change',pedir);
const HS=P.pontos||[];const balao=document.getElementById('balao');let ativo=-1;
const hsEls=HS.map((h,i)=>{const b=document.createElement('button');b.className='hs';b.textContent='+';b.setAttribute('aria-label',h[3]);b.addEventListener('click',()=>{ativo=ativo===i?-1:i;balao.textContent=h[3];balao.style.opacity=ativo===i?1:0;if(ativo===i&&h[4]!=null)voar(h[4]);pedir()});wrap.appendChild(b);return b});
const v3=new THREE.Vector3(),rc=new THREE.Raycaster(),dir=new THREE.Vector3(),pt=new THREE.Vector3();let solidos=null;
function posHS(w,h){if(!solidos){solidos=[];scene.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material!==M.led&&o.geometry.type!=='PlaneGeometry')solidos.push(o)})}HS.forEach((p,i)=>{pt.set(p[0],p[1],p[2]);v3.copy(pt).project(camera);const x=(v3.x+1)/2*w,y=(1-v3.y)/2*h;let vis=v3.z<1&&x>16&&x<w-16&&y>64&&y<h-16;if(vis){dir.subVectors(pt,camera.position);const d=dir.length();rc.set(camera.position,dir.normalize());rc.far=d-.04;vis=rc.intersectObjects(solidos,false).length===0}hsEls[i].style.display=vis?'grid':'none';hsEls[i].style.transform=`translate(${x}px,${y}px)`;if(i===ativo){balao.style.left=Math.min(Math.max(8,x+22),w-250)+'px';balao.style.top=Math.max(8,y-20)+'px'}})}
let W=1,H=1;
function tam(){W=wrap.clientWidth;H=wrap.clientHeight;renderer.setSize(W,H,false);camera.aspect=W/H;camera.fov=W/H<1?(P.fovMovel||70):(P.fov||52);camera.updateProjectionMatrix();pedir()}
new ResizeObserver(tam).observe(wrap);tam();
scene.traverse(o=>{if(o.isMesh&&o.parent===scene){o.updateMatrix();o.matrixAutoUpdate=false}});
const lim=new THREE.Box3(new THREE.Vector3(S.x0+.15,.25,.15),new THREE.Vector3(S.x1-.15,S.h-.3,S.prof-.15));
const _d=new THREE.Vector3();function prende(){_d.subVectors(camera.position,controls.target);let t=1;['x','y','z'].forEach(k=>{const d=_d[k];if(d>1e-6)t=Math.min(t,(caixaCam.max[k]-controls.target[k])/d);else if(d<-1e-6)t=Math.min(t,(caixaCam.min[k]-controls.target[k])/d)});camera.position.copy(controls.target).addScaledVector(_d,Math.max(0,t))}
// a câmera nunca sai do cômodo: assim nunca aparece o lado de fora do 3D
const caixaCam=new THREE.Box3(new THREE.Vector3(S.x0+.18,.3,.18),new THREE.Vector3(S.x1-.18,S.h-.15,S.prof-.18));controls.maxDistance=Math.min(controls.maxDistance,Math.hypot(S.x1-S.x0,S.prof,S.h));
let ult=performance.now();bake();
function loop(t){const dt=Math.min(.05,(t-ult)/1000);ult=t;
  if(prog!==alvo){prog+=Math.sign(alvo-prog)*dt*1.4;prog=Math.min(1,Math.max(0,prog));aplica();bake();sujo=true}
  if(voo){voo.t=Math.min(1,voo.t+dt*1.1);const e=1-(1-voo.t)**3;camera.position.lerpVectors(voo.p0,voo.p1,e);controls.target.lerpVectors(voo.t0,voo.t1,e);if(voo.t>=1)voo=null;sujo=true}
  controls.target.clamp(lim.min,lim.max);controls.update();if(!caixaCam.containsPoint(camera.position)){prende();sujo=true}
  if(sujo){sujo=false;if(cidade)cidade.visible=camera.position.y<S.h+.2&&camera.position.x>S.x0-.3&&camera.position.x<S.x1+.3&&camera.position.z>-.3&&camera.position.z<S.prof+.3;renderer.render(scene,camera);posHS(W,H)}
  requestAnimationFrame(loop)}
window.__rf={V,renderer,scene,camera,controls,voar,set:p=>{prog=alvo=p;aplica();bake();pedir()}};
requestAnimationFrame(loop);
}
