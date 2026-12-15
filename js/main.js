"use strict";
/* ============ DATA ============ */
const projects=[
["Sentinel","Aug to Sep 2026 · Smart India Hackathon (internal) · NYXARA INDIA","An AI-powered, tamper-proof consumer protection shield built around the Legal Metrology (Packaged Commodities) Rules, 2011. It cross-links inventory and compliance data across supply chains using edge computing and IoT. I led the architecture and network protocol integration.",["AI","IoT","Edge computing","Architecture"]],
["CurVitae","Sep to Oct 2026 · NYXARA INDIA","An AI-integrated, ATS-friendly resume maker. It parses an existing resume or builds one from your details, then formats it with custom styles for the job you are targeting.",["Flutter","Android","AI"],1],
["SKEIN","Nov 2026 to now · NYXARA INDIA","“Every thread. One connection.” A messaging product from NYXARA INDIA, in development and coming soon.",["Flutter","Mobile apps"]],
["CELESTIFY","Nov 2026 to now · NYXARA INDIA","An upcoming interactive cosmic pet companion that rethinks the virtual pet, with a living island, dream world and friendship network.",["Flutter","Android","Game design"]],
["Emergency Ambulance Route Priority","Sep 2026 · AI Conclave Hackathon · Team Sentinel","Smart ambulances use IoT and edge computing to clear the way through traffic and save critical minutes in an emergency.",["IoT","Edge computing","Generative AI"]]];
const certs=[["Claude Academy: Claude Code 101","Anthropic · Oct 2026"],["Claude Academy: Claude 101","Anthropic · Oct 2026"],["Cyber Job Simulation","Deloitte Australia via Forage · Feb 2026"],["Software Engineering Job Simulation","Forage · Feb 2026"],["IoT-Network Specialist Programme","Reliance Foundation · Feb 2026"],["Cybersecurity Assessment","LearnTube.ai · Feb 2026"],["Microsoft Azure Essentials","Microsoft Press on LinkedIn · Sep 2026"],["End-to-end analytics with Microsoft Fabric","Microsoft · Feb 2026"],["Copilot in Microsoft Fabric","Microsoft · Feb 2026"],["Data Analyst Career Path","Microsoft · Feb 2026"],["Power BI and DAX series (8 courses)","Microsoft · Feb 2026"],["Git, GitHub and GitHub Copilot (4 courses)","Microsoft · Aug to Sep 2026"],["SQL (Basic)","HackerRank · Oct 2026"],["What Is Generative AI?","LinkedIn · Sep 2026"],["AI Conclave Hackathon","Amal Jyothi College · Sep 2026"],["Smart India Hackathon 2026 (Internal)","Amal Jyothi College · Sep 2026"]];
const timeline=[["Team Lead, ML Researcher","NYXARA INDIA · Aug 2026 to now"],["Integrated MCA","Amal Jyothi College of Engineering · 2026 to 2031"],["Cyber Job Simulation","Deloitte Australia via Forage · Feb 2026"],["Software Engineering Simulation","Forage · Feb 2026"],["AISSCE, Computer Science","St Antony’s Public School · to Mar 2026"]];
const SEC=[
{n:"Home",t:0,h:"Amal K Aji",p:"Cybersecurity, Flutter and machine learning. Scroll to step into the room."},
{n:"About",t:.27,h:"About me",p:"Integrated MCA student and Team Lead at NYXARA INDIA, from Kanjirappally, Kerala."},
{n:"Projects",t:.5,h:"Projects",p:"My laptop, cast to the big screen. Keep scrolling through every build."},
{n:"Certificates",t:.78,h:"Certificates",p:certs.length+" frames on the wall, from Anthropic and Microsoft to Deloitte."},
{n:"Contact",t:.98,h:"Contact",p:"Pick up the phone. Open to security projects, app development and collaboration."}];
const $=s=>document.querySelector(s);
/* ============ QUALITY / RENDERER ============ */
const LOW=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||(navigator.deviceMemory||4)<=4||(navigator.hardwareConcurrency||4)<=4;
let DPR=Math.min(devicePixelRatio||1,LOW?1:1.5);
const cv=$("#c");let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:!LOW,powerPreference:"high-performance",stencil:false})}catch(e){document.body.insertAdjacentHTML("beforeend","<p style='position:fixed;top:45%;width:100%;text-align:center'>WebGL isn’t available in this browser, so the 3D room can’t load.</p>");throw e}
R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(DPR);
const AN=Math.min(LOW?2:6,R.capabilities.getMaxAnisotropy());
const C=c=>new THREE.Color(c).convertSRGBToLinear();
const S=new THREE.Scene();S.background=C(0x07020f);S.fog=new THREE.Fog(C(0x10051c),18,40);
const cam=new THREE.PerspectiveCamera(55,1,.05,50);
const rnd=Math.random;
/* ============ HELPERS ============ */
const cvs=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);return c};
const CT=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=AN;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t};
const M=(c,o={})=>{if(o.emissive!==undefined)o.emissive=C(o.emissive);return new THREE.MeshPhongMaterial(Object.assign({color:C(c),shininess:22,specular:C(0x2a2040)},o))};
const NE=c=>new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(.9),fog:false});
const BM=(map,o={})=>new THREE.MeshBasicMaterial(Object.assign({map},o));
const box=(w,h,d,m,x,y,z,p=S)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
const cyl=(rt,rb,h,m,x,y,z,p=S,sg=20)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,sg),m);o.position.set(x,y,z);p.add(o);return o};
const plane=(w,h,m,x,y,z,rx=0,ry=0,p=S)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);p.add(o);return o};
const glow=(g,x,y,rx,ry,col,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()};
const noise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?255:0},${rnd()<.5?170:0},255,${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,2,2)}};
const edge=(g,w,h,a,s)=>{[[0,0,s,0,0,0,s,h],[w,0,w-s,0,w-s,0,s,h]].forEach(e=>{const gr=g.createLinearGradient(e[0],e[1],e[2],e[3]);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(e[4],e[5],e[6],e[7])})};
/* ============ BAKED ROOM SHELL ============ */
const FS=LOW?1:2,fw=1024*FS,fh=512*FS,fx=x=>(x+8)/16*fw,fz=z=>(z+6)/13*fh,ux=fw/16,uz=fh/13;
const floorC=cvs(fw,fh,(g,w,h)=>{
 const pH=.32*uz;for(let y=0;y<h;y+=pH){const t=rnd();g.fillStyle=`rgb(${34+t*18|0},${20+t*8|0},${34+t*14|0})`;g.fillRect(0,y,w,pH);
  for(let i=0;i<8*FS;i++){g.strokeStyle=`rgba(0,0,0,${.06+rnd()*.1})`;g.lineWidth=1;const yy=y+rnd()*pH;g.beginPath();g.moveTo(0,yy);g.bezierCurveTo(w*.3,yy+rnd()*4-2,w*.6,yy+rnd()*4-2,w,yy);g.stroke()}
  g.fillStyle="rgba(0,0,0,.6)";g.fillRect(0,y,w,1.5);for(let x=rnd()*w*.4;x<w;x+=w*(.3+rnd()*.3))g.fillRect(x,y,1.5,pH)}
 /* edge darkening */
 [[0,0,0,.7*uz,0,0,w,.7*uz],[0,h,0,h-.7*uz,0,h-.7*uz,w,.7*uz]].forEach(e=>{const gr=g.createLinearGradient(e[0],e[1],e[2],e[3]);gr.addColorStop(0,"rgba(0,0,0,.55)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(e[4],e[5],e[6],e[7])});edge(g,w,h,.55,.7*ux);
 /* rug */
 g.save();g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=18*FS;g.fillStyle="#1a0b2e";g.fillRect(fx(-3.6),fz(-4.4),7.2*ux,4*uz);g.restore();
 for(let i=0;i<5;i++){g.strokeStyle=i%2?"#7a2a58":"#4a2a8a";g.lineWidth=3*FS;g.strokeRect(fx(-3.45)+i*.16*ux,fz(-4.25)+i*.16*uz,(6.9-i*.32)*ux,(3.7-i*.32)*uz)}
 for(let i=0;i<2500*FS;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.05})`;g.fillRect(fx(-3.6)+rnd()*7.2*ux,fz(-4.4)+rnd()*4*uz,2,1)}
 /* contact shadows */
 const sh=(x,z,rx,rz,a)=>glow(g,fx(x),fz(z),rx*ux,rz*uz,"0,0,0",a);
 sh(0,-4.9,3.2,1.1,.8);sh(-2.6,-4.85,.35,.9,.7);sh(2.6,-4.85,.35,.9,.7);sh(0,-3.1,.8,.7,.8);sh(-3.5,-4.75,.55,.75,.8);sh(-6.9,-5.2,.5,.5,.8);sh(-7.6,-2.6,.6,1.4,.7);sh(-6.6,-.3,.4,.4,.6);
 /* neon bounce light (screen blend) */
 g.globalCompositeOperation="lighter";
 glow(g,fx(-6.8),fz(-2),3.4*ux,3.8*uz,"255,42,85",.16);glow(g,fx(6.8),fz(-1),3.4*ux,4*uz,"154,91,255",.16);glow(g,fx(0),fz(-4.3),2.8*ux,1.6*uz,"154,91,255",.13);glow(g,fx(0),fz(-3.95),3*ux,.3*uz,"255,42,85",.3);glow(g,fx(0),fz(-5.9),7*ux,.12*uz,"154,91,255",.25);glow(g,fx(-6.6),fz(-.3),1.6*ux,1.6*uz,"255,60,130",.12);glow(g,fx(-3.5),fz(-4.2),.8*ux,.5*uz,"154,91,255",.2);
 g.globalCompositeOperation="source-over"});
plane(16,13,BM(CT(floorC)),0,0,.5,-Math.PI/2);
/* back wall */
const bw=1024,bh=512,bX=x=>(x+8)/16*bw,bY=y=>(5.2-y)/5.2*bh;
const backC=cvs(bw,bh,(g,w,h)=>{g.fillStyle="#1b0d30";g.fillRect(0,0,w,h);noise(g,w,h,12000,.05);
 g.fillStyle="rgba(0,0,0,.28)";g.fillRect(0,bY(1.15),w,h);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(0,bY(1.15),w,2);
 let gr=g.createLinearGradient(0,0,0,bY(3.9));gr.addColorStop(0,"rgba(255,42,85,.3)");gr.addColorStop(1,"rgba(255,42,85,0)");g.fillStyle=gr;g.fillRect(0,0,w,bY(3.9));
 gr=g.createLinearGradient(0,h,0,bY(.5));gr.addColorStop(0,"rgba(154,91,255,.3)");gr.addColorStop(1,"rgba(154,91,255,0)");g.fillStyle=gr;g.fillRect(0,bY(.5),w,h);
 glow(g,bX(0),bY(3.45),bX(4.6)-bX(0),bY(0.8)-bY(3.55),"154,91,255",.3);glow(g,bX(0),bY(.9),bX(3.2)-bX(0),50,"0,0,0",.4);edge(g,w,h,.5,70)});
plane(16,5.2,BM(CT(backC)),0,2.6,-6);
const sw=1024,sX=(z,flip)=>(flip?(7-z):(z+6))/13*sw;
const leftC=cvs(sw,bh,(g,w,h)=>{g.fillStyle="#1b0d30";g.fillRect(0,0,w,h);noise(g,w,h,12000,.05);
 g.fillStyle="rgba(0,0,0,.28)";g.fillRect(0,bY(1.15),w,h);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(0,bY(1.15),w,2);
 let gr=g.createLinearGradient(0,0,0,bY(3.9));gr.addColorStop(0,"rgba(154,91,255,.3)");gr.addColorStop(1,"rgba(154,91,255,0)");g.fillStyle=gr;g.fillRect(0,0,w,bY(3.9));
 gr=g.createLinearGradient(0,h,0,bY(.5));gr.addColorStop(0,"rgba(255,42,85,.25)");gr.addColorStop(1,"rgba(255,42,85,0)");g.fillStyle=gr;g.fillRect(0,bY(.5),w,h);
 glow(g,sX(2.8,1),bY(3.1),180,130,"120,90,255",.28);glow(g,sX(.2,1),bY(3),110,150,"255,42,85",.16);glow(g,sX(-2.6,1),bY(1.4),150,260,"0,0,0",.4);edge(g,w,h,.5,70)});
plane(13,5.2,BM(CT(leftC)),-8,2.6,.5,0,Math.PI/2);
const rightC=cvs(sw,bh,(g,w,h)=>{g.fillStyle="#1b0d30";g.fillRect(0,0,w,h);noise(g,w,h,12000,.05);
 g.fillStyle="rgba(0,0,0,.28)";g.fillRect(0,bY(1.15),w,h);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(0,bY(1.15),w,2);
 let gr=g.createLinearGradient(0,0,0,bY(3.9));gr.addColorStop(0,"rgba(154,91,255,.3)");gr.addColorStop(1,"rgba(154,91,255,0)");g.fillStyle=gr;g.fillRect(0,0,w,bY(3.9));
 gr=g.createLinearGradient(0,h,0,bY(.5));gr.addColorStop(0,"rgba(255,42,85,.25)");gr.addColorStop(1,"rgba(255,42,85,0)");g.fillStyle=gr;g.fillRect(0,bY(.5),w,h);
 for(let c=0;c<8;c++){const u=sX(5.6-c*1.6),y1=bY(2.7);gr=g.createLinearGradient(0,0,0,y1);const col=c%2?"255,42,85":"154,91,255";gr.addColorStop(0,`rgba(${col},.0)`);gr.addColorStop(1,`rgba(${col},.2)`);g.fillStyle=gr;g.beginPath();g.moveTo(u-6,0);g.lineTo(u+6,0);g.lineTo(u+70,y1);g.lineTo(u-70,y1);g.fill();glow(g,u,y1,95,120,col,.2)}edge(g,w,h,.5,70)});
plane(13,5.2,BM(CT(rightC)),8,2.6,.5,0,-Math.PI/2);
plane(16,13,BM(null,{color:C(0x09030f)}),0,5.2,.5,Math.PI/2);
/* acoustic foam */
const foamC=cvs(256,256,g=>{[[0,0,"#33223f"],[128,0,"#43203a"],[0,128,"#43203a"],[128,128,"#33223f"]].forEach(([x,y,c])=>{[[0,0,128,0,64,64,1],[128,0,128,128,64,64,.55],[128,128,0,128,64,64,.3],[0,128,0,0,64,64,.8]].forEach(a=>{g.fillStyle=c;g.beginPath();g.moveTo(x+a[0],y+a[1]);g.lineTo(x+a[2],y+a[3]);g.lineTo(x+a[4],y+a[5]);g.fill();g.fillStyle=`rgba(0,0,0,${.65-a[6]*.6})`;g.fill()});g.strokeStyle="rgba(0,0,0,.7)";g.lineWidth=3;g.strokeRect(x,y,128,128)})});
[-5.5,5.5].forEach(x=>{const t=CT(foamC,[3.5,1.33]);plane(4.2,1.6,BM(t),x,2.3,-5.985)});
/* ============ NEON STRIPS ============ */
[[16,.05,.05,0xff2a55,0,5.06,-5.97],[16,.04,.04,0x9a5bff,0,.08,-5.97],[.05,.05,13,0x9a5bff,7.97,5.06,.5],[.04,.04,13,0xff2a55,7.97,.08,.5],[.05,.05,13,0x9a5bff,-7.97,5.06,.5],[.04,.04,13,0xff2a55,-7.97,.08,.5],[.05,5.2,.05,0xff2a55,-7.97,2.6,-5.97],[.05,5.2,.05,0x9a5bff,7.97,2.6,-5.97],[.08,.03,12,0xff2a55,-3.5,5.17,.5],[.08,.03,12,0x9a5bff,3.5,5.17,.5],[5.5,.035,.035,0xff2a55,0,.97,-4.03]].forEach(a=>box(a[0],a[1],a[2],NE(a[3]),a[4],a[5],a[6]));
/* ============ LIGHTS (few, dim) ============ */
S.add(new THREE.HemisphereLight(C(0x6a46b0),C(0x3a0f28),.5));S.add(new THREE.AmbientLight(C(0x2a1848),.45));
[[0xff2a55,.8,-4.8,3.2,-2,12],[0x9a5bff,.8,4.8,3.2,-2,12],[0x9a5bff,.6,-2.2,1.9,-5.0,4],[0xb08bff,.45,0,3.2,-4.4,7]].forEach(a=>{const l=new THREE.PointLight(C(a[0]),a[1],a[5]);l.position.set(a[2],a[3],a[4]);S.add(l)});
/* ============ DESK, LAPTOP, SCREENS ============ */
const deskC=cvs(512,256,(g,w,h)=>{g.fillStyle="#3b2233";g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.strokeStyle=`rgba(0,0,0,${.05+rnd()*.08})`;g.lineWidth=.6+rnd()*1.2;const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*6-3,w*.6,y+rnd()*6-3,w,y);g.stroke()}});
const dm=M(0x15101c,{shininess:60}),dtop=M(0xffffff,{map:CT(deskC),shininess:50,specular:C(0x40305a)});
box(5.6,.12,1.7,dtop,0,1.05,-4.85);[-2.6,2.6].forEach(x=>{box(.1,.99,1.5,dm,x,.5,-4.85);box(.1,.1,1.5,dm,x,.05,-4.85)});box(5.2,.5,.04,dm,0,.78,-5.62);
const lap=new THREE.Group();lap.position.set(0,1.11,-4.75);S.add(lap);
const alu=M(0x2a2236,{shininess:80,specular:C(0x6a5a8a)});
box(1.7,.04,1.1,alu,0,.02,0,lap);
const keyC=cvs(700,280,(g,w,h)=>{g.fillStyle="#0a0610";g.fillRect(0,0,w,h);for(let r=0;r<5;r++)for(let c=0;c<14;c++){g.shadowColor=g.strokeStyle=(r+c)%3?"#9a5bff":"#ff2a55";g.shadowBlur=7;g.lineWidth=2;g.strokeRect(14+c*48,14+r*50,42,42)}});
plane(1.4,.56,BM(CT(keyC)),0,.043,.05,-Math.PI/2,0,lap);
box(.5,.003,.3,M(0x1a1226),0,.042,.42,lap);
const lid=new THREE.Group();lid.position.set(0,.04,-.55);lid.rotation.x=-.18;lap.add(lid);
box(1.7,1.1,.04,alu,0,.55,0,lid);
const LS=scr(1.6,1,1024,640,lid);LS.m.position.set(0,.55,.023);
/* big wall screen: header + scrolling content window */
const PW=1600,VH=800,CH=300,GAP=26,TOT=projects.length*(CH+GAP)+GAP;
const PTc=document.createElement("canvas");PTc.width=PW;PTc.height=TOT;
const PTt=CT(PTc);PTt.repeat.set(1,VH/TOT);
plane(5.4,2.7,BM(PTt),0,3.2825,-5.95);
const HB=scr(5.4,.3375,1600,100,S);HB.m.position.set(0,4.80,-5.95);
box(5.64,3.28,.05,M(0x0b0612,{shininess:70}),0,3.45,-5.985);box(5.72,3.36,.03,NE(0x9a5bff),0,3.45,-5.995);
const thumb=plane(.05,.5,BM(null,{color:C(0xff2a55)}),2.62,4.38,-5.945);plane(.05,2.7,BM(null,{color:C(0x3a1d6a)}),2.62,3.2825,-5.948);
/* phone */
const ph=new THREE.Group();ph.position.set(2.1,1.265,-4.45);ph.rotation.x=-1.25;S.add(ph);
box(.44,.86,.02,M(0x120a1c,{shininess:90}),0,0,0,ph);
box(.42,.04,.05,dm,2.1,1.145,-4.02);const PS=scr(.4,.8,360,720,ph);PS.m.position.z=.012;
function scr(w,h,pw,ph_,parent){const c=document.createElement("canvas");c.width=pw;c.height=ph_;const t=CT(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));parent.add(m);return{x:c.getContext("2d"),t,m,W:pw,H:ph_}}
/* ============ DESK PROPS ============ */
box(.6,.01,.45,M(0x0e0816),1.45,1.115,-4.5);box(.6,.006,.012,NE(0xff2a55),1.45,1.121,-4.275);box(.1,.035,.16,M(0x1a1226,{shininess:80}),1.45,1.14,-4.5);box(.02,.006,.04,NE(0x9a5bff),1.45,1.16,-4.55);
cyl(.075,.065,.17,M(0xe8dff5,{shininess:70}),-1.5,1.2,-4.4);const hnd=new THREE.Mesh(new THREE.TorusGeometry(.04,.012,8,14,Math.PI),M(0xe8dff5));hnd.position.set(-1.43,1.2,-4.4);hnd.rotation.z=-Math.PI/2;S.add(hnd);
cyl(.08,.1,.02,dm,-2.0,1.12,-4.5);cyl(.012,.012,.3,dm,-2.0,1.27,-4.5);const hp=new THREE.Mesh(new THREE.TorusGeometry(.11,.016,8,24,Math.PI),M(0x1a1226,{shininess:60}));hp.position.set(-2.0,1.34,-4.5);S.add(hp);[-.11,.11].forEach(x=>{const c=cyl(.055,.055,.045,M(0x241a38),-2.0+x,1.34,-4.5,S,16);c.rotation.z=Math.PI/2;box(.005,.07,.07,NE(0xff2a55),-2.0+x*1.25,1.34,-4.5)});
cyl(.13,.15,.03,dm,-2.3,1.135,-5.3);const arm=cyl(.012,.012,.62,dm,-2.2,1.45,-5.3);arm.rotation.z=.35;const lh=cyl(.03,.09,.14,M(0x241a38),-2.08,1.78,-5.3);lh.rotation.z=.6;const bulb=cyl(.04,.04,.02,NE(0xc9a7ff),-2.04,1.72,-5.3);bulb.rotation.z=.6;
[-2.45,2.45].forEach(x=>{box(.28,.5,.28,M(0x0d0816,{shininess:50}),x,1.36,-5.4);const w=cyl(.09,.09,.02,M(0x1a1226),x,1.3,-5.255);w.rotation.x=Math.PI/2;const t=cyl(.03,.03,.02,M(0x2a2040),x,1.5,-5.255);t.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(.1,.007,6,24),NE(0xff2a55));r.position.set(x,1.3,-5.25);S.add(r)});
/* gaming PC tower with RGB fans */
box(.5,1.15,1,M(0x0b0712,{shininess:70,specular:C(0x403060)}),-3.5,.58,-4.75);
const fans=[];for(let i=0;i<3;i++){const m=NE(0x9a5bff);fans.push(m);const r=new THREE.Mesh(new THREE.TorusGeometry(.14,.014,6,28),m);r.position.set(-3.5,.3+i*.33,-4.245);S.add(r);cyl(.12,.12,.01,M(0x070410),-3.5,.3+i*.33,-4.25,S,16).rotation.x=Math.PI/2}
box(.012,1.0,.012,NE(0xff2a55),-3.74,.58,-4.246);
/* gaming chair */
const leather=M(0x0c0810,{shininess:45,specular:C(0x40304a)}),accent=M(0xa01838,{shininess:30});
const chair=new THREE.Group();chair.position.set(0,0,-3.1);chair.rotation.y=.12;S.add(chair);
for(let i=0;i<5;i++){const sg=new THREE.Group();sg.rotation.y=i*1.2566;chair.add(sg);box(.5,.04,.06,dm,.25,.1,0,sg);cyl(.03,.03,.04,leather,.5,.05,0,sg,8)}
cyl(.04,.04,.45,dm,0,.33,0,chair);box(.62,.12,.6,leather,0,.62,0,chair);box(.5,.02,.5,accent,0,.69,0,chair);
const bk=new THREE.Group();bk.position.set(0,.68,.28);bk.rotation.x=.12;chair.add(bk);
box(.56,.8,.1,leather,0,.42,0,bk);box(.2,.7,.02,accent,0,.42,-.055,bk);box(.3,.2,.08,leather,0,.92,0,bk);box(.09,.55,.14,accent,-.33,.3,-.04,bk);box(.09,.55,.14,accent,.33,.3,-.04,bk);
[-.38,.38].forEach(x=>{box(.05,.04,.3,dm,x,.8,-.02,chair);box(.05,.2,.05,dm,x,.7,-.1,chair)});
/* plant, floor lamp, shelf, window, posters */
cyl(.2,.15,.35,M(0x2a1230),-6.9,.18,-5.2,S,16);const lm=M(0x1c5a40,{shininess:30,emissive:0x04140c});
for(let i=0;i<9;i++){const g=new THREE.Group();g.position.set(-6.9,.35,-5.2);g.rotation.y=i*.7;S.add(g);const l=new THREE.Mesh(new THREE.ConeGeometry(.07,.65+rnd()*.3,5),lm);l.position.set(.14,.32,0);l.rotation.z=-.45-rnd()*.3;g.add(l)}
cyl(.015,.015,1.9,dm,-6.6,.95,-.3,S,8);cyl(.04,.16,.3,NE(0xc08aff),-6.6,1.95,-.3,S,16);cyl(.1,.1,.02,dm,-6.6,.01,-.3,S,16);
[[.03,2.6,2.0,-7.95,1.3,-2.6]].forEach(a=>box(a[0],a[1],a[2],M(0x120a1c),a[3],a[4],a[5]));
const shelfC=cvs(512,640,(g,w,h)=>{g.fillStyle="#0a0510";g.fillRect(0,0,w,h);const pal=["#7a1f3d","#3a2a7a","#222","#5a2a8a","#a02040","#2a2a4a","#6a4a2a","#41205a"];for(let r=0;r<4;r++){let x=10;const y1=(r+1)*160-8;while(x<w-20){const bwid=14+rnd()*22,bhh=70+rnd()*70;if(rnd()<.08){x+=40;continue}g.fillStyle=pal[rnd()*pal.length|0];g.fillRect(x,y1-bhh,bwid,bhh);g.fillStyle="rgba(255,255,255,.18)";g.fillRect(x+3,y1-bhh+10,2,bhh-30);g.fillStyle="rgba(0,0,0,.35)";g.fillRect(x+bwid-3,y1-bhh,3,bhh);x+=bwid+1}}});
plane(2.0,2.5,BM(CT(shelfC)),-7.9,1.3,-2.6,0,Math.PI/2);[.05,.65,1.25,1.85,2.45].forEach(y=>box(.34,.05,2.04,M(0x1d1030),-7.74,y+.02,-2.6));box(.34,2.55,.05,M(0x1d1030),-7.74,1.3,-3.62);box(.34,2.55,.05,M(0x1d1030),-7.74,1.3,-1.58);
const winC=cvs(512,400,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#120630");gr.addColorStop(.6,"#4a1450");gr.addColorStop(1,"#8a2a5a");g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<50;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.7})`;g.fillRect(rnd()*w,rnd()*h*.5,1.5,1.5)}g.fillStyle="#ffe6f5";g.beginPath();g.arc(400,70,26,0,7);g.fill();for(let x=0;x<w;){const bwid=28+rnd()*44,bhh=80+rnd()*190;g.fillStyle="#0c0416";g.fillRect(x,h-bhh,bwid,bhh);for(let wy=h-bhh+10;wy<h-8;wy+=16)for(let wx=x+5;wx<x+bwid-8;wx+=12)if(rnd()<.35){g.fillStyle=rnd()<.5?"#ffc85a":"#ff5a9a";g.fillRect(wx,wy,5,8)}x+=bwid+2}});
plane(2.4,1.9,BM(CT(winC)),-7.97,3.1,2.8,0,Math.PI/2);[[2.5,.07,0,2.05],[2.5,.07,0,4.15],[.07,2.05,-1.2,3.1],[.07,2.05,1.2,3.1],[.07,2.05,0,3.1]].forEach(a=>box(.06,a[1]>.1?a[1]:.07,a[0]>.1?a[0]:.07,M(0x0e0818),-7.95,a[3],2.8+a[2]));
const PD=[];
function poster(z,a,b,col){const c=document.createElement("canvas");c.width=300;c.height=420;const t=CT(c);PD.push(()=>{const g=c.getContext("2d"),gr=g.createLinearGradient(0,0,0,420);gr.addColorStop(0,"#1a0633");gr.addColorStop(1,col);g.fillStyle=gr;g.fillRect(0,0,300,420);g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=3;g.strokeRect(14,14,272,392);g.fillStyle="#fff";g.textAlign="center";g.font="900 44px Orbitron,sans-serif";g.fillText(a,150,190);g.font="700 24px Rajdhani,sans-serif";g.fillText(b,150,236);for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.1+i*.02})`;g.fillRect(30+i*18,360-i*11,12,i*11+4)}t.needsUpdate=true});
 plane(1.1,1.54,BM(t),-7.96,3,z,0,Math.PI/2);box(.03,1.6,1.16,M(0x0e0818),-7.95,3,z)}
poster(.2,"GAME ON","level up daily","#7a1230");
/* signs */
function sign(t,col,x){const c=document.createElement("canvas");c.width=768;c.height=128;const tx=CT(c);plane(4.2,.7,new THREE.MeshBasicMaterial({map:tx,transparent:true,fog:false}),x,3.78,-5.97);return{g:c.getContext("2d"),tx,t,col}}
const signs=[sign("<AMAL/>","#ff2a55",-5.4),sign("NYXARA INDIA","#9a5bff",5.4)];
/* certificate wall */
const CF=[];
certs.forEach((c,i)=>{const col=Math.floor(i/2),row=i%2,z=5.6-col*1.6,y=row?1.95:3.4;
 const g=new THREE.Group();g.position.set(7.94,y,z);g.rotation.y=-Math.PI/2;S.add(g);
 box(1.4,1.12,.05,M(i%2?0x3a0f2a:0x261346,{shininess:70,specular:C(0x6a4a8a)}),0,0,0,g);
 const s=scr(1.28,1,512,400,g);s.m.position.z=.028;CF.push([s,c,i])});
/* dust motes */
const pa=[];for(let i=0;i<60;i++)pa.push((Math.random()-.5)*14,Math.random()*4.6,Math.random()*11-5);
const pgm=new THREE.BufferGeometry();pgm.setAttribute("position",new THREE.Float32BufferAttribute(pa,3));
const pts=new THREE.Points(pgm,new THREE.PointsMaterial({color:C(0xff8ab0),size:.035,transparent:true,opacity:.5,depthWrite:false}));S.add(pts);
/* ============ CANVAS DRAWING ============ */
const F="Rajdhani,'Segoe UI',sans-serif";
function wrap(g,t,x,y,w,lh){const ws=t.split(" ");let l="";for(let i=0;i<ws.length;i++){const tt=l?l+" "+ws[i]:ws[i];if(g.measureText(tt).width>w&&l){g.fillText(l,x,y);y+=lh;l=ws[i]}else l=tt}g.fillText(l,x,y);return y+lh}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function bg(g,W,H,a,b){const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,H);g.textAlign="left";g.textBaseline="alphabetic";g.shadowBlur=0}
const img=new Image();img.onload=()=>{drawAbout();render1=true};img.src=PHOTO;
function drawAbout(){const g=LS.x;bg(g,1024,640,"#10041c","#240a2a");
 g.fillStyle="#ff2a5533";g.fillRect(0,0,1024,44);g.fillStyle="#ff2a55";g.beginPath();g.arc(24,22,7,0,7);g.fill();g.fillStyle="#9a5bff";g.beginPath();g.arc(48,22,7,0,7);g.fill();g.fillStyle="#b9a6d8";g.font="600 20px "+F;g.fillText("about_me.md",80,29);
 g.save();g.beginPath();g.arc(140,176,84,0,7);g.clip();if(img.naturalWidth)g.drawImage(img,56,92,168,168);g.restore();g.strokeStyle="#ff2a55";g.lineWidth=4;g.shadowColor="#ff2a55";g.shadowBlur=18;g.beginPath();g.arc(140,176,86,0,7);g.stroke();g.shadowBlur=0;
 g.fillStyle="#fff";g.font="900 50px Orbitron,sans-serif";g.fillText("Amal K Aji",262,128);
 g.fillStyle="#c9a7ff";g.font="700 24px "+F;g.fillText("Team Lead · ML Researcher · NYXARA INDIA",262,162);
 g.fillStyle="#e5d8fb";g.font="500 22px "+F;wrap(g,"Integrated MCA student at Amal Jyothi College of Engineering, focused on programming, network security and application architecture. I lead the Android and machine learning work behind Sentinel, CurVitae, SKEIN and CELESTIFY.",262,200,720,29);
 timeline.forEach((t,i)=>{const y=336+i*58;g.fillStyle=i%2?"#9a5bff":"#ff2a55";g.fillRect(56,y-22,5,44);g.fillStyle="#fff";g.font="700 24px "+F;g.fillText(t[0],78,y-2);g.fillStyle="#b9a6d8";g.font="500 19px "+F;g.fillText(t[1],78,y+22)});
 LS.t.needsUpdate=true}
function drawProj(){const g=PTc.getContext("2d");bg(g,PW,TOT,"#10041c","#240a2a");
 projects.forEach((q,i)=>{const y=GAP+i*(CH+GAP),hot=i%2==0;
  rr(g,60,y,1480,CH,22);g.fillStyle="#1e0b30";g.fill();g.lineWidth=3;g.strokeStyle=hot?"#ff2a55":"#6a3fc0";g.stroke();g.fillStyle=hot?"#ff2a55":"#9a5bff";g.fillRect(60,y+24,6,CH-48);
  g.fillStyle="#fff";g.font="900 42px Orbitron,sans-serif";g.fillText(q[0],96,y+66);
  if(q[4]){const w=g.measureText(q[0]).width;g.fillStyle="#2cff7a";g.font="700 22px "+F;g.fillText("● LIVE",96+w+24,y+62)}
  g.fillStyle="#c9a7ff";g.font="600 24px "+F;g.fillText(q[1],96,y+102);
  g.fillStyle="#eadcff";g.font="500 29px "+F;wrap(g,q[2],96,y+150,1380,37);
  let x=96;q[3].forEach(t=>{g.font="700 22px "+F;const w=g.measureText(t).width+32;rr(g,x,y+CH-52,w,36,18);g.fillStyle="#9a5bff33";g.fill();g.strokeStyle="#9a5bff";g.lineWidth=1.5;g.stroke();g.fillStyle="#e5d8fb";g.fillText(t,x+16,y+CH-27);x+=w+12})});
 PTt.needsUpdate=true;
 const h=HB.x;bg(h,1600,100,"#2a0a2e","#1a0630");h.fillStyle="#ff2a55";h.beginPath();h.arc(40,50,9,0,7);h.fill();h.fillStyle="#9a5bff";h.beginPath();h.arc(70,50,9,0,7);h.fill();h.fillStyle="#fff";h.font="700 30px "+F;h.fillText("SCREENCAST · laptop://projects",110,60);HB.t.needsUpdate=true}
function drawCert(s,c,i){const g=s.x;let gr=g.createLinearGradient(0,0,512,400);gr.addColorStop(0,"#1c0a34");gr.addColorStop(1,"#35092f");g.fillStyle=gr;g.fillRect(0,0,512,400);
 g.strokeStyle=i%2?"#ff2a55":"#9a5bff";g.lineWidth=4;g.strokeRect(14,14,484,372);g.strokeStyle="#ffffff33";g.lineWidth=1.5;g.strokeRect(26,26,460,348);
 g.textAlign="center";g.fillStyle="#b9a6d8";g.font="700 20px "+F;g.fillText("CERTIFICATE",256,72);
 g.fillStyle="#fff";g.font="700 36px "+F;wrap(g,c[0],256,138,420,42);
 g.fillStyle="#d9c7ff";g.font="500 23px "+F;wrap(g,c[1],256,300,420,28);g.textAlign="left";s.t.needsUpdate=true}
function drawPhone(){const g=PS.x;bg(g,360,720,"#12041c","#2e0828");g.fillStyle="#b9a6d8";g.font="600 20px "+F;g.fillText("9:41",24,38);g.textAlign="right";g.fillText("5G ▮▮▮",336,38);g.textAlign="left";
 g.fillStyle="#fff";g.font="900 38px Orbitron,sans-serif";g.fillText("Contact",28,116);g.fillStyle="#c9a7ff";g.font="600 20px "+F;g.fillText("Open to security, apps and ML work",28,148);
 [["Email","amalkunnumpurth@gmail.com",1],["Phone","+91 8848950660",0],["LinkedIn","amal-k-aji-nyxara-in",1],["Location","Kanjirappally, Kerala, India",0]].forEach((r,i)=>{const y=190+i*120;rr(g,24,y,312,100,18);g.fillStyle="#ffffff12";g.fill();g.strokeStyle=r[2]?"#ff2a55":"#9a5bff";g.lineWidth=2;g.stroke();g.fillStyle="#b9a6d8";g.font="600 19px "+F;g.fillText(r[0],44,y+34);g.fillStyle="#fff";g.font="700 "+(r[1].length>22?20:24)+"px "+F;g.fillText(r[1],44,y+70)});
 g.fillStyle="#ffffff44";rr(g,130,696,100,8,4);g.fill();PS.t.needsUpdate=true}
function drawSigns(){signs.forEach(s=>{const g=s.g;g.clearRect(0,0,768,128);g.font="900 54px Orbitron,sans-serif";g.textAlign="center";g.textBaseline="middle";g.shadowColor=s.col;g.shadowBlur=22;g.fillStyle="#fff";g.fillText(s.t,384,64);g.fillText(s.t,384,64);s.tx.needsUpdate=true})}
function drawAll(){drawAbout();drawProj();drawPhone();drawSigns();PD.forEach(f=>f());CF.forEach(a=>drawCert(...a));render1=true}
let render1=true;drawAll();
if(document.fonts&&document.fonts.load)Promise.all(["900 20px Orbitron","700 20px Orbitron","500 20px Rajdhani","700 20px Rajdhani"].map(f=>document.fonts.load(f))).then(drawAll).catch(()=>{});
/* ============ CAMERA PATH ============ */
const V=a=>new THREE.Vector3(a[0],a[1],a[2]);
const W=[
{t:0,p:[0,3,5],l:[0,2.2,-4.5]},
{t:.12,p:[0,2.6,2.4],l:[0,1.9,-4.8]},
{t:.2,p:[0,1.95,-3.75],l:[0,1.58,-5.3],z:1},
{t:.34,p:[0,1.95,-3.75],l:[0,1.58,-5.3],z:1},
{t:.42,p:[0,4,-1.7],l:[0,3.2,-5.95],z:1},
{t:.62,p:[0,4,-1.7],l:[0,3.2,-5.95],z:1},
{t:.7,p:[4.4,2.7,5.0],l:[8,2.7,4.6],z:1},
{t:.86,p:[4.4,2.7,-5.0],l:[8,2.7,-5.4],z:1,lin:1},
{t:.94,p:[1.55,2.0,-3.5],l:[1.55,1.15,-4.5],ph:1},
{t:1,p:[1.55,2.0,-3.5],l:[1.55,1.15,-4.5],ph:1}];
let zf=1;const pa_=new THREE.Vector3(),pb_=new THREE.Vector3(),la=new THREE.Vector3(),lb=new THREE.Vector3(),P=new THREE.Vector3(),L=new THREE.Vector3();
const eff=(w,p,l)=>{p.copy(V(w.p));l.copy(V(w.l));if(w.ph&&cam.aspect<1.2){p.x=l.x=2.1;p.sub(l).multiplyScalar(1.6).add(l)}if(w.z)p.sub(l).multiplyScalar(zf).add(l)};
function camAt(t){let i=0;while(i<W.length-2&&t>W[i+1].t)i++;const a=W[i],b=W[i+1];let u=Math.min(1,Math.max(0,(t-a.t)/(b.t-a.t)));if(!b.lin)u=u*u*(3-2*u);eff(a,pa_,la);eff(b,pb_,lb);P.lerpVectors(pa_,pb_,u);L.lerpVectors(la,lb,u)}
let MAXS=1;
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(DPR);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<1?62:55;zf=Math.min(2.6,Math.max(1,1.6/cam.aspect));cam.updateProjectionMatrix();MAXS=Math.max(1,document.documentElement.scrollHeight-innerHeight);render1=true}
addEventListener("resize",size);size();
/* ============ HUD + CURSOR ============ */
const cap=$("#cap");let sec=-1;
$("#nav").innerHTML=SEC.map((s,i)=>`<button data-i="${i}">${s.n}</button>`).join("");
$("#nav").onclick=e=>{const b=e.target.closest("button");if(b)scrollTo({top:SEC[b.dataset.i].t*MAXS,behavior:"smooth"})};
function setSec(i){sec=i;const s=SEC[i];$("#cn").textContent=(i+1)+" / "+SEC.length+"  "+s.n;$("#ct").textContent=s.h;$("#cp").textContent=s.p;cap.classList.toggle("ct",i==4);cap.classList.toggle("home",i==0);cap.classList.remove("in");void cap.offsetWidth;cap.classList.add("in");document.querySelectorAll("#nav button").forEach((b,j)=>b.classList.toggle("on",j==i))}
const cur=$("#cur");let tx=-99,ty=-99,cx=-99,cy=-99,mx=0,my=0,pmx=0,pmy=0;
addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;mx=tx/innerWidth*2-1;my=ty/innerHeight*2-1;cur.classList.toggle("hot",!!e.target.closest("a,button"))},{passive:true});
addEventListener("pointerdown",e=>{cur.classList.add("down");const r=document.createElement("span");r.className="rip";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.appendChild(r);setTimeout(()=>r.remove(),650)});
addEventListener("pointerup",()=>cur.classList.remove("down"));
/* ============ LOOP (render only when needed) ============ */
let tgt=0,T=0;const rd=()=>{tgt=Math.min(1,Math.max(0,scrollY/MAXS))};
addEventListener("scroll",rd,{passive:true});rd();T=tgt;
let last=performance.now(),idle=0,ema=16,slow=0,tm=0;
function loop(now){requestAnimationFrame(loop);let dt=Math.min(.05,(now-last)/1000||.016);last=now;
 cx+=(tx-cx)*.5;cy+=(ty-cy)*.5;cur.style.transform=`translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
 const k=1-Math.exp(-dt*5);const dT=tgt-T;T+=dT*k;if(Math.abs(tgt-T)<2e-5)T=tgt;
 pmx+=(mx-pmx)*k;pmy+=(my-pmy)*k;
 const moving=Math.abs(dT)>2e-4||Math.abs(mx-pmx)>2e-3||Math.abs(my-pmy)>2e-3;
 idle+=dt;tm+=dt;if(!moving&&!render1&&idle<.1)return;
 if(moving){ema=ema*.92+dt*1000*.08;if(ema>32&&DPR>.65&&++slow>30){DPR=Math.max(.65,DPR*.85);slow=0;ema=16;size()}}
 idle=0;render1=false;
 camAt(T);cam.position.copy(P);cam.position.x+=pmx*.12;cam.position.y-=pmy*.06;cam.lookAt(L);
 const bd=[.12,.34,.64,.87];let s=0;bd.forEach(b=>{if(T>=b)s++});if(s!==sec)setSec(s);
 const pr=Math.min(1,Math.max(0,(T-.38)/.26)),r=VH/TOT;PTt.offset.y=(1-r)*(1-pr);thumb.position.y=4.38-pr*2.2;
 fans.forEach((m,i)=>m.color.copy(C(new THREE.Color().setHSL(.72+.26*(.5+.5*Math.sin(tm*.9+i*1.3)),.9,.55).getHex())).multiplyScalar(.9));
 pts.rotation.y=tm*.02;
 R.render(S,cam)}
requestAnimationFrame(loop);
