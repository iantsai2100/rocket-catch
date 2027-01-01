// 場景：天空、地面、塔架、火箭、粒子與破壞效果
const ARM_Y=100, R=4.5, TOP=8, TZ=-24, PIV=-17, GAP=5.2, OPEN=.74; let LEN=62; // 掛點到箭尾；飛船為 37
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

function makeWorld(canvas){
  const T=THREE, C=h=>new T.Color(h), V=(x,y,z)=>new T.Vector3(x,y,z);
  const ren=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  ren.toneMapping=T.ACESFilmicToneMapping; ren.shadowMap.enabled=true; ren.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(50,1,1,6000);
  scene.fog=new T.FogExp2(0xffffff,.0008);

  // ---- 天空 ----
  const skyU={top:{value:C('#000')},mid:{value:C('#000')},hor:{value:C('#000')},sunC:{value:C('#fff')},sun:{value:V(0,0,-1)},star:{value:0},dip:{value:0},wid:{value:1}};
  const raw=(u,h)=>u.value.setStyle(h,T.LinearSRGBColorSpace);
  const sky=new T.Mesh(new T.SphereGeometry(4000,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sunC,sun;uniform float star,dip,wid;
    float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
    void main(){vec3 n=normalize(d);float y=max((n.y+dip)*wid,0.);vec3 c=mix(hor,mid,smoothstep(0.,.26,y));c=mix(c,top,smoothstep(.2,.8,y));
    float s=max(dot(n,normalize(sun)),0.);c*=mix(.74,1.,smoothstep(-.7,.5,dot(n,normalize(sun))));c+=sunC*(pow(s,900.)*1.3+pow(s,60.)*.3+pow(s,16.)*.26+pow(s,4.)*.17);
    if(star>0.){vec3 q=floor(n*170.);float r=h(q);c+=star*step(.9965,r)*smoothstep(.05,.3,n.y+dip*2.)*(1.-smoothstep(.1,.45,length(fract(n*170.)-.5)));}
    gl_FragColor=vec4(c,1.);}`}));
  scene.add(sky);
  const hemi=new T.HemisphereLight(0xffffff,0x886655,1), sun=new T.DirectionalLight(0xffffff,2);
  sun.castShadow=true; sun.shadow.mapSize.set(1536,1536); sun.shadow.bias=-.0006; sun.shadow.normalBias=.5;
  Object.assign(sun.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:10,far:700});
  scene.add(hemi,sun,sun.target);
  const pm=new T.PMREMGenerator(ren); let envRT=null;

  // ---- 貼圖 ----
  const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
  const steel=tex(1024,2048,(g,w,h)=>{g.fillStyle='#d3d3d1';g.fillRect(0,0,w,h);
    for(let y=0,i=0;y<h;y+=54,i++){const q=rnd(-9,9);g.fillStyle=q>0?`rgba(255,255,255,${q/60})`:`rgba(70,72,82,${-q/60})`;g.fillRect(0,y,w,54)}
    for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd()<.5?'255,255,255':'66,66,76'},${rnd(.02,.06)})`;g.fillRect(rnd(w),rnd(h),rnd(1,3),rnd(30,320))}
    for(let i=0;i<60;i++){const x=rnd(w),y=rnd(h*.1,h),q=g.createLinearGradient(0,y,0,y+rnd(120,420));q.addColorStop(0,'rgba(88,70,56,.16)');q.addColorStop(1,'rgba(88,70,56,0)');g.fillStyle=q;g.fillRect(x,y,rnd(4,26),420)}
    for(let y=0;y<h;y+=54){g.fillStyle='rgba(60,60,70,.55)';g.fillRect(0,y,w,1.5);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(0,y+2,w,1.5)}
    for(const y of[h*.3,h*.31]){g.fillStyle='#55525688';g.fillRect(0,y,w,4);for(let x=0;x<w;x+=9)g.fillRect(x,y-6,3,14)}
    const b=g.createLinearGradient(0,h*.86,0,h);b.addColorStop(0,'rgba(60,40,30,0)');b.addColorStop(1,'rgba(40,28,24,.75)');g.fillStyle=b;g.fillRect(0,h*.86,w,h*.14);
    const t=g.createLinearGradient(0,0,0,h*.07);t.addColorStop(0,'rgba(50,44,44,.6)');t.addColorStop(1,'rgba(50,44,44,0)');g.fillStyle=t;g.fillRect(0,0,w,h*.07)});
  // 助推器：上段直條燻黑、白色霜帶
  const steelBT=tex(1024,2048,(g,w,h)=>{g.drawImage(steel.image,0,0);
    g.fillStyle='rgba(236,238,242,.5)';g.fillRect(0,h*.3,w,h*.045);
    for(let i=0;i<150;i++){const x=rnd(w),y=rnd(h*.02,h*.12),L=rnd(h*.05,h*.24),q=g.createLinearGradient(0,y,0,y+L);q.addColorStop(0,'rgba(20,17,18,0)');q.addColorStop(.25,`rgba(20,17,18,${rnd(.18,.6)})`);q.addColorStop(1,'rgba(20,17,18,0)');g.fillStyle=q;g.fillRect(x,y,rnd(3,22),L)}
    for(const x of[0,w*.25,w*.5,w]){const q=g.createRadialGradient(x,h*.075,4,x,h*.075,w*.11);q.addColorStop(0,'rgba(12,10,11,.85)');q.addColorStop(1,'rgba(12,10,11,0)');g.fillStyle=q;g.fillRect(x-w*.11,0,w*.22,h*.2)}
    for(let i=0;i<60;i++){const x=rnd(w),y=rnd(h*.6,h*.8),L=rnd(h*.08,h*.3),q=g.createLinearGradient(0,y,0,y+L);q.addColorStop(0,'rgba(44,32,26,0)');q.addColorStop(1,`rgba(34,24,20,${rnd(.1,.45)})`);g.fillStyle=q;g.fillRect(x,y,rnd(4,30),L)}});
  const panel=tex(256,512,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<4;x++){const v=rnd(120,178),c=rnd(-6,8);g.fillStyle=`rgb(${v+c},${v},${v-c})`;g.fillRect(x*64,y*64,64,64);g.fillStyle='rgba(40,42,48,.5)';g.fillRect(x*64,y*64,64,2);g.fillRect(x*64,y*64,2,64)}
    for(let i=0;i<70;i++){g.fillStyle=`rgba(${rnd()<.6?'112,70,44':'225,225,220'},${rnd(.05,.2)})`;g.fillRect(rnd(w),rnd(h),rnd(2,14),rnd(30,190))}});
  const PX=2048/1600; // 地面 1600m
  const coast=z=>z>-420?-215-.0009*(z+60)**2:-332-325*(1-Math.exp((z+420)/500)); // 海岸線
  const marsh=(g,m,k,x0,x1,z0,z1,n)=>{ // k：每公尺像素
    const R=(a,b)=>rnd(a,b),blot=(c,q,a,b,p,r)=>{for(let i=0;i<q;i++){g.fillStyle=c[i%c.length];const[x,y]=m(R(x0,x1),R(z0,z1)),t=R(-.16,.1);g.beginPath();g.ellipse(x,y,R(a,b)*k,R(p,r)*k,t,0,7);g.fill()}};
    blot(['rgba(96,88,66,.5)','rgba(74,72,50,.5)','rgba(120,106,82,.4)','rgba(64,66,42,.45)'],n,20,150,4,26);
    blot(['rgba(74,88,46,.5)','rgba(88,100,54,.42)','rgba(58,72,38,.5)'],n*2,5,60,2,12);blot(['rgba(48,60,32,.55)','rgba(98,112,60,.4)'],n*5,1,7,1,4);
    g.lineCap='round';for(let i=0;i<n*.16;i++){let x=R(x0,x1),z=R(z0,z1);g.strokeStyle=i%3?'rgba(158,140,110,.7)':'rgba(64,56,44,.75)';g.lineWidth=R(1.5,7)*k;g.beginPath();g.moveTo(...m(x,z));for(let j=0;j<7;j++){x+=R(18,70);z+=R(-9,11);g.lineTo(...m(x,z))}g.stroke()}};
  const line=(g,m,pts,wd,col)=>{g.strokeStyle=col;g.lineWidth=wd;g.lineJoin=g.lineCap='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...m(...p)):g.moveTo(...m(...p)));g.stroke()};
  const along=(o,a,b,q=14)=>Array.from({length:q+1},(_,i)=>{const z=lerp(a,b,i/q);return[coast(z)+o+Math.sin(z*.02+o)*5,z]});
  const ground=tex(2048,2048,(g,w,h)=>{const m=(x,z)=>[(x+800)*PX,(z+800)*PX];
    g.fillStyle='#746a4e';g.fillRect(0,0,w,h);marsh(g,m,PX,-800,800,-800,800,420);
    // 岸邊草坡與沙
    line(g,m,along(34,-420,800),62*PX,'rgba(92,112,52,.55)');line(g,m,along(10,-420,800),26*PX,'rgba(168,146,112,.95)');
    g.fillStyle='rgba(172,140,104,.75)';g.beginPath();g.ellipse(...m(-150,190),170*PX,70*PX,.1,0,7);g.fill();for(let i=0;i<40;i++){g.fillStyle='rgba(74,64,48,.6)';g.beginPath();g.ellipse(...m(rnd(-290,-10),rnd(130,260)),rnd(3,20)*PX,rnd(2,7)*PX,rnd(3),0,7);g.fill()}
    // 沿岸道路
    line(g,m,[[20,-86],[-30,-130],[-96,-220],[-150,-330],[-178,-425]],11*PX,'#a8977c');line(g,m,[[20,-86],[-30,-130],[-96,-220],[-150,-330],[-178,-425]],6*PX,'#8b8074');
    line(g,m,[[90,80],[120,190],[260,300],[800,360]],11*PX,'#8f8371');
    // 混凝土場坪
    const pad=()=>{g.beginPath();for(const[x,z]of[[-105,-50],[-30,-95],[215,-95],[225,40],[95,92],[-70,88]])g.lineTo(...m(x,z));g.closePath()};
    pad();g.save();g.shadowColor='#3b352b';g.shadowBlur=22;g.fillStyle='#b8ab95';g.fill();g.restore();g.save();pad();g.clip();
    for(let i=0;i<620;i++){const a=rnd(-110,230),b=rnd(-100,95);g.fillStyle=['rgba(92,82,70,.1)','rgba(222,213,196,.12)','rgba(66,54,46,.13)','rgba(132,98,66,.1)'][i%4];g.beginPath();g.ellipse(...m(a,b),rnd(3,40),rnd(2,14),rnd(3),0,7);g.fill()}
    g.strokeStyle='rgba(80,72,64,.18)';g.lineWidth=1.2;for(let x=-110;x<230;x+=24){g.beginPath();g.moveTo(...m(x,-100));g.lineTo(...m(x,95));g.stroke()}for(let z=-100;z<95;z+=24){g.beginPath();g.moveTo(...m(-110,z));g.lineTo(...m(230,z));g.stroke()}
    const k=g.createRadialGradient(...m(0,6),2,...m(0,6),58*PX);k.addColorStop(0,'rgba(38,31,30,.85)');k.addColorStop(.5,'rgba(60,48,42,.4)');k.addColorStop(1,'rgba(60,48,42,0)');g.fillStyle=k;g.fillRect(...m(-60,-54),120*PX,120*PX);g.restore();
    g.strokeStyle='#4f4a44';g.lineWidth=5;pad();g.stroke();
    // 挖出水面：海灣、平行岸線的狹長水道
    g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();g.moveTo(...m(-801,-801));for(let z=-800;z<=800;z+=20)g.lineTo(...m(coast(z)+Math.sin(z*.05)*3,z));g.lineTo(...m(-801,801));g.fill();
    line(g,m,along(78,-420,-70),20*PX,'#000');line(g,m,along(112,-425,-150),9*PX,'#000');line(g,m,along(58,-330,-130),5*PX,'#000');line(g,m,[[-140,-40],[-190,0],[-205,60]],24*PX,'#000');
    for(let i=0;i<26;i++){const x=rnd(120,780),z=rnd(-420,-110);line(g,m,[[x,z],[x+rnd(40,110),z+rnd(-8,8)],[x+rnd(120,230),z+rnd(-14,14)]],rnd(2,8)*PX,'#000')}for(let i=0;i<14;i++){const x=rnd(250,600),z=rnd(120,740);line(g,m,[[x,z],[x+rnd(50,90),z+rnd(-7,7)],[x+rnd(110,190),z+rnd(-12,12)]],rnd(2,7)*PX,'#000')}});
  // 遠方陸地：x ±2600、z −420…−3000，越遠水面越多
  const farT=tex(2048,1024,(g,w,h)=>{const kx=2048/5200,m=(x,z)=>[(x+2600)*kx,(z+3000)/2580*1024];g.fillStyle='#716a4f';g.fillRect(0,0,w,h);marsh(g,m,kx,-900,2600,-3000,-420,620);
    line(g,m,along(20,-1900,-420),60*kx,'rgba(92,112,52,.7)');line(g,m,[[-178,-420],[-250,-640],[-330,-950],[-390,-1350],[-420,-1700]],14*kx,'#a8977c');
    g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();g.moveTo(0,h);for(let z=-420;z>=-1760;z-=30)g.lineTo(...m(coast(z)+Math.sin(z*.03)*6,z));g.lineTo(...m(-900,-1840));g.lineTo(...m(-2601,-1840));g.fill();
    line(g,m,along(82,-1300,-415),24*kx,'#000');line(g,m,along(125,-1100,-415),10*kx,'#000');
    for(let i=0;i<260;i++){const d=Math.pow(rnd(),.55),z=lerp(-620,-3000,d),x=rnd(-700,2600);if(x<-150&&z>-1900)continue;const[a,b]=m(x,z);g.beginPath();g.ellipse(a,b,rnd(20,240)*kx*(.4+d*2),rnd(1,3+d*13),0,0,7);g.fill()}
    g.fillStyle='#000';g.fillRect(0,0,w,20)});
  // 積雲：由大小雲團堆疊，上亮下暗
  const cloudT=[0,1,2].map(()=>tex(512,256,(g)=>{const L=[];for(let i=0;i<11;i++){const x=rnd(110,400),t=1-Math.abs(x-256)/190;L.push([x,178-t*rnd(14,86),rnd(20,30)+t*26])}
    for(const[cx,cy,r]of L)for(let j=0;j<46;j++){const a=rnd(6.283),q=Math.sqrt(rnd())*r*1.15,x=cx+Math.cos(a)*q,y=Math.min(192,cy+Math.sin(a)*q*.8),s=rnd(6,r*.55),v=Math.round(lerp(255,176,clamp((y-60)/140,0,1))+rnd(-6,6)),k=g.createRadialGradient(x,y,0,x,y,s);k.addColorStop(0,`rgba(${v},${v},${Math.min(255,v+7)},.3)`);k.addColorStop(1,`rgba(${v},${v},${Math.min(255,v+7)},0)`);g.fillStyle=k;g.fillRect(x-s,y-s,s*2,s*2)}}));
  // 煙團：碎形噪聲，r＝明暗、a＝濃度
  let puff0;const puffT=tex(128,128,(g)=>{puff0=g.canvas;const N=33,G=Array.from({length:N*N},()=>rnd()),n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),q=(a,b)=>G[(a%N)+(b%N)*N];return lerp(lerp(q(i,j),q(i+1,j),s(u)),lerp(q(i,j+1),q(i+1,j+1),s(u)),s(v))},f=(x,y)=>n(x*4,y*4)*.5+n(x*8,y*8)*.27+n(x*16,y*16)*.15+n(x*31,y*31)*.08;
    const d=g.createImageData(128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const u=x/127,v=y/127,r=Math.hypot(u-.5,v-.5)*2,a=f(u,v),b=f(u,Math.max(0,v-.05)),k=(y*128+x)*4,al=clamp((1.02-r)*1.9-(1-a)*1.15+.1,0,1),l=clamp(200+(a-b)*400+(.5-v)*46,90,255);d.data[k]=d.data[k+1]=d.data[k+2]=l;d.data[k+3]=al*235}g.putImageData(d,0,0)});
  const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,metalness:.1,...o});
  const mesh=(g,m,p,parent,sh=1)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=!!sh;o.receiveShadow=true;(parent||scene).add(o);return o};
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d);

  // ---- 地面與海 ----
  const land=mesh(new T.PlaneGeometry(1600,1600),M('#fff',{map:ground,roughness:1,metalness:0,alphaTest:.5}),[0,0,380],0,0);land.rotation.x=-Math.PI/2; land.position.z=0;
  // 外圍陸地：可重複的濕地貼圖，從高空往下看不露邊
  const tileT=(rx,ry)=>{const t=tex(1024,1024,(g,w,h)=>{g.fillStyle='#746a4e';g.fillRect(0,0,w,h);for(const[ox,oy]of[[0,0]])marsh(g,(x,z)=>[x+ox,z+oy],1,30,994,30,994,300);g.lineCap='round';for(let i=0;i<9;i++){const x=rnd(120,800),y=rnd(80,940);g.strokeStyle='#4c7276';g.lineWidth=rnd(3,8);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(40,110),y+rnd(-9,9));g.stroke()}},[rx,ry]);return t};
  const farM=(a,b)=>M('#fff',{map:tileT(a/1000,b/1000),roughness:1,metalness:0});
  for(const[x0,x1,z0,z1]of[[800,5800,-420,800],[-900,5800,800,4600]]){const f=mesh(new T.PlaneGeometry(x1-x0,z1-z0),farM(x1-x0,z1-z0),[(x0+x1)/2,-.3,(z0+z1)/2],0,0);f.rotation.x=-Math.PI/2}
  const seaM=M('#1f6d80',{roughness:.28,metalness:.25});
  const seaU={value:0};
  seaM.onBeforeCompile=s=>{s.uniforms.tt=seaU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position.xy;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 wp;uniform float tt;').replace('#include <normal_fragment_maps>',`
    vec2 q=wp*.045;float f=1./(1.+length(vViewPosition)*.003);
    float a1=dot(q,vec2(.83,.56))*1.7+tt,a2=dot(q,vec2(-.42,.91))*2.9-tt*1.3+sin(q.x*.37)*1.7,a3=dot(q,vec2(.97,-.24))*4.7+tt*1.9+sin(q.y*.53)*2.1;
    normal=normalize(normal+f*.075*vec3(cos(a1)*.8-cos(a2)*.4+cos(a3)*.5,cos(a1)*.5+cos(a2)*.9-cos(a3)*.2,0.));`).replace('#include <color_fragment>',`#include <color_fragment>
    float e=-wp.y-1600.+0.;`)};
  const sea=mesh(new T.PlaneGeometry(10000,10000),seaM,[0,-2,0],0,0);sea.rotation.x=-Math.PI/2;
  {const f=mesh(new T.PlaneGeometry(5200,2580),M('#fff',{map:farT,roughness:1,metalness:0,alphaTest:.5}),[0,-.4,-1709],0,0);f.rotation.x=-Math.PI/2;
   const fm=M('#8c959c',{roughness:.8}),fd=M('#6f7a82',{roughness:.8});for(const[x,z,a,b,c,q]of[[-430,-1760,230,96,90,fm],[-285,-1760,60,84,60,fd],[-190,-1740,62,88,62,fm],[-340,-1690,330,24,70,fd],[-80,-1720,120,18,50,fm]])mesh(box(a,b,c),q,[x,b/2,z],0,0)}

  // ---- 廠區 ----
  const white=M('#e8e6ea',{roughness:.5}),dark=M('#33333a',{roughness:.6,metalness:.5}),conc=M('#a59c8c',{roughness:.95}),truss=M('#5c5e63',{roughness:.6,metalness:.55}),col=M('#a9a9a6',{roughness:.55,metalness:.4}),clad=M('#fff',{map:panel,roughness:.7,metalness:.25});
  const cy=(r,h,n=28)=>new T.CylinderGeometry(r,r,h,n);
  for(let i=0;i<7;i++){const x=44+(i%4)*21,z=-84+(i>3?22:0),h=i%3?26:32;mesh(cy(8,h),white,[x,h/2,z]);mesh(new T.SphereGeometry(8,24,10,0,7,0,1.57),white,[x,h,z]).scale.y=.45}
  for(let i=0;i<4;i++){const t=mesh(cy(4,34),white,[128+i*12,5,72],0);t.rotation.x=Math.PI/2}
  mesh(box(52,22,34),M('#d9d3da'),[150,11,-58]);mesh(box(53,3,35),dark,[150,22,-58]);mesh(box(24,12,22),M('#8f959b'),[196,6,-30]);
  { // 管線與矮牆
    const g=new T.Group();scene.add(g);for(let i=0;i<9;i++){const p=mesh(cy(.7,74,10),white,[150,3.4,2+i*3.4],g);p.rotation.z=Math.PI/2}for(let i=0;i<7;i++){mesh(box(1,5,32),dark,[116+i*11,2.5,16],g);mesh(box(1.2,1,32),dark,[116+i*11,5,16],g)}
    mesh(box(112,6,2),conc,[152,3,46],g);mesh(box(2,6,60),conc,[96,3,17],g);mesh(box(130,7,2),dark,[100,3.5,-94],g);for(let i=0;i<5;i++)mesh(cy(2.4,9,16),white,[106+i*7,4.5,58],g);merge(g)}
  // 發射座：斜面裝甲座體與導焰槽
  const mount=new T.Group();scene.add(mount);
  {const wedge=new T.CylinderGeometry(13,21,16,4,1,true);wedge.rotateY(Math.PI/4);mesh(wedge,clad,[0,8,0],mount);const top=new T.CylinderGeometry(13,13.4,2,4);top.rotateY(Math.PI/4);mesh(top,truss,[0,16.6,0],mount);
   mesh(cy(6.4,.6,32),M('#141215'),[0,17.7,0],mount);const r=mesh(new T.TorusGeometry(6.9,.8,8,32),dark,[0,17.9,0],mount);r.rotation.x=Math.PI/2;
   mesh(box(11,11,.8),M('#17131a'),[0,5.5,13.6],mount);for(const s of[-1,1]){const f=mesh(box(1.6,12,24),conc,[s*6.6,4,20],mount);f.rotation.x=.24}const rp=mesh(box(12,1,22),M('#5a4438'),[0,1.6,22],mount);rp.rotation.x=.1;
   for(const s of[-1,1])mesh(box(4,7,6),col,[s*11,18,-2],mount)}

  // ---- 塔架（一節節，可倒塌） ----
  const tower=[],TH=12,TN=12,hw=6;
  const bar=(a,b,w,m,par)=>{const d=b.clone().sub(a),o=mesh(box(w,d.length(),w),m,null,par);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
  const lampM=new T.MeshBasicMaterial({color:'#ffe9c4'}),redM=new T.MeshBasicMaterial({color:'#ff3b30'});
  function merge(group){ // 合併同材質，降低繪製次數
    const by=new Map();group.updateMatrixWorld(true);const inv=group.matrixWorld.clone().invert();
    [...group.children].forEach(o=>{if(!o.isMesh)return;let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inv.clone().multiply(o.matrixWorld));if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(g);group.remove(o)});
    for(const[m,gs]of by){const n=gs.reduce((s,g)=>s+g.attributes.position.count,0),out=new T.BufferGeometry();
      for(const[k,z]of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(n*z);let i=0;for(const g of gs){a.set(g.attributes[k].array,i);i+=g.attributes[k].array.length}out.setAttribute(k,new T.BufferAttribute(a,z))}
      mesh(out,m,null,group,!m.isMeshBasicMaterial)}
    return group}
  mesh(box(19,9,19),conc,[0,4,TZ]);
  for(let i=0;i<TN;i++){const g=new T.Group();g.position.set(0,i*TH+TH/2,TZ);scene.add(g);const h=TH/2,c=[[-hw,-hw],[hw,-hw],[hw,hw],[-hw,hw]],low=i<4;
    c.forEach(([x,z],k)=>{const[nx,nz]=c[(k+1)%4];bar(V(x,-h,z),V(x,h,z),2,col,g);bar(V(x,h,z),V(nx,h,nz),1,truss,g);
      if(low||i===4&&k===0){const p=mesh(box(k%2?.5:hw*2-1.6,TH,k%2?hw*2-1.6:.5),clad,[(x+nx)/2,0,(z+nz)/2],g)}
      else{const mx=(x+nx)/2,mz=(z+nz)/2;bar(V(x,-h,z),V(mx,0,mz),.8,truss,g);bar(V(nx,-h,nz),V(mx,0,mz),.8,truss,g);bar(V(x,h,z),V(mx,0,mz),.8,truss,g);bar(V(nx,h,nz),V(mx,0,mz),.8,truss,g);bar(V(x,0,z),V(nx,0,nz),.7,truss,g);for(const u of[-1,1]){const y=u*h/2;bar(V(x,y,z),V(mx,y+h/4,mz),.42,truss,g);bar(V(nx,y,nz),V(mx,y+h/4,mz),.42,truss,g);bar(V(x,y,z),V(nx,y,nz),.4,truss,g)}}});
    if(!low){mesh(box(3.4,TH,3),dark,[-1,0,-2],g);for(let y=-4;y<6;y+=4)mesh(box(7,.3,5),dark,[1,y,-1],g)}
    for(const s of[-1,1])mesh(box(.5,TH,.9),M('#8a5a44',{metalness:.5}),[s*(hw+1.2),0,hw-1],g);
    if(i%2&&!low)for(const x of[-hw,hw])mesh(box(.7,1.6,.7),lampM,[x*1.12,0,hw*1.15],g);
    merge(g);g.userData={home:g.position.clone()};tower.push(g)}
  const cap=tower[TN-1];
  mesh(box(15.5,9,15.5),M('#d6bcae',{map:panel,roughness:.75,metalness:.2}),[0,4.4,0],cap);mesh(box(16,.8,16),truss,[0,9.2,0],cap);
  {const g=new T.Group();cap.add(g);for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]]){const L=16,o=mesh(box(a?.18:L,.18,a?L:.18),col,[a*7.8,11.4,b*7.8],g);for(let k=-3;k<=3;k++)mesh(box(.18,2,.18),col,[a?a*7.8:k*2.6,10.5,a?k*2.6:b*7.8],g)}merge(g)}
  mesh(box(.5,13,.5),col,[-4,15,-4],cap);mesh(new T.SphereGeometry(.8,10,8),redM,[-4,22,-4],cap,0);
  { // 低處的連接臂，收在側面
    const g=new T.Group();g.position.set(-8,58,TZ);scene.add(g);for(const z of[-2.4,2.4]){bar(V(0,0,z),V(-27,0,z),.8,truss,g);bar(V(0,-8,z),V(-14,-1,z),.8,truss,g);for(let i=0;i<9;i++)bar(V(-i*3,0,z),V(-i*3-1.5,-2.6,z),.4,truss,g);bar(V(0,-2.6,z),V(-27,-2.6,z),.6,truss,g)}mesh(box(9,2.2,6),truss,[-24,1,0],g);merge(g);g.userData.home=g.position.clone()}
  // 風向袋
  const sock=new T.Group();sock.position.set(5,19,5);cap.add(sock);mesh(cy(.2,10,6),white,[5,14,5],cap);
  const sockSeg=[];for(let i=0;i<5;i++){const r=1.5-i*.2,s=new T.Mesh(new T.CylinderGeometry(r-.2,r,2.6,12,1,true),M(i%2?'#fff':'#ff5a36',{side:T.DoubleSide}));s.rotation.x=Math.PI/2;const p=new T.Group();p.position.z=i?2.5:0;s.position.z=1.3;p.add(s);(sockSeg[i-1]||sock).add(p);sockSeg.push(p)}
  // 夾臂
  const armM=M('#3f4147',{roughness:.5,metalness:.6}),railM=M('#b99a68',{roughness:.4,metalness:.5});
  const carriage=new T.Group();carriage.position.set(0,ARM_Y-5,TZ);scene.add(carriage);
  for(const y of[4,-7,-19]){mesh(box(17,1.6,2),armM,[0,y,hw+1.4],carriage);for(const s of[-1,1])mesh(box(1.6,1.6,15),armM,[s*8.2,y,.5],carriage)}
  for(const s of[-1,1]){bar(V(s*7,4,hw+1.4),V(s*7,-19,hw+1.4),1.6,armM,carriage);bar(V(s*7,-7,hw+1.4),V(0,4,hw+1.4),.9,armM,carriage);bar(V(s*7,-19,hw+1.4),V(0,-7,hw+1.4),.9,armM,carriage);bar(V(s*8.2,-19,-6),V(s*8.2,4,6),.9,armM,carriage)}merge(carriage);
  // 夾臂：上弦平直、下弦往塔架加深的三角桁架
  const arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*GAP,ARM_Y,PIV);const X=s*1.7,low=z=>z<9?lerp(-17,-7.6,z/9):lerp(-7.6,-5.4,(z-9)/21),N=8,zs=Array.from({length:N+1},(_,i)=>i*30/N);
    for(const x of[-1.4,1.4]){mesh(box(.9,1.3,34),armM,[X+x,-.75,17],g);for(let i=0;i<N;i++){const a=zs[i],b=zs[i+1];bar(V(X+x*.8,low(a),a),V(X+x*.8,low(b),b),.85,armM,g);bar(V(X+x*.8,low(b),b),V(X+x,-.9,b),.55,armM,g);bar(i%2?V(X+x*.8,low(a),a):V(X+x,-.9,a),i%2?V(X+x,-.9,b):V(X+x*.8,low(b),b),.6,armM,g)}bar(V(X+x*.8,low(30),30),V(X+x,-.9,34),.7,armM,g)}
    for(const z of zs){bar(V(X-1.4,-.9,z),V(X+1.4,-.9,z),.4,armM,g);bar(V(X-1.1,low(z),z),V(X+1.1,low(z),z),.4,armM,g)}
    mesh(box(1.1,.7,25),railM,[s*.6,.25,20],g);for(let i=0;i<7;i++)mesh(box(.12,1.2,.12),railM,[X+s*1.5,.5,4+i*4.6],g);mesh(box(.12,.12,30),railM,[X+s*1.5,1.1,18],g);
    const tube=(a,b,r)=>{const d=b.clone().sub(a),o=mesh(cy(r,d.length(),12),armM,null,g);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};
    for(const x of[-1.4,1.4]){tube(V(X+x,-17,.4),V(X+x*.8,-1.6,11),.62);tube(V(X+x,-17,.4),V(X+x*.8,-7.6,15),.5)}tube(V(X-1.6,-17,.4),V(X+1.6,-17,.4),.7);
    mesh(box(1.3,.18,28),truss,[X+s*2.3,-1.5,16],g);for(let i=0;i<8;i++)mesh(box(.1,1.3,.1),railM,[X+s*2.9,-.9,3+i*3.7],g);mesh(box(.1,.1,28),railM,[X+s*2.9,-.3,16],g);
    mesh(box(1.3,1.3,1.3),lampM,[X,-2.2,34],g);merge(g);scene.add(g);g.userData={home:g.position.clone(),s};return g});
  const setArms=a=>arms.forEach(g=>{if(!g.userData.off)g.rotation.set(0,g.userData.s*a,0)});

  // ---- 火箭 ----
  const rocket=new T.Group();scene.add(rocket);const hull=new T.Group();rocket.add(hull);
  const steelM=M('#fff',{map:steel,metalness:.88,roughness:.27,envMapIntensity:1.45,bumpMap:steel,bumpScale:.35});
  const boostM=M('#fff',{map:steelBT,metalness:.86,roughness:.29,envMapIntensity:1.4,bumpMap:steel,bumpScale:.35});
  mesh(new T.CylinderGeometry(R,R,LEN+TOP-7,64,1),boostM,[0,(TOP-3-LEN)/2-.5,0],hull);
  { // 頂部開放式桁架環
    const g=new T.Group();hull.add(g);const y0=TOP-5,y1=TOP-1.6,r1=new T.TorusGeometry(R*.97,.22,8,48);r1.rotateX(Math.PI/2);mesh(r1,dark,[0,y1,0],g);for(let i=0;i<20;i++){const a=i*.314,b=a+.157,c=a-.157,p=(q,y)=>V(Math.cos(q)*R*.97,y,Math.sin(q)*R*.97);bar(p(a,y0),p(b,y1),.24,dark,g);bar(p(a,y0),p(c,y1),.24,dark,g)}merge(g);
    const d=new T.SphereGeometry(R*.93,32,8,0,6.283,0,1.57);d.scale(1,.35,1);mesh(d,steelM,[0,y0-.2,0],hull)}
  // 三片六角格柵翼
  const finM=M('#26262b',{roughness:.65,metalness:.6});
  for(const a of[0,1.5708,3.1416]){const g=new T.Group();g.rotation.y=-a;g.position.y=1.9+1.2;const c=R+4.3,S=3.1,hx=k=>V(c+Math.cos(k*1.0472)*S,0,Math.sin(k*1.0472)*S);
    const wall=(p,q,t=.2)=>{const d=q.clone().sub(p),o=mesh(box(d.length(),1.2,t),finM,null,g);o.position.copy(p).addScaledVector(d,.5);o.rotation.y=-Math.atan2(d.z,d.x)};
    for(let k=0;k<6;k++)wall(hx(k),hx(k+1),.4);
    for(let d=0;d<3;d++)for(let i=-4;i<=4;i++){const n=d*1.0472+.5236,o=i*.62,L=(S*.866*2-Math.abs(o))/1.732*1;const nx=Math.cos(n),nz=Math.sin(n);if(Math.abs(o)<S*.85){const h=S-Math.abs(o)*.577;wall(V(c+nx*o-nz*h,0,nz*o+nx*h),V(c+nx*o+nz*h,0,nz*o-nx*h),.12)}}
    const sh=mesh(cy(.75,2.6,12),dark,[R+.6,0,0],g);sh.rotation.z=Math.PI/2;hull.add(g);merge(g)}
  for(const s of[-1,1]){const p=mesh(cy(.75,2,14),dark,[s*(R+.9),0,0],hull);p.rotation.z=Math.PI/2}
  // 下半部縱向導流罩與管線
  {const g=new T.Group();hull.add(g);for(const a of[.55,2.6,3.7,5.75]){const q=new T.Group();q.rotation.y=-a;g.add(q);const s=new T.CylinderGeometry(.55,.8,27,10,1);s.scale(1,1,1.7);mesh(s,steelM,[R+.05,-LEN+18,0],q);const t=new T.ConeGeometry(.55,4,10);t.scale(1,1,1.7);mesh(t,steelM,[R+.05,-LEN+33.4,0],q)}
   for(const a of[.95,4.1]){const q=new T.Group();q.rotation.y=-a;g.add(q);mesh(box(.5,LEN-8,.7),truss,[R+.1,-LEN/2+1,0],q);for(let i=0;i<22;i++)mesh(box(.7,.4,1.1),steelM,[R+.1,-LEN+7+i*2.4,0],q)}}
  // 引擎艙與 33 具噴嘴
  const sootM=M('#1b1719',{roughness:.8,metalness:.35}),bellM=M('#57504e',{metalness:.75,roughness:.45,side:T.DoubleSide});
  mesh(new T.CylinderGeometry(R*1.03,R*1.06,4.4,48),sootM,[0,-LEN+2,0],hull);
  {const g=new T.Group();hull.add(g);const bell=(x,z,r,h)=>mesh(new T.CylinderGeometry(r*.5,r,h,14,1,true),bellM,[x,-LEN-h/2,z],g);for(let i=0;i<20;i++){const a=i*.31416;mesh(new T.CylinderGeometry(.42,.68,2.6,10,1),sootM,[Math.cos(a)*R*.98,-LEN-.9,Math.sin(a)*R*.98],g)}
   for(let i=0;i<10;i++)bell(Math.cos(i*.628)*3.05,Math.sin(i*.628)*3.05,.62,2);for(let i=0;i<3;i++)bell(Math.cos(i*2.094)*1.15,Math.sin(i*2.094)*1.15,.62,2);merge(g)}
  const bayM=new T.MeshBasicMaterial({color:'#000',fog:false}),bay=new T.Mesh(new T.CircleGeometry(R*.9,32),bayM);bay.rotation.x=Math.PI/2;bay.position.y=-LEN-.3;hull.add(bay);
  const bodyB=new T.Group();[...hull.children].forEach(o=>bodyB.add(o));hull.add(bodyB);
  // ---- 飛船（上節）：原點為掛點，隔熱瓦朝 +z，襟翼在 ±x ----
  const bodyS=new T.Group(),flaps=[];hull.add(bodyS);bodyS.visible=false;const SL=37;
  {const tile=tex(512,1024,(g,w,h)=>{g.fillStyle='#1b1c20';g.fillRect(0,0,w,h);const a=11,b=a*.866;for(let r=0;r*a*1.5<h+a;r++)for(let c=0;c*b*2<w+b*2;c++){const x=c*b*2+(r%2?b:0),y=r*a*1.5,v=rnd(36,62)+(rnd()<.04?34:0);g.fillStyle=`rgb(${v},${v},${v+4})`;g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+Math.sin(k*1.0472)*(a-.9),y+Math.cos(k*1.0472)*(a-.9));g.fill()}
      for(let i=0;i<50;i++){g.fillStyle=`rgba(${rnd()<.5?'150,140,128':'96,72,58'},${rnd(.04,.16)})`;g.fillRect(rnd(w),rnd(h),rnd(4,30),rnd(60,360))}}),
    tileM=M('#fff',{map:tile,roughness:.62,metalness:.15}),flapM=M('#232428',{roughness:.6,metalness:.25}),skinM=M('#e6e2df',{map:steel,metalness:.86,roughness:.3,envMapIntensity:1.4,bumpMap:steel,bumpScale:.3}),black=M('#141316',{roughness:.85,side:T.DoubleSide});
   const og=e=>Array.from({length:19},(_,i)=>{const t=i/18;return new T.Vector2(Math.max(.02,(R+e)*Math.pow(1-Math.pow(t,1.9),.62)),2+t*(13+e))});
   mesh(new T.CylinderGeometry(R,R,SL+2,56,1,true),skinM,[0,(2-SL)/2,0],bodyS);mesh(new T.LatheGeometry(og(0),56),skinM,null,bodyS);
   const A0=-1.72,A=3.44;mesh(new T.CylinderGeometry(R+.07,R+.07,SL+2,40,1,true,A0,A),tileM,[0,(2-SL)/2,0],bodyS);mesh(new T.LatheGeometry(og(.07),40,A0,A),tileM,null,bodyS);
   const flap=(s,pts,x,y,z,aft)=>{const sh=new T.Shape();pts.forEach(([a,b],i)=>i?sh.lineTo(a*s,b):sh.moveTo(a*s,b));const e=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1});e.translate(0,0,-.35);const p=new T.Group();p.position.set(s*x,y,z);mesh(e,flapM,null,p);mesh(cy(.62,aft?14.6:7,12),flapM,[0,aft?-28.6-y:6.4-y,0],p);bodyS.add(p);flaps.push({p,s,aft})};
   for(const q of[-1,1]){flap(q,[[0,-15],[0,0],[1.4,-.6],[4.6,-6],[4.6,-15]],R*.97,-21.3,-.9,true);flap(q,[[0,-7],[0,0],[1.1,-.3],[4.1,-4.6],[4.1,-7.6]],R*.86,10,-1.4,false);
     const pin=mesh(cy(.7,1.8,14),dark,[q*(R+.7),0,0],bodyS);pin.rotation.z=Math.PI/2}
   {const g=new T.Group();bodyS.add(g);for(const a of[-.5,.42]){const q=new T.Group();q.rotation.y=Math.PI/2+a;g.add(q);mesh(box(.45,SL-4,.7),skinM,[R+.12,-SL/2+1,0],q)}for(const y of[-SL+7,-SL+14,-12]){const r=new T.TorusGeometry(R+.03,.09,6,48);r.rotateX(Math.PI/2);mesh(r,truss,[0,y,0],g)}merge(g)}
   mesh(new T.CylinderGeometry(R*.97,R*.97,4,40,1,true),black,[0,-SL+2,0],bodyS);const bk=mesh(new T.CircleGeometry(R*.97,40),black,[0,-SL+4,0],bodyS);bk.rotation.x=Math.PI/2;
   {const g=new T.Group();bodyS.add(g);const bell=(x,z,r,L,y)=>mesh(new T.CylinderGeometry(r*.32,r,L,20,1,true),bellM,[x,y-L/2,z],g);for(let i=0;i<3;i++){const a=i*2.0944+.5236;bell(Math.cos(a)*2.75,Math.sin(a)*2.75,1.25,3.4,-SL+3.7)}for(const[x,z]of[[1.05,-.6],[-1.05,-.6],[0,1.2]])bell(x,z,.62,2.4,-SL+2.6);merge(g)}}
  let isShip=false;
  // 尾焰
  const flU={t:{value:0},p:{value:1},hot:{value:0}};
  // 甲烷引擎尾焰：近噴口藍紫、尾端轉粉橘，邊緣破碎半透明
  const flame=(r0,r1,L,k)=>{const g=new T.CylinderGeometry(r0,r1,L,14,22,true);g.translate(0,-L/2,0);const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide,fog:false,uniforms:{...flU,k:{value:k},sd:{value:rnd(50)}},
    vertexShader:`varying float v,h;varying vec3 n,e,q;uniform float t,p,sd;void main(){v=1.-uv.y;h=uv.x;q=position;float w=v*v;q.x+=(sin(v*9.-t*11.+sd)*.5+sin(v*23.-t*19.+sd*2.)*.22)*w*1.6;q.z+=(cos(v*8.-t*10.+sd*3.)*.5)*w*1.6;q.y*=p;vec4 m=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying float v,h;varying vec3 n,e,q;uniform float t,k,p,sd,hot;
    float H(vec2 a){return fract(sin(dot(a,vec2(12.9,78.2)))*43758.5);}float N(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
    void main(){float f=pow(abs(dot(n,e)),1.2);vec2 u=vec2(abs(h-.5)*7.+sd,v*15.-t*13.);float z=N(u)*.6+N(u*2.3)*.4;float cut=smoothstep(v*1.15-.28,v*1.15+.25,z+.12);
    vec3 c=mix(vec3(.86,.9,1.),vec3(.46,.47,1.),smoothstep(0.,.22,v));c=mix(c,vec3(.78,.56,.98),smoothstep(.25,.6,v));c=mix(c,vec3(1.,.6,.5),smoothstep(.6,1.,v));c=mix(c,mix(vec3(1.,.9,.7),vec3(1.,.5,.18),v),hot);
    float d=.8+1.5*pow(.5+.5*cos(v*44.-.6),7.)*(1.-smoothstep(.12,.8,v));c=mix(c,vec3(1.,.5,.2),smoothstep(.35,.9,N(vec2(h*9.+sd,t*7.)))*(1.-smoothstep(.02,.13,v))*.75);float a=f*cut*k*d*(1.-smoothstep(.55,1.,v))*min(p*1.6,1.);gl_FragColor=vec4(c*a,a*.55);}`}));m.position.y=-LEN-1.8;m.renderOrder=5;hull.add(m);return m};
  const flames=[0,1,2].map(i=>{const f=flame(.55,1.5,52,1.15);f.userData={x:Math.cos(i*2.094)*1.15,z:Math.sin(i*2.094)*1.15};return f});
  const glow=new T.PointLight('#ffb27a',0,260,1.6);scene.add(glow);
  // 外圈 10 具引擎（異常時只剩半圈）
  const ringF=[];for(let i=0;i<10;i++){const a=i*.628,f=flame(.55,1.3,40,1);f.position.x=Math.cos(a)*3.05;f.position.z=Math.sin(a)*3.05;f.userData.a=a;ringF.push(f)}
  // 高空：地球弧面與分離的上節
  const HI=9000,ER=12000,earthT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#1d5f8c';g.fillRect(0,0,w,h);
    const blob=(c,x,y,r,n)=>{g.fillStyle=c;for(let i=0;i<n;i++){g.beginPath();g.ellipse(x+rnd(-r,r),y+rnd(-r,r)*1.3,rnd(r*.2,r*.6),rnd(r*.15,r*.45),rnd(3),0,7);g.fill()}};
    for(let y=-40;y<h+60;y+=36){const x=w*.36+Math.sin(y*.012)*70+Math.sin(y*.05)*16;g.fillStyle='#d8c493';g.beginPath();g.ellipse(x-60,y,70,40,0,0,7);g.fill()}
    for(let y=-40;y<h+60;y+=30){const x=w*.36+Math.sin(y*.012)*70+Math.sin(y*.05)*16;g.fillStyle='#7f8f58';g.fillRect(0,y-20,x-6,40)}
    blob('#6d7f4a66',w*.15,h*.5,260,60);blob('#a4965f55',w*.18,h*.5,280,50);blob('#2f7ea655',w*.7,h*.5,330,40);
    for(let i=0;i<230;i++){const x=rnd(w),y=rnd(h),r=rnd(10,60);for(let j=0;j<6;j++){g.globalAlpha=rnd(.1,.4);const q=rnd(r*.5,r);g.drawImage(puff0,x+rnd(-r,r)*1.6,y+rnd(-r,r)*.5,q*2,q*1.1)}}g.globalAlpha=1});
  const earthG=new T.SphereGeometry(ER,96,40,0,6.2832,0,.36);{const p=earthG.attributes.position,u=earthG.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/8600,.5-p.getZ(i)/8600)}
  const earthM=new T.MeshBasicMaterial({map:earthT,fog:false}),earth=new T.Mesh(earthG,earthM);earth.visible=false;scene.add(earth);
  let shipF;const ship=new T.Group();ship.visible=false;scene.add(ship);{const c=bodyS.clone();c.visible=true;c.position.y=11;c.rotation.y=.6;ship.add(c)}
  {const g=new T.ConeGeometry(4.5,30,20,1,true);g.rotateX(Math.PI);const f=new T.Mesh(g,new T.MeshBasicMaterial({color:'#7fa8ff',transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));f.position.y=-41;ship.add(f);shipF=f}
  // 落點指示圈
  const aim=new T.Group();scene.add(aim);const aimM=new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.9,depthTest:false,fog:false});
  const ar=new T.Mesh(new T.RingGeometry(4,4.9,40),aimM);ar.rotation.x=-Math.PI/2;ar.renderOrder=9;aim.add(ar);
  const al=new T.Mesh(box(.35,1,.35),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.35,depthTest:false,fog:false}));al.renderOrder=9;aim.add(al);

  // ---- 粒子 ----
  function pool(N,add){const g=new T.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*4),siz=new Float32Array(N*2);
    g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('col',new T.BufferAttribute(col,4));g.setAttribute('siz',new T.BufferAttribute(siz,2));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:{s:{value:600},m:{value:puffT},fc:{value:C('#fff')},fd:{value:0}},
      vertexShader:'attribute vec4 col;attribute vec2 siz;uniform float s,fd;varying vec4 c;varying float a,f;void main(){c=col;a=siz.y;vec4 m=modelViewMatrix*vec4(position,1.);float q=fd*m.z;f=exp(-q*q);gl_PointSize=siz.x*s/max(1.,-m.z);gl_Position=projectionMatrix*m;}',
      fragmentShader:`uniform sampler2D m;uniform vec3 fc;varying vec4 c;varying float a,f;void main(){vec2 p=gl_PointCoord-.5;float x=cos(a),y=sin(a);p=mat2(x,y,-y,x)*p*1.02+.5;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)discard;vec4 tx=texture2D(m,p);float k=tx.a;${add?'gl_FragColor=vec4(c.rgb*k*k*c.a*2.*f,1.);':'gl_FragColor=vec4(mix(fc,c.rgb*(.6+tx.r*.45),f),k*c.a);'}}`});
    const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=add?7:6;scene.add(o);const P=[];for(let i=0;i<N;i++)P.push({l:0});let n=0;
    return{m,add(x,y,z,vx,vy,vz,l,s0,s1,c0,c1,a=1,dr=.6,up=0){const p=P[n=(n+1)%N];Object.assign(p,{x,y,z,vx,vy,vz,l,L:l,s0,s1,c0,c1,a,dr,up,r:rnd(6.3),w:rnd(-.25,.25)})},
      clear(){P.forEach(p=>p.l=0)},
      step(dt,wx,wz){for(let i=0;i<N;i++){const p=P[i];if(p.l<=0){siz[i*2]=0;continue}p.l-=dt;const k=Math.exp(-p.dr*dt);p.vx=wx+(p.vx-wx)*k;p.vz=wz+(p.vz-wz)*k;p.vy=p.vy*k+p.up*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<1){p.y=1;p.vy=Math.abs(p.vy)*.2}p.r+=p.w*dt;
        const t=1-Math.max(p.l,0)/p.L;pos[i*3]=p.x;pos[i*3+1]=p.y;pos[i*3+2]=p.z;siz[i*2]=lerp(p.s0,p.s1,Math.sqrt(t));siz[i*2+1]=p.r;
        for(let j=0;j<3;j++)col[i*4+j]=lerp(p.c0[j],p.c1[j],t);col[i*4+3]=p.a*Math.min(1,t*9)*(1-t)}
        for(const k in g.attributes)g.attributes[k].needsUpdate=true}}}
  const fire=pool(900,true),smoke=pool(1100,false);let shade=1;
  const gray=(a,b=a,c=a)=>[a*shade,b*shade,c*shade];

  // ---- 雨絲／風線 ----
  const SN=700,sp=new Float32Array(SN*6),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));
  const streakM=new T.LineBasicMaterial({color:'#fff',transparent:true,opacity:.3,fog:false,depthWrite:false}),streak=new T.LineSegments(sg,streakM);streak.frustumCulled=false;scene.add(streak);
  const drops=Array.from({length:SN},()=>[rnd(-1,1),rnd(-1,1),rnd(-1,1)]);
  // 雲
  const clouds=[];for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cloudT[i%3],transparent:true,depthWrite:false,opacity:.5}));const q=rnd(110,300);s.scale.set(q*2*(i%2?1:-1),q,1);s.position.set(rnd(-900,900),rnd(230,560),rnd(-1000,-90));scene.add(s);clouds.push(s)}
  // 閃電
  const bolt=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#dfe6ff',fog:false}));bolt.visible=false;scene.add(bolt);
  const shock=new T.Mesh(new T.RingGeometry(.86,1,64),new T.MeshBasicMaterial({color:'#fff',transparent:true,side:T.DoubleSide,depthWrite:false}));shock.rotation.x=-Math.PI/2;shock.visible=false;scene.add(shock);let shockT=9;
  const scorch=mesh(new T.CircleGeometry(48,40),new T.MeshBasicMaterial({color:'#140d10',transparent:true,opacity:.72,map:puffT}),[0,.4,0],0,0);scorch.rotation.x=-Math.PI/2;scorch.visible=false;

  // ---- 殘骸 ----
  const debris=[],fires=[];
  const fling=(o,v,w,r=1.5)=>debris.push({o,v,w,r,own:false});
  const chunkG=[new T.CylinderGeometry(R,R,11,14,1,true,0,2.1),new T.CylinderGeometry(R,R,16,14,1,true,0,3.4),new T.CylinderGeometry(R,R,7,14,1,true,0,1.3),box(3,.6,4),box(1,1,7)];
  const chunkM=M('#fff',{map:steel,metalness:.7,roughness:.45,side:T.DoubleSide}),burnt=M('#2b2226',{metalness:.4,side:T.DoubleSide});
  function shatter(p,vy=0){for(let i=0;i<34;i++){const o=mesh(chunkG[i%5],i%3?chunkM:burnt,[p.x+rnd(-5,5),Math.max(4,p.y-rnd(LEN)),p.z+rnd(-5,5)]);o.rotation.set(rnd(6),rnd(6),rnd(6));if(i>14)o.scale.setScalar(rnd(.35,.8));const a=rnd(6.283),s=rnd(8,46);
    debris.push({o,v:V(Math.cos(a)*s,rnd(8,52)+vy,Math.sin(a)*s),w:V(rnd(-5,5),rnd(-5,5),rnd(-5,5)),r:1.6,own:true,smoke:i<12})}}
  function boom(p,k=1){
    for(let i=0;i<150*k;i++){const a=rnd(6.283),b=rnd(-.2,1.4),s=rnd(8,58)*Math.sqrt(k);const l=rnd(.7,2.3);fire.add(p.x+rnd(-6,6),Math.max(2,p.y+rnd(-8,8)),p.z+rnd(-6,6),Math.cos(a)*Math.cos(b)*s,Math.sin(b)*s,Math.sin(a)*Math.cos(b)*s,l,rnd(8,16)*k,rnd(26,48)*k,[1,.72,.34],[.55,.08,.01],.8,1.7,9)}
    for(let i=0;i<130*k;i++){const a=rnd(6.283),s=rnd(6,40)*Math.sqrt(k),g=rnd(.1,.3);smoke.add(p.x+rnd(-8,8),Math.max(2,p.y+rnd(-6,14)),p.z+rnd(-8,8),Math.cos(a)*s,rnd(4,44)*k,Math.sin(a)*s,rnd(3.5,8.5),rnd(10,20)*k,rnd(45,85)*k,[g*1.6,g*.9,g*.6],gray(g+.18),.8,1.1,3)}
    for(let i=0;i<60*k;i++){const a=rnd(6.283),s=rnd(40,100);fire.add(p.x,p.y,p.z,Math.cos(a)*s,rnd(10,70),Math.sin(a)*s,rnd(.6,1.6),2.6,.6,[1,.8,.45],[1,.25,.05],1,.5,-24)}
    if(k>=.9){shock.position.set(p.x,Math.max(1.5,p.y>40?p.y:1.5),p.z);shockT=0;shock.visible=true}
    boomL=1*k;glow.position.copy(p).y+=10}
  let boomL=0,shake=0;
  function burn(x,y,z,s){fires.push({x,y,z,s})}
  function breakArm(i,dir){const g=arms[i];if(g.userData.off)return;g.userData.off=true;fling(g,V(dir*rnd(6,12),rnd(2,6),rnd(2,8)),V(rnd(.3,.8),rnd(-.4,.4),-dir*rnd(.5,1)),3)}
  function collapse(y,dx){const s=clamp(Math.floor(y/TH),2,TN-2);for(let i=s;i<TN;i++)fling(tower[i],V(dx*(i-s+1)*1.5+rnd(-2,2),rnd(2,9),rnd(-6,-1)*(1+(i-s)*.35)),V(rnd(-.5,.1)*1.2,rnd(-.3,.3),-dx*rnd(.1,.5)),5);
    if(s*TH<ARM_Y+4){carriage.userData.off=true;fling(carriage,V(dx*3,3,-3),V(-.4,.2,.2),4);breakArm(0,-1);breakArm(1,1)}burn(0,s*TH,TZ,.8)}
  function reset(){debris.forEach(d=>{if(d.own)scene.remove(d.o)});debris.length=0;fires.length=0;fire.clear();smoke.clear();
    tower.forEach(g=>{g.position.copy(g.userData.home);g.rotation.set(0,0,0)});arms.forEach(g=>{g.position.copy(g.userData.home);g.userData.off=false;g.rotation.set(0,0,0)});
    carriage.position.set(0,ARM_Y-5,TZ);carriage.rotation.set(0,0,0);carriage.userData.off=false;scorch.visible=false;mount.visible=true;mount.rotation.set(0,0,0);rocket.visible=true;shock.visible=false;shockT=9;boomL=0;shake=0}

  // ---- 天候 ----
  const PAL={dawn:['#3f73a6','#a3bccb','#ffb287','#ffb866',[-.72,.05,-.62],'#ffc79a',2.3,'#b4c0d8',1.05,'#5b7d92'],
    noon:['#1f5ca8','#5f9ad2','#bcd3e3','#fff2d0',[.62,.5,-.62],'#fff1da',3.2,'#cfe6f5',1.15,'#3d5f60'],
    dusk:['#2b2454','#a83f5e','#ff9348','#ff8a3a',[.62,.1,-.78],'#ffab70',2.5,'#b795b8',1,'#28476a'],
    night:['#050818','#0f1838','#2b3a63','#8fa5d8',[.5,.5,-.7],'#a9bcff',.75,'#4c5c92',.75,'#0c1c33']};
  const WX={clear:['#fff',0,1,1,.00075],rain:['#75848d',.7,.4,.95,.0021],fog:['#a4a9b2',.55,.35,.95,.0062],storm:['#39414d',.82,.22,.7,.0025]};
  const S={wx:'clear',time:'dawn',lamp:0};
  function setSky(time,wx){S.wx=wx;S.time=time;const p=PAL[time],w=WX[wx],night=time==='night';let gc=C(w[0]);if(night)gc.multiplyScalar(.22);
    const mix=h=>{const c=new T.Color().setStyle(h,T.LinearSRGBColorSpace),q=new T.Color().setStyle('#'+gc.getHexString(),T.LinearSRGBColorSpace);return c.lerp(q,w[1])};
    skyU.top.value.copy(mix(p[0]));skyU.mid.value.copy(mix(p[1]));skyU.hor.value.copy(mix(p[2]));raw(skyU.sunC,p[3]);if(time==='dawn')skyU.sunC.value.multiplyScalar(.55);skyU.sunC.value.multiplyScalar(1-w[1]);skyU.sun.value.set(...p[4]);skyU.star.value=night&&wx==='clear'?1:night?.2:0;
    S.base=['top','mid','hor'].map(k=>skyU[k].value.clone());S.star=skyU.star.value;S.fd=w[4];S.night=night;S.tint=time==='dawn'?[1.04,.9,.88]:time==='dusk'?[1.05,.86,.8]:[1,1,1];earthM.color.set(night?'#4a5a86':time==='noon'?'#fff':'#e2cfcf');
    const fc=skyU.hor.value;scene.fog.color.setRGB(fc.r,fc.g,fc.b,T.SRGBColorSpace);scene.fog.density=w[4];
    [fire,smoke].forEach(q=>{q.m.uniforms.fc.value.copy(fc);q.m.uniforms.fd.value=w[4]});
    sun.color.set(p[5]);sun.intensity=p[6]*w[2];hemi.color.set(p[7]).lerp(gc,w[1]*.6);hemi.groundColor.set(night?'#1a1c2a':'#8a7560');hemi.intensity=p[8]*w[3];
    S.sd=time==='dusk'?V(.85,.42,.2):time==='noon'?V(.75,.8,.12):V(-.8,.45,.25);S.sd.normalize();seaM.color.set(p[9]).lerp(gc,w[1]*.4);
    shade=night?.4:lerp(1,.6,w[1]);ren.toneMappingExposure=night?1.15:1;S.lamp=night||wx==='storm'?1:0;lampM.color.set(S.lamp?'#fff3d6':'#d9d2c8');
    clouds.forEach((c,i)=>{c.visible=wx==='clear'?i<16:true;c.material.color.set(p[2]).lerp(C('#fff'),time==='noon'?.95:.55).lerp(gc,w[1]).multiplyScalar(night?.35:1);c.material.opacity=wx==='clear'?.92:.85});
    streakM.opacity=wx==='rain'||wx==='storm'?.34:.2;streakM.color.set(night?'#93a5cc':'#fff');
    const es=new T.Scene();const sk=sky.clone();es.add(sk);const fl=new T.Mesh(new T.CircleGeometry(3500,24),new T.MeshBasicMaterial({color:C(night?'#151824':'#6d5f55')}));fl.rotation.x=-Math.PI/2;fl.position.y=-60;es.add(fl);
    if(envRT)envRT.dispose();envRT=pm.fromScene(es,0,1,5000);scene.environment=envRT.texture}

  function resize(){const w=innerWidth||360,h=innerHeight||640,d=Math.min(devicePixelRatio||1,w<800?2:1.75)*quality;ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?58:48;cam.updateProjectionMatrix();const s=h*d/(2*Math.tan(cam.fov*Math.PI/360));fire.m.uniforms.s.value=smoke.m.uniforms.s.value=s}
  let quality=1;addEventListener('resize',resize);resize();

  const SPC=['#01030a','#0a2c66','#a9d6f2'].map(h=>new T.Color().setStyle(h,T.LinearSRGBColorSpace)),SPN=['#010207','#040c22','#2c4a86'].map(h=>new T.Color().setStyle(h,T.LinearSRGBColorSpace));
  function high(g){const k=g.hi||0,on=!!g.space;earth.visible=on;ship.visible=on&&g.stage==='boost'&&g.t<10;
    ['top','mid','hor'].forEach((n,i)=>skyU[n].value.copy(S.base[i]).lerp((S.night?SPN:SPC)[i],k));skyU.star.value=Math.max(S.star,smooth(.6,.9,k)*.9);
    skyU.dip.value=on?.255:0;skyU.wid.value=on?lerp(1,2.6,k):1;
    const q=S.fd*(on?lerp(.25,.03,k):lerp(1,.2,smooth(500,2000,g.pos.y)));{const u=on?0:smooth(200,900,g.pos.y)*.8,a=S.base[2],b=S.base[1];FC.copy(a).lerp(b,u);scene.fog.color.setRGB(FC.r,FC.g,FC.b,T.SRGBColorSpace);fire.m.uniforms.fc.value.copy(FC);smoke.m.uniforms.fc.value.copy(FC)}scene.fog.density=q;fire.m.uniforms.fd.value=smoke.m.uniforms.fd.value=q;
    if(on){earth.position.set(0,HI-ER-lerp(230,470,k),0);earth.rotation.y=0;if(ship.visible){const q=Math.max(0,g.t-.7),s=q*q*9+q*5;ship.position.set(HX+Math.sin(.95)*(61+s),HI+Math.cos(.95)*(61+s),-s*.16);ship.rotation.z=-.95-q*.015;shipF.material.opacity=smooth(.3,.8,g.t)*.55}}}
  const HX=0,FC=new T.Color();
  let tt=0,boltT=3,flashV=0;const cp=V(0,0,0),q1=new T.Quaternion(),eu=new T.Euler();
  const halo=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,g=>{const k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'rgba(255,255,255,1)');k.addColorStop(.18,'rgba(255,255,255,.55)');k.addColorStop(.5,'rgba(255,255,255,.13)');k.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=k;g.fillRect(0,0,128,128)}),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));halo.position.y=-LEN-5;halo.renderOrder=6;hull.add(halo);
  const plasma=new T.Sprite(new T.SpriteMaterial({map:halo.material.map,color:'#ff7a4a',blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));plasma.renderOrder=4;plasma.visible=false;scene.add(plasma);
  const shellU={h:{value:0},t:flU.t},shell=new T.Mesh(new T.CylinderGeometry(R+.9,R+.7,SL+13,40,1,true,-1.9,3.8),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,uniforms:shellU,
    vertexShader:'varying vec2 u;varying vec3 n,e;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader:'varying vec2 u;varying vec3 n,e;uniform float h,t;void main(){float b=pow(max(0.,1.-abs(u.x-.5)*2.),.8),r=pow(1.-abs(dot(n,e)),1.6);float k=.8+.2*sin(u.y*60.+t*23.)*sin(u.y*17.-t*31.);vec3 c=mix(vec3(1.,.55,.2),vec3(1.,.2,.55),smoothstep(.25,.7,h));c=mix(c,vec3(1.,.86,.9),r*smoothstep(.4,1.,h)*.8);gl_FragColor=vec4(c*h*k*(b*.38+r*b*1.5)*smoothstep(0.,.06,u.y)*smoothstep(0.,.08,1.-u.y),1.);}'}));shell.position.y=(9-SL)/2;shell.renderOrder=5;bodyS.add(shell);
  function setVehicle(v){isShip=!!v;LEN=isShip?37:62;bodyB.visible=!isShip;bodyS.visible=isShip;const P=isShip?[[1.05,-.6],[-1.05,-.6],[0,1.2]]:[0,1,2].map(i=>[Math.cos(i*2.094)*1.15,Math.sin(i*2.094)*1.15]);flames.forEach((f,i)=>{f.userData={x:P[i][0],z:P[i][1]};f.position.y=isShip?-LEN+.1:-LEN-1.8});halo.position.y=isShip?-LEN-1:-LEN-5}
  const warm=C('#ffc98a'),pinkC=C('#ff3d92');let ign=0;
  let lickT=2;
  // 竄出的橘黃火團，順風飄走
  function lick(k,wx,wz,vy=0){const a=rnd(6.283);for(let i=0;i<34*k;i++){const q=i/34;fire.add(ex.x+Math.cos(a)*2+rnd(-1.5,1.5),ex.y-rnd(3),ex.z+Math.sin(a)*2+rnd(-1.5,1.5),wx*.9+Math.cos(a)*7+rnd(-3,3),vy*.5-rnd(4,22),wz*.9+Math.sin(a)*7+rnd(-3,3),rnd(.45,1.3)*k,2.5,rnd(6,12)*k,[1,.78,.36],[.9,.22,.05],.7,1.1)}}
  function cutoff(g){for(const k of[2.3,1.9,1.4])lick(k,g.wind.x,g.wind.z,0);flU.hot.value=1;ign=.9;for(let i=0;i<46;i++)fire.add(ex.x+rnd(-3,3),ex.y-rnd(24),ex.z+rnd(-3,3),g.wind.x*.7+rnd(-5,5),-rnd(4,30),g.wind.z*.7+rnd(-5,5),rnd(.6,1.5),5,rnd(11,19),[1,.8,.4],[.95,.26,.05],.6,1)}
  // 熱分離：上節點火，火焰從級間環往四周噴開
  function staging(){const d=V(Math.sin(.95),Math.cos(.95),0),a=V(-d.y,d.x,0),b=V(0,0,1),o=V(HX,HI,0).addScaledVector(d,34.5);
    for(let i=0;i<230;i++){const q=rnd(6.283),c=Math.cos(q),n=Math.sin(q),sp=rnd(18,74),r=rnd(4,7),al=rnd(-9,16);fire.add(o.x+(a.x*c)*r,o.y+(a.y*c)*r,o.z+n*r,a.x*c*sp+d.x*al,a.y*c*sp+d.y*al,n*sp,rnd(.5,1.9),rnd(3,7),rnd(12,26),i%4?[1,.62,.16]:[1,.92,.7],[.85,.2,.02],.75,.25)}
    for(let i=0;i<40;i++){const q=rnd(6.283),sp=rnd(10,34);smoke.add(o.x+a.x*Math.cos(q)*5,o.y+a.y*Math.cos(q)*5,Math.sin(q)*5,a.x*Math.cos(q)*sp,a.y*Math.cos(q)*sp,Math.sin(q)*sp,rnd(1.5,3.4),6,rnd(30,54),[.5,.4,.42],[.5,.5,.66],.3,.2)}boomL=.35;glow.position.copy(o)}
  // 13 具收成 3 具時，側面甩出一大團火
  function flareOff(g){const a=rnd(6.283),c=Math.cos(a),q=Math.sin(a);for(let i=0;i<90;i++){const k=i/90;fire.add(ex.x+c*k*20,ex.y+rnd(-3,8),ex.z+q*k*20,c*rnd(8,34),g.vel.y*.55+rnd(-6,14),q*rnd(8,34),rnd(.5,1.5),5,rnd(12,22),[1,.82,.42],[.95,.3,.06],.65,.9)}for(let i=0;i<16;i++)smoke.add(ex.x+c*rnd(20),ex.y+rnd(10),ex.z+q*rnd(20),c*8,g.vel.y*.2,q*8,rnd(3,6),8,rnd(34,56),gray(.3,.24,.2),gray(.5),.4,.8,1)}
  function ignite(v0=0){ign=1;const p=ex.clone();for(let i=0;i<110;i++){const a=rnd(6.283),s=rnd(4,30);fire.add(p.x+rnd(-4,4),p.y-rnd(26),p.z+rnd(-4,4),Math.cos(a)*s+dn.x*90,v0+dn.y*rnd(10,150),Math.sin(a)*s,rnd(.3,.8),rnd(9,18),rnd(20,40),[1,.86,.6],[.9,.32,.08],.5,.12)}
    for(let i=0;i<70;i++){const a=rnd(6.283),s=rnd(6,34);smoke.add(p.x,p.y-rnd(40),p.z,Math.cos(a)*s,v0*rnd(.5,1)-rnd(60),Math.sin(a)*s,rnd(2,4.5),12,rnd(34,64),[.95*shade,.72*shade,.52*shade],gray(.86),.55,1.1)}}
  const ex=V(0,0,0),dn=V(0,-1,0);
  // g：遊戲狀態
  function update(dt,g){tt+=dt;seaU.value=tt;flU.t.value=tt;
    const wx=g.wind.x,wz=g.wind.z,ws=Math.hypot(wx,wz);
    rocket.position.copy(g.pos);hull.rotation.set(g.tilt.z+(g.leanZ||0),0,-g.tilt.x-(g.leanX||0)-(g.flip||0),'XZY');bay.visible=!isShip;{const k=g.stage==='glide'?1-(g.hi||0)*.6:g.stage==='fall'?1:g.mode==='won'?Math.max(0,1-g.t/12):.35;bayM.color.setRGB(k*(1+.12*Math.sin(tt*13)),k*.22,k*.03)}if(isShip){bodyS.rotation.y=g.roll||0;const be=g.flip?1:0,lx=g.lag?.x||0,lz=g.lag?.z||0,tuck=g.stage==='catch'||g.mode==='menu'?smooth(330,190,g.pos.y):0;for(const f of flaps){const t=be*(.45+(f.aft?-1:1)*lx*.32+f.s*lz*.3)+(1-be)*lerp(.2,f.aft?1.15:.35,tuck);f.a=(f.a??t)+(t-(f.a??t))*Math.min(1,dt*5);f.p.rotation.y=f.s*f.a}}rocket.updateMatrixWorld(true);
    if(g.tum){hull.rotation.x+=g.tum.x;hull.rotation.z+=g.tum.z}
    // 引擎
    high(g);const on=g.thr>.02&&rocket.visible,dead=g.dead,wd=g.space?1.7:1;flames.forEach((f,i)=>{f.visible=on&&(isShip&&dead?f.userData.x*dead.x+f.userData.z*dead.z<.4:i<(g.lit??3));f.scale.set(wd,wd*(dead?.75:g.ring?1.25:1),wd);f.position.x=f.userData.x;f.position.z=f.userData.z});halo.visible=on;if(on){ign=Math.max(0,ign-dt*.55);flU.hot.value=Math.max(ign,g.ring&&!g.space?.55:0);const q=(g.ring?34:15)*(1+ign*2.6);halo.scale.set(q,q,1);halo.material.opacity=(g.ring?.42:.2)*(1+ign*.9)*g.thr;halo.material.color.set('#c9c4ff').lerp(warm,Math.min(1,ign*1.4))}
    for(const f of ringF){f.visible=on&&!isShip&&!!(g.ring||dead)&&!(dead&&Math.cos(f.userData.a)*dead.x+Math.sin(f.userData.a)*dead.z>-.05);f.scale.set(wd*1.2,wd*(dead?1.35:1.1),wd*1.2)}
    dn.set(0,-1,0).transformDirection(hull.matrixWorld);flU.p.value=g.thr*(.92+.08*Math.sin(tt*60));
    ex.set(0,-LEN-4,0).applyMatrix4(hull.matrixWorld);
    if(boomL>0){boomL-=dt*.7;glow.intensity=Math.max(0,boomL)*60000}else if(on){glow.position.copy(ex);glow.position.y-=8;glow.intensity=(g.ring?16000:7500)*g.thr}else glow.intensity=0;
    if(on&&dt>0){
      if(rnd()<dt*60){const q=rnd(10);fire.add(ex.x+dn.x*q,ex.y+dn.y*q,ex.z+dn.z*q,rnd(-3,3)+dn.x*70,g.vel.y+dn.y*65,rnd(-3,3)+dn.z*70,rnd(.4,.8),5,13,[.5,.42,.95],[.8,.4,.34],.1,.3)}
      if(dead&&rnd()<dt*45)smoke.add(ex.x+dead.x*3,ex.y,ex.z+dead.z*3,rnd(-5,5)+dead.x*10,g.vel.y*.4-6,rnd(-5,5)+dead.z*10,rnd(1.4,2.6),4,20,[.12,.09,.09],gray(.3),.6,.9,3);
      if(g.space&&rnd()<dt*95*g.thr){const q=rnd(18,40),v=rnd(70,120);smoke.add(ex.x+dn.x*q,ex.y+dn.y*q,ex.z+dn.z*q,dn.x*v+rnd(-20,20),dn.y*v+rnd(-20,20),dn.z*v+rnd(-20,20),rnd(1.3,2.6),9,rnd(48,86),[.8,.72,1.05],[.66,.7,1],.42,.35)}
      if(ex.y<150){const k=clamp(1.15-ex.y/150,.15,1),q=S.tint;if(rnd()<dt*66*k){const a=rnd(6.283),s=rnd(24,64),n=rnd(.86,1);smoke.add(ex.x+Math.cos(a)*9,3,ex.z*.6+Math.sin(a)*9,Math.cos(a)*s,rnd(2,9),Math.sin(a)*s*.8,rnd(5,10),12,rnd(46,88),gray(1.05,.84,.72),gray(n*q[0],n*q[1],n*q[2]),.5*k+.45,.85,2)}}
      if(!g.space&&ex.y>140&&rnd()<dt*26)smoke.add(ex.x,ex.y-40,ex.z,rnd(-3,3),rnd(-10,0),rnd(-3,3),rnd(1.5,3),8,30,gray(.9),gray(.8),.12,.8)}
    shell.visible=isShip&&g.heat>.02;shellU.h.value=g.heat||0;plasma.visible=isShip&&g.heat>0;if(plasma.visible){const c=g.com,h=g.heat;plasma.position.set(c.x,c.y-5,c.z);plasma.scale.set(92+Math.sin(tt*21)*3,(20+h*16)*(1+.06*Math.sin(tt*33)),1);plasma.material.opacity=Math.min(1,.25+h*.6);plasma.material.color.set('#ffa05a').lerp(pinkC,smooth(.25,.75,h));
      if(dt>0)for(let i=0;i<9;i++)if(rnd()<dt*62*h){const y=rnd(-LEN,14);cp.set(y,-R-.6,rnd(-4,4)).applyAxisAngle(V(0,0,1),-(g.tilt.x));cp.add(g.pos);fire.add(cp.x,cp.y,cp.z,rnd(-6,6),rnd(30,70),(rnd()<.5?-1:1)*rnd(10,26),rnd(.35,.95),rnd(4,7),rnd(9,16),h>.45?[1,.5,.66]:[1,.7,.36],h>.45?[.72,.1,.55]:[.8,.34,.12],.3*h,.5)}
      if(dt>0&&rnd()<dt*70*h){const q=rnd()<.5?-1:1,af=rnd()<.6;cp.set(af?-LEN+rnd(1,12):rnd(4,10),-R*.4,q*(af?9:8.2)).add(g.pos);fire.add(cp.x,cp.y,cp.z,rnd(-22,-6),rnd(40,95),q*rnd(4,14),rnd(.3,.8),2.4,rnd(5,8),[1,.84,.6],[1,.4,.3],.6*h,.3)}}
    if(!isShip&&g.heat>0&&dt>0)for(let i=0;i<6;i++)if(rnd()<dt*75*g.heat){const a=rnd(6.283),r=rnd(R*.6,R*1.5);fire.add(ex.x+Math.cos(a)*r,ex.y+rnd(-3,2),ex.z+Math.sin(a)*r,Math.cos(a)*14,rnd(90,150),Math.sin(a)*14,rnd(.3,.75),13,4,[1,.5,.28],[.8,.12,.35],.42*g.heat,.4)}
    if(!isShip&&dt>0&&(g.stage==='fall'&&g.ign==null||g.stage==='glide'&&g.hi<.45))for(let i=0;i<3;i++)if(rnd()<dt*46){const a=rnd(6.283),r=R*rnd(1.15,1.5);cp.set(Math.cos(a)*r,-LEN+rnd(-1,5),Math.sin(a)*r).applyMatrix4(hull.matrixWorld);smoke.add(cp.x,cp.y,cp.z,Math.cos(a)*7,(g.space?0:g.vel.y)+rnd(46,80),Math.sin(a)*7,rnd(.3,.6),4,rnd(8,13),gray(1),gray(1),.4,.2)}
    if(g.side&&rocket.visible&&dt>0&&g.mode==='fly'&&g.stage==='catch'&&g.pos.y<520&&g.pos.y>128){for(let i=0;i<2;i++)if(rnd()<dt*34){cp.set(Math.cos(g.side)*R*1.05,-LEN+rnd(9,20),Math.sin(g.side)*R*1.05).applyMatrix4(hull.matrixWorld);fire.add(cp.x,cp.y,cp.z,Math.cos(g.side)*6+wx*.4,g.vel.y*.7+rnd(2,10),Math.sin(g.side)*6+wz*.4,rnd(.35,.8),3,rnd(6,10),[1,.68,.25],[.9,.2,.04],.75,.6);if(rnd()<.6)smoke.add(cp.x,cp.y+6,cp.z,wx*.4,g.vel.y*.3,wz*.4,rnd(2,4),4,rnd(16,26),gray(.2,.17,.15),gray(.45),.45,.7,1)}}
    // 側推噴氣（噴向移動的反方向）
    if(g.puff&&rocket.visible&&dt>0)for(const[ax,az]of[[g.u.x,0],[0,g.u.z]])if((ax||az)&&rnd()<dt*130)for(const y of g.space?[2]:[2,-20]){cp.set(-Math.sign(ax)*R,y,-Math.sign(az)*R).applyMatrix4(hull.matrixWorld);smoke.add(cp.x,cp.y,cp.z,-ax*46+rnd(-5,5),(g.space?0:g.vel.y)+rnd(-5,5),-az*46+rnd(-5,5),rnd(.35,.7),2,rnd(10,16),[1,1,1],[.9,.95,1],.75,2)}
    if(rocket.visible&&dt>0&&(g.stage==='catch'||g.stage==='fall')&&g.mode!=='lost'){const nV=g.mode==='won'&&g.t>3?3:2,sp=Math.min(ws,16);for(let i=0;i<nV;i++)for(let j=0;j<2;j++)if(rnd()<dt*42){cp.set([R,-R,.6*R][i],[-LEN+7,-LEN+3,-14][i],[.3*R,.5*R,.8*R][i]).applyMatrix4(hull.matrixWorld);const f=.55+.45*Math.sin(tt*2.3+i*2);smoke.add(cp.x,cp.y+rnd(-.4,.4),cp.z,wx*.5+[9,-9,3][i]*f+rnd(-1,1),(g.mode==='won'?-3:g.vel.y*.35)+rnd(-1.5,1.5),wz*.5+rnd(-1,3),rnd(1.2,2.6),1.1,rnd(5,9),gray(1.08),gray(1),.62*f,.9,-.6)}
      lickT-=dt;if(on&&lickT<0){lickT=rnd(1.6,4.5);lick(rnd(.5,1),wx,wz,g.vel.y)}
      if(g.mode==='won'&&g.t>2.3&&g.t<10){const k=1-(g.t-2.3)/7.7;if(rnd()<dt*34*k)fire.add(ex.x+rnd(-3,3),ex.y+rnd(1,5),ex.z+rnd(-3,3),wx*.6+rnd(-2,2),rnd(-5,3),wz*.6,rnd(.4,1),3,rnd(6,11)*(.5+k*.6),[1,.55,.18],[.8,.16,.03],.7,.8);if(rnd()<dt*16)smoke.add(ex.x+rnd(-3,3),ex.y+rnd(6,16),ex.z,wx*.4,rnd(2,8),wz*.4,rnd(3.5,6.5),5,rnd(22,34),gray(.13),gray(.42),.5,.7,1)}}
    if(g.vent&&g.mode==='menu'&&rnd()<dt*40){cp.set(rnd(-1,1)<0?-R:R,-rnd(8,40),0).applyMatrix4(hull.matrixWorld);smoke.add(cp.x,cp.y,cp.z,Math.sign(cp.x)*14,rnd(-3,2),rnd(-3,3),rnd(1,2.4),2,16,gray(1),gray(.95),.5,1.4)}
    setArms(g.arm);
    // 殘骸
    for(const d of debris){if(d.rest)continue;d.v.y-=20*dt;d.v.x+=wx*.02*dt;d.o.position.addScaledVector(d.v,dt);eu.set(d.w.x*dt,d.w.y*dt,d.w.z*dt);d.o.quaternion.premultiply(q1.setFromEuler(eu));
      if(d.smoke&&rnd()<dt*22)smoke.add(d.o.position.x,d.o.position.y,d.o.position.z,0,2,0,rnd(1,2.2),3,13,[.35,.18,.1],gray(.3),.5,1);
      if(d.o.position.y<d.r){d.o.position.y=d.r;if(d.r>=3&&Math.abs(d.v.y)>12&&dt>0){for(let i=0;i<9;i++){const a=rnd(6.283);smoke.add(d.o.position.x,3,d.o.position.z,Math.cos(a)*18,rnd(2,8),Math.sin(a)*18,rnd(2,4),8,32,gray(.62,.55,.46),gray(.6,.56,.5),.5,1)}hit(.5)}
        d.v.y=Math.abs(d.v.y)*.28;d.v.x*=.6;d.v.z*=.6;d.w.multiplyScalar(.5);if(d.v.length()<1.2)d.rest=true}}
    if(dt>0)for(const f of fires){if(rnd()<dt*18)fire.add(f.x+rnd(-5,5)*f.s,f.y+1,f.z+rnd(-5,5)*f.s,rnd(-2,2),rnd(6,15),rnd(-2,2),rnd(.6,1.4),8*f.s,15*f.s,[1,.6,.2],[.6,.08,.01],.55,.5,4);
      if(rnd()<dt*8)smoke.add(f.x+rnd(-4,4),f.y+8,f.z+rnd(-4,4),0,rnd(8,15),0,rnd(4,7),10*f.s,58*f.s,gray(.16),gray(.34),.6,.5,2)}
    if(shockT<1.1){shockT+=dt;const r=8+shockT*190;shock.scale.set(r,r,1);shock.material.opacity=.55*Math.max(0,1-shockT/1.1)}else shock.visible=false;
    fire.step(dt,wx*.8,wz*.8);smoke.step(dt,wx*.8,wz*.8);
    // 風向袋
    sock.rotation.y=Math.atan2(wx,wz);const lift=clamp(ws/16,0,1);sockSeg.forEach((s,i)=>s.rotation.x=(i?.12:1.25)*(1-lift)*(1+.1*Math.sin(tt*7+i))+Math.sin(tt*9-i)*.05*lift);
    redM.color.set(Math.sin(tt*4)>0?'#ff3b30':'#5a1512');
    // 雨與風線
    const rush=g.rush||0,wet=!g.space&&!rush&&(S.wx==='rain'||S.wx==='storm'),nS=rush?90:g.space?0:wet?SN:Math.round(clamp(ws*3,0,60)),B=wet?95:130,vy=wet?-95:rush,cx=cam.position.x*.55+g.pos.x*.45,cy0=wet?cam.position.y:g.pos.y-20,cz=cam.position.z*.55+g.pos.z*.45;
    for(let i=0;i<SN;i++){const d=drops[i],j=i*6;if(i>=nS){sp.fill(0,j,j+6);continue}d[0]+=wx*(wet?1:2.2)*dt/B;d[1]+=vy*dt/B;d[2]+=wz*(wet?1:2.2)*dt/B;for(let k=0;k<3;k++){if(d[k]>1)d[k]-=2;if(d[k]<-1)d[k]+=2}
      const x=cx+d[0]*B,y=cy0+d[1]*B,z=cz+d[2]*B,q=wet?.035:.45;sp[j]=x;sp[j+1]=y;sp[j+2]=z;sp[j+3]=x-wx*q;sp[j+4]=y-vy*(rush?.09:q);sp[j+5]=z-wz*q}
    sg.attributes.position.needsUpdate=true;
    clouds.forEach(c=>{c.position.x+=wx*.5*dt;if(c.position.x>950)c.position.x=-950;if(c.position.x<-950)c.position.x=950});
    // 閃電
    flashV=Math.max(0,flashV-dt*3);if(S.wx==='storm'&&!calm){boltT-=dt;if(boltT<.0){boltT=rnd(4,9);flashV=1;const a=[];let x=rnd(-700,700),z=rnd(-1500,-800);for(let y=700;y>0;y-=40){a.push(V(x,y,z));x+=rnd(-34,34)}bolt.geometry.dispose();bolt.geometry=new T.BufferGeometry().setFromPoints(a);g.onThunder&&g.onThunder()}}
    bolt.visible=flashV>.45&&S.wx==='storm';hemi.intensity=PAL[S.time][8]*WX[S.wx][3]+flashV*1.1;
    // 指示圈
    aim.visible=g.aim&&!(g.view===4&&g.pos.y<ARM_Y+22);if(g.aim){aim.position.set(g.pos.x,ARM_Y+.5,g.pos.z);const h=Math.max(.1,g.pos.y-LEN-4-ARM_Y);al.scale.y=h;al.position.y=h/2;al.visible=h>1;aimM.color.set(g.good?'#5fe3b0':'#fff')}
    shake=Math.max(0,shake-dt*1.1)}
  function hit(v){if(!calm)shake=Math.max(shake,v)}
  // ---- 鏡頭 ----
  const oU=V(0,0,-1),oW=V(0,0,0),cA=V(0,150,200),cL=V(0,90,0),want=V(0,0,0),look=V(0,0,0);
  function camera(dt,g,snap){const p=g.pos,k=clamp(1.05/Math.min(cam.aspect,1.05),1,1.75),f=smooth(430,190,p.y),pt=cam.aspect<1;
    if(g.mode==='menu'){const a=tt*.05;want.set((pt?28:-34)+Math.sin(a)*16,64,(pt?205:150));look.set(pt?2:-34,pt?14:88,-10);if(pt)want.set(24+Math.sin(a)*16,58,350)}
    else if(g.mode==='won'&&!(g.view===3&&g.t<5)){const a=g.t*.16+.25;want.set(Math.sin(a)*150*k,112,Math.cos(a)*150*k);look.set(0,pt?66:84,-6)}
    else if(g.mode==='lost'&&!g.space){const a=.3+g.t*.05;want.set(Math.sin(a)*205*k,86+g.t*3,Math.cos(a)*205*k);look.set(p.x*.4,(pt?36:52)+Math.max(0,p.y-90)*.4,-8)}
    else if(g.space&&g.stage==='entry'){const c=g.com;want.set(c.x-14,c.y+20,c.z+(pt?205:112));look.set(c.x,c.y+(pt?-8:2),c.z)}
    else if(g.space){const c=g.com;if(g.stage==='boost'){want.set(c.x-24,c.y+34,c.z+(pt?250:165));look.set(c.x+(pt?0:-8),c.y+(pt?-14:-2),c.z)}else{want.set(c.x+36,c.y+70,c.z+(pt?215:150));look.set(c.x,c.y-(pt?16:8),c.z)}}
    else if(g.view===3&&(g.stage==='fall'||g.stage==='catch')){const u=smooth(330,205,p.y);want.set(lerp(p.x-14,0,u),lerp(p.y+62,151,u),lerp(p.z-125*k,-14.6,u));look.set(lerp(p.x*.8,0,u),lerp(p.y-58,pt?94:104,u),lerp(p.z*.6+8,pt?7:12,u))}
    else if(g.view===2&&p.y<800){const u=smooth(420,150,p.y);want.set(pt?26:44,7,pt?104:92);look.set(p.x*.3,lerp(p.y-20,pt?92:88,u),-4)}
    else if(g.view===1&&p.y<800){want.set(p.x*.4,Math.max(ARM_Y+150*k,p.y+90*k),40);look.set(p.x*.4,ARM_Y,-4)}
    else{const hx=p.x+18,hy=p.y+62,hz=p.z+128*k,lx=p.x*.75,ly=p.y-62,lz=p.z*.6-10;
      want.set(lerp(hx,p.x*.35+20,f),lerp(hy,lerp(158,p.y+20,.25),f),lerp(hz,p.z*.4+132*k,f));look.set(lerp(lx,p.x*.45,f),lerp(ly,(pt?74:84)+(p.y-ARM_Y)*.42,f),lerp(lz,-6,f))}
    if(g.view===4&&(g.mode==='fly'||g.mode==='won'&&g.t<5)&&rocket.visible){ // 機上鏡頭：固定在箭體上
      const lie=isShip?smooth(.35,1.2,g.flip||0):0;hull.updateMatrixWorld(true);
      want.set(0,isShip?8:12,-(R+(pt?6.5:5.2))).applyMatrix4(hull.matrixWorld);look.set(0,-52,-(R+(pt?5:4.4))).applyMatrix4(hull.matrixWorld);oU.set(0,0,-1).transformDirection(hull.matrixWorld);
      if(lie>0){oW.set(g.pos.x+9,g.pos.y+3.5,g.pos.z+R+(pt?9:7));want.lerp(oW,lie);oW.set(g.pos.x-46,g.pos.y-13,g.pos.z+R+2);look.lerp(oW,lie);oU.lerp(oW.set(0,1,0),lie).normalize()}
      cA.copy(want);cL.copy(look);cam.position.copy(cA);if(shake>0){cam.position.x+=Math.sin(tt*71)*shake*.5;cam.position.y+=Math.sin(tt*83)*shake*.5}cam.up.copy(oU);cam.lookAt(cL);cam.up.set(0,1,0)}
    else{const e=snap?1:1-Math.exp(-dt*(g.mode==='fly'?6:1.8));cA.lerp(want,e);cL.lerp(look,e);cam.position.copy(cA);
    if(shake>0){const s=shake*shake*5;cam.position.x+=Math.sin(tt*71)*s;cam.position.y+=Math.sin(tt*83+1)*s}
    cam.lookAt(cL)}cam.updateMatrixWorld();flare(g);sky.position.copy(cam.position);
    const fy=g.mode==='fly'?Math.max(60,p.y-30):60;sun.target.position.set(p.y>300?p.x:0,fy,p.y>300?p.z:0);sun.position.copy(sun.target.position).addScaledVector(S.sd,330)}
  // 鏡頭光暈
  const ringT=tex(128,128,g=>{const k=g.createRadialGradient(64,64,30,64,64,62);k.addColorStop(0,'rgba(120,200,220,.1)');k.addColorStop(.8,'rgba(150,230,200,.18)');k.addColorStop(.92,'rgba(255,220,160,.6)');k.addColorStop(1,'rgba(160,120,255,0)');g.fillStyle=k;g.fillRect(0,0,128,128)});
  const flares=[[.55,.05,0],[-.35,.1,1],[-.62,.2,1],[-.85,.045,0]].map(([k,z,r])=>{const f=new T.Sprite(new T.SpriteMaterial({map:r?ringT:halo.material.map,color:r?'#fff':'#a8dcd0',blending:T.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false,fog:false}));f.userData={k,z,r};f.renderOrder=20;scene.add(f);return f});
  function flare(g){const v=skyU.sun.value.clone().normalize().multiplyScalar(3000).add(cam.position).project(cam),on=S.wx==='clear'&&S.time!=='night'&&!g.space&&v.z<1&&Math.abs(v.x)<1.15&&Math.abs(v.y)<1.15,h=Math.tan(cam.fov*Math.PI/360)*2;
    for(const f of flares){f.visible=on;if(!on)continue;const u=f.userData;f.position.set(v.x*u.k*h*cam.aspect/2*4,v.y*u.k*h/2*4,-4).applyMatrix4(cam.matrixWorld);f.scale.setScalar(u.z*h*4*(u.r?1:1.6));f.material.opacity=(u.r?.34:.5)*(1-Math.max(Math.abs(v.x),Math.abs(v.y))*.6)}}
  setSky('dawn','clear');
  return{staging,flareOff,setVehicle,ignite,cutoff,update,camera,render:()=>ren.render(scene,cam),setSky,reset,boom,shatter,burn,breakArm,collapse,hit,arms,rocket,mount,scorch,flash:()=>flashV,
    knockMount(){fling(mount,V(rnd(-3,3),5,rnd(2,6)),V(.2,.1,.25),2)},setQuality(q){quality=q;resize()},get quality(){return quality},puffAt(x,y,z){for(let i=0;i<10;i++)fire.add(x,y,z,rnd(-22,22),rnd(-6,22),rnd(-22,22),rnd(.3,.8),1.6,.5,[1,.85,.5],[1,.3,.05],1,.5,-26)}}
}
