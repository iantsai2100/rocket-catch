{
const $=i=>document.getElementById(i);
// ---------- 語言 ----------
const EN_={
'說明':'Help','操作說明':'How to play','把火箭送進塔架的兩支夾臂中間，在對的時機夾住它。':'Steer the rocket between the two tower arms and catch it at the right moment.','電腦':'Computer','手機':'Phone','空白鍵':'Space','聲控':'Voice',
'噴氣，調整火箭方位':'Fire the thrusters to move the rocket','點火、合攏夾臂，也可以用滑鼠點按鈕':'Burn and close the arms, or click the buttons','大喊一聲就能著陸點火和夾取，先在選單開啟':'Shout for the landing burn and the catch. Turn it on in the menu first','減速、換視角、暫停':'Slow down, change view, pause','左下方向鍵調整方位，右下按鈕點火、夾取和減速。':'Use the pad at the lower left to steer. The buttons at the lower right burn, catch and slow down.',
'右上角定位圖':'The map at the top right','從正上方往下看。圓點是火箭，橘線是夾臂，灰塊是塔架。把圓點推到中間，變綠就是對準了。':'This is the view from straight above. The dot is the rocket, the orange lines are the arms and the gray block is the tower. Move the dot to the center. Green means you are lined up.','按下的時機':'When to press','右側刻度進入綠色區時，按一下點火或夾。返航點火那段要按住，看到「放開」再放手。':'Press Burn or Catch once when the gauge on the right enters the green zone. For the boostback burn, hold the button until you see "Let go!"','知道了':'Got it','也可以用遊戲手把：左搖桿調整方位，A 點火和夾取，B 減速，Y 換視角，Start 暫停。':'A gamepad works too: left stick to steer, A to burn and catch, B to slow down, Y for the view, Start to pause.',
'已連接遊戲手把':'Gamepad connected',
'筷子夾火箭':'Chopstick Catch','把返航的火箭帶回塔架，頂著風夾住它。':'Fly the returning rocket home and catch it in the wind.',
'助推器':'Booster','飛船':'Ship','街機':'Arcade','真實':'Real','完整返航':'Full flight','只練夾取':'Catch only',
'橫著落下，點火翻正後夾住。':'Falls belly first, flips upright, then gets caught. ','從太空返航，直立降落夾住。':'Flies back from space and lands upright into the arms. ','慣性重，偶有引擎熄火。':'Heavy inertia, rare engine failures.','反應快，適合上手。':'Quick response, good for learning.',
'清晨試飛':'Dawn test','微風，適合熟悉手感':'Light breeze, get the feel','正午海風':'Noon sea breeze','穩定側風，要提早修正':'Steady crosswind, correct early','雨中陣風':'Gusts in the rain','風速忽大忽小':'Wind that keeps changing','夜霧':'Night fog','能見度低，靠定位圖':'Low visibility, trust the radar','雷雨強風':'Thunderstorm','強風亂流，推進劑很緊':'Rough air, tight on propellant','自由試飛':'Free flight','自己設定風和天氣':'Set your own wind and weather',
'風速':'Wind','風向':'From','陣風':'Gusts','天氣':'Weather','引擎':'Engines','時段':'Time','晴朗':'Clear','下雨':'Rain','濃霧':'Fog','雷雨':'Storm','依模式隨機':'Random by mode','必定異常':'Always fail','不會異常':'Never fail','清晨':'Dawn','正午':'Noon','黃昏':'Dusk','夜間':'Night',
'開始回收':'Start','聲控：關':'Voice: off','聲控：開':'Voice: on','再試一次':'Try again','從點火重試':'Retry from burn','下一關':'Next','選單':'Menu','暫停中':'Paused','繼續':'Resume','回選單':'Menu',
'視角':'View','靜音':'Mute','開聲音':'Unmute','暫停':'Pause','減速':'Slow','按住':'hold','夾':'Catch','點火':'Burn','夾臂張開':'arms open','再按張開':'tap to open','按一下':'tap once','減速中':'braking',
'方向鍵 轉向　空白鍵 點火／夾　Shift 減速　C 視角　P 暫停':'Arrows steer   Space burn / catch   Shift slow   C view   P pause',
'返航點火':'Boostback burn','格柵翼滑翔':'Grid-fin glide','著陸點火':'Landing burn','夾取':'Catch','再入大氣層':'Reentry','腹部滑降':'Belly glide','翻轉點火':'Flip and burn',
'預測落點離塔架':'predicted miss distance','高度':'altitude','距夾臂高度':'above the arms','推進劑':'Propellant','夾取區':'Catch zone','點火區':'Burn zone',
'北風':'N wind','東北風':'NE wind','東風':'E wind','東南風':'SE wind','南風':'S wind','西南風':'SW wind','西風':'W wind','西北風':'NW wind',
'機上鏡頭':'Onboard camera','熱分離！':'Hot staging!','追蹤視角':'Chase view','俯視視角':'Top view','仰拍視角':'Ground view','塔架鏡頭（方向已對應畫面）':'Tower camera (controls match the screen)',
'翻轉火箭，讓機頭指向塔架':'Flip it: point the nose at the tower','推向塔架，把圓圈送進兩支夾臂中間':'Steer the ring between the two arms','機腹朝下再入，把落點推向塔架':'Belly first: push the landing point to the tower','襟翼受損，舵效變差':'Flaps damaged, weaker steering','空氣變濃，用襟翼對準塔架':'Thicker air: steer with the flaps','格柵翼展開，對準塔架':'Grid fins out: line up with the tower','進入綠色區時點火翻正':'Burn in the green zone to flip','進入綠色區時點火':'Burn in the green zone','點火偏早，多耗推進劑':'Early burn, extra propellant used','點火偏晚！':'Late burn!','點火時機很好':'Good timing','剩 3 具引擎，對準夾臂':'Down to 3 engines, line up','把圓圈送進兩支夾臂中間':'Steer the ring between the two arms','翻正了，對準夾臂':'Upright. Line up with the arms','放開！':'Let go!','按住點火':'Hold to burn','溫度過高，先放開！':'Too hot, let go!','落點對準了':'On target','夾住了！':'Caught!',
'引擎異常！{0}半圈熄火，往{1}推':'Engine failure! {0} half is out, push {1}','引擎異常！{0}側引擎熄火，往{1}推':'Engine failure! {0} engine is out, push {1}','左':'left','右':'right','後':'rear','前':'front','上':'up','下':'down',
'撞上塔架':'Hit the tower','往塔架方向推過頭了，靠近時要提早反向煞住。':'Too much push toward the tower. Counter it earlier as you get close.','夾臂太早合攏':'Arms closed too early','壓垮夾臂':'Crushed an arm','箭體還在上方，夾臂就關起來了。等箭尾通過夾臂再夾。':'The arms shut while the rocket was still above them. Wait until its tail is past the arms.','下來時左右偏太多，直接砸在夾臂上。':'It came down too far to one side and landed on an arm.','撞斷夾臂':'Broke an arm','側向速度太快，箭體把夾臂撞斷了。合攏前先把側移停下來。':'Too much sideways speed. Stop the drift before the arms close.','傾斜滑脫':'Slipped out','箭體太斜，沒能掛穩在夾臂上。':'The rocket was tilted too far to hang on the arms.','夾空了':'Missed','火箭不在兩支夾臂中間。用定位圖把點對準中心。':'The rocket was not between the arms. Use the radar to center the dot.','晚了一步':'Too late','沒有夾':'No catch','夾臂合攏約需 {0} 秒，一進入綠色夾取區就要按下。':'The arms take about {0} s to close. Press as soon as you enter the green zone.','火箭穿過夾臂掉下去了。進入綠色夾取區時按「夾」。':'The rocket fell through the arms. Press Catch in the green zone.',
'點火太晚':'Burned too late','沒有點火':'No landing burn','來不及減速就衝進塔架。看到綠色點火區就要按下。':'No room left to slow down before the tower. Press in the green burn zone.','減速距離不夠，火箭高速墜地。看到綠色點火區就要按下。':'Not enough room to slow down. Press in the green burn zone.',
'落點偏離':'Off target','返航點火後，預測落點離塔架還有 {0} 公里，只能改降海面。':'After the boostback burn the landing point was still {0} km from the tower, so it ditched at sea.','再入結束時，預測落點離塔架還有 {0} 公里，只能改降海面。':'After reentry the landing point was still {0} km from the tower, so it ditched at sea.','偏離航道':'Off course','滑翔結束時離塔架還有 {0} 公尺，超出修正範圍，改降海面。':'The glide ended {0} m from the tower, too far to correct, so it ditched at sea.','隔熱失效':'Heat shield failed','再入時溫度過高太久，箭體燒穿了。溫度超過九成就先放開方向鍵。':'It ran too hot for too long and burned through. Let go of the controls above 90%.',
'完美捕捉':'Perfect catch','成功回收':'Recovered','驚險夾住':'Close call','少一具引擎還能夾住，加 10 分。':'Caught with an engine out: +10 points.','半圈引擎熄火還能夾住，加 10 分。':'Caught with half the ring out: +10 points.','箭體和夾臂有擦撞，扣了一些分數。':'The rocket scraped the arms, which cost some points.','火箭穩穩掛在夾臂上。':'The rocket is hanging safely on the arms.',
'定位':'Position','時機':'Timing','姿態':'Attitude','返航':'Return','再入':'Reentry','偏早':'early','偏晚':'late','準時':'on time','高 {0} m':'at {0} m','剩 {0}%':'{0}% left','差 {0} km':'off {0} km','{0} 分':'{0} pts',
'高度 {0} km':'Altitude {0} km','偏離 {0} m':'{0} m off','下降 {0}　側移 {1} m/s':'Down {0}  side {1} m/s','推進劑 {0}%':'Propellant {0}%','隔熱溫度 {0}%':'Heat shield {0}%',
'這裡無法使用麥克風。請用電腦或手機的瀏覽器開啟這個頁面，再啟用聲控。':'The microphone is not available here. Open this page in a browser to use voice control.','請允許使用麥克風。':'Please allow the microphone.','麥克風收音中。大喊「夾！」，音量超過白線就會啟動夾臂。聲音只用來測音量，不會錄下。':'Listening. Shout to close the arms when the level passes the white line. Only loudness is measured, nothing is recorded.','找不到麥克風。':'No microphone found.','麥克風沒有開啟。請在瀏覽器的網站設定允許麥克風，再按一次。若是從其他 App 內開啟，請改用 Safari 或 Chrome。':'The microphone is off. If the page reloaded after you allowed it, tap again. Otherwise open this page in a browser: the Claude app does not support it.','請在瀏覽器的網站設定允許麥克風，再按一次。若是從其他 App 內開啟，請改用 Safari 或 Chrome。':'Allow the microphone in your browser site settings and tap again. If you opened this inside another app, use Safari or Chrome.',
'3D 畫面無法啟動。請重新整理，或換一個支援 WebGL 的瀏覽器。':'The 3D view could not start. Reload the page or use a browser with WebGL.',
'火箭回收場景':'Rocket recovery scene','俯視定位圖':'Top-down radar','引擎狀態':'Engine status','四向側推':'Four-way thrusters','火箭':'Rocket','操控模式':'Handling','流程':'Flight'};
let lang='zh';const t=(k,...v)=>{let x=lang==='en'?EN_[k]??k:k;v.forEach((a,i)=>x=x.replace('{'+i+'}',a));return x};
const save={get(k,d){try{return JSON.parse(localStorage.getItem('catch.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('catch.'+k,JSON.stringify(v))}catch{}}};
// 風向 from：風「從哪個方位來」（度，北＝畫面深處）
const MISSIONS=[
 {n:'清晨試飛',d:'微風，適合熟悉手感',time:'dawn',wx:'clear',wind:4,from:260,gust:.2,assist:.5,off:[-46,34]},
 {n:'正午海風',d:'穩定側風，要提早修正',time:'noon',wx:'clear',wind:11,from:300,gust:.3,assist:.4,off:[62,40]},
 {n:'雨中陣風',d:'風速忽大忽小',time:'dusk',wx:'rain',wind:15,from:75,gust:.6,assist:.32,off:[-74,-30]},
 {n:'夜霧',d:'能見度低，靠定位圖',time:'night',wx:'fog',wind:12,from:200,gust:.45,assist:.28,off:[70,64]},
 {n:'雷雨強風',d:'強風亂流，推進劑很緊',time:'noon',wx:'storm',wind:22,from:285,gust:.8,assist:.22,off:[-84,58]}];
const free=save.get('free',{wind:12,from:270,gust:40,wx:'clear',time:'dawn'});free.eng??='auto';
const statics=[];{const it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let n;n=it.nextNode();)if(/[一-龥]/.test(n.nodeValue)&&!/SCRIPT|STYLE/.test(n.parentNode.tagName)&&!/^lang/.test(n.parentNode.id))statics.push([n,n.nodeValue.trim()]);document.querySelectorAll('[aria-label]').forEach(e=>statics.push([e,e.getAttribute('aria-label')]))}
const opt=save.get('opt',{real:0,full:1}),STEPS={boost:'返航點火',glide:'格柵翼滑翔',fall:'著陸點火',catch:'夾取'},SSTEPS={entry:'再入大氣層',glide:'腹部滑降',fall:'翻轉點火',catch:'夾取'},HI=9000,V0=300,VS=95;opt.ship??=0;const steps=()=>g.ship?SSTEPS:STEPS;
// 下降曲線：飛船依影片估計；助推器依轉播儀表（三具引擎約 4.5 m/s²，最後十餘公尺緩降）
const prof=h=>{h=Math.max(0,h);return g.ship?Math.sqrt(2.2+4.3*h):h<=12?1.2+.3*h:Math.sqrt(23+9.4*(h-12))},VH=()=>prof(540)**2,ARMT=()=>g.real?4:1.2;
const LEAN=[[0,0],[8,1],[16,3.5],[42,8],[83,8],[111,4],[180,-9],[267,-4],[317,0],[372,4],[496,14],[560,16]];
const leanAt=h=>{for(let i=1;i<LEAN.length;i++)if(h<LEAN[i][0]){const[a,b]=LEAN[i-1],[c,d]=LEAN[i];return lerp(b,d,(h-a)/(c-a))/57.3}return 16/57.3};
const bkey=()=>(opt.ship?'s':'')+(opt.ship||opt.real||opt.full?`${opt.real}${opt.full}`:'')+sel; // 各模式分開記最高分
let sel=clamp(save.get('sel',0),0,5),best=save.get('best',{});
const DIR=['北','東北','東','東南','南','西南','西','西北'],dirName=d=>DIR[Math.round(d/45)%8]+'風';

lang=opt.lang??((navigator.languages||[navigator.language||'zh']).some(l=>/^zh/i.test(l))?'zh':'en');
function applyLang(){document.documentElement.lang=lang==='en'?'en':'zh-Hant';document.title=t('筷子夾火箭');for(const[n,k]of statics)n.nodeType===3?n.nodeValue=t(k):n.setAttribute('aria-label',t(k));$('lang').textContent=$('lang2').textContent=lang==='en'?'中文':'English';document.body.classList.toggle('en',lang==='en')}
applyLang();
let W;
try{if(!window.THREE)throw 0;W=makeWorld($('view'))}catch(e){console.error(e);$('err').hidden=false;$('err').textContent=t('3D 畫面無法啟動。請重新整理，或換一個支援 WebGL 的瀏覽器。');$('go').disabled=true}

const g={mode:'menu',t:0,pos:{x:0,y:ARM_Y+1,z:0},vel:{x:0,y:0,z:0},tilt:{x:0,z:0},tw:{x:0,z:0},u:{x:0,z:0},wind:{x:3,z:-1},gust:{x:0,z:0},arm:0,armT:0,thr:0,fuel:100,view:0,aim:false,scrape:0,m:MISSIONS[0]};
const keys=new Set(),pad={x:0,z:0};let brakeP=false,fireP=false,paused=false,slow=1;

// ---------- 聲音（全部即時合成） ----------
let ac,out,rum,hiss,air,muted=save.get('mute',false);
function audio(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);
  const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;audio.b=b;
  const loop=(type,f,q)=>{const s=ac.createBufferSource(),l=ac.createBiquadFilter(),a=ac.createGain();s.buffer=b;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;a.gain.value=0;s.connect(l).connect(a).connect(out);s.start();return{a:a.gain,f:l.frequency}};
  rum=loop('lowpass',160,.8);hiss=loop('highpass',2600,.5);air=loop('bandpass',480,1.4)}catch{ac=null}}
const setv=(n,v)=>n&&n.a.setTargetAtTime(v,ac.currentTime,.06);
function burst(f0,f1,len,vol,type='lowpass'){if(!ac)return;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),a=ac.createGain(),t=ac.currentTime;s.buffer=audio.b;s.loop=true;l.type=type;l.frequency.setValueAtTime(f0,t);l.frequency.exponentialRampToValueAtTime(f1,t+len);a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(l).connect(a).connect(out);s.start();s.stop(t+len)}
function tone(f,len,vol,type='triangle',at=0){if(!ac)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(a).connect(out);o.start(t);o.stop(t+len)}
const clank=()=>{for(const f of[190,287,433,911])tone(f,.7,.16);burst(3000,300,.18,.4)};
const bang=k=>{burst(1400,40,3.2*k,1.1*k);tone(46,1.6,.8*k,'sine')};
g.onThunder=()=>setTimeout(()=>burst(300,45,2.6,.5),500);

// ---------- 聲控：大喊就夾 ----------
const voice={on:false,lv:0,floor:.02,st:null};
const vmsg=m=>{$('vmsg').hidden=!m;voice.msg=m;$('vmsg').textContent=m?t(m):''};
async function toggleVoice(){
  if(voice.on){voice.on=false;voice.st.getTracks().forEach(t=>t.stop());$('voice').textContent=t('聲控：關');$('vbar').hidden=true;vmsg('');return}
  audio();
  if(!navigator.mediaDevices?.getUserMedia||!ac){vmsg('這裡無法使用麥克風。請用電腦或手機的瀏覽器開啟這個頁面，再啟用聲控。');return}
  vmsg('請允許使用麥克風。');
  try{voice.st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
    const a=ac.createAnalyser();a.fftSize=512;ac.createMediaStreamSource(voice.st).connect(a);voice.a=a;voice.d=new Float32Array(512);voice.on=true;
    $('voice').textContent=t('聲控：開');$('vbar').hidden=false;vmsg('麥克風收音中。大喊「夾！」，音量超過白線就會啟動夾臂。聲音只用來測音量，不會錄下。')}
  catch(e){vmsg(e.name==='NotFoundError'?'找不到麥克風。':'麥克風沒有開啟。請在瀏覽器的網站設定允許麥克風，再按一次。若是從其他 App 內開啟，請改用 Safari 或 Chrome。')}}
function hear(){if(!voice.on)return;voice.a.getFloatTimeDomainData(voice.d);let s=0;for(const v of voice.d)s+=v*v;const l=Math.sqrt(s/512);voice.lv=Math.max(l,voice.lv*.86);const th=Math.max(.07,voice.floor*3.2);
  if(l<th)voice.floor+=(l-voice.floor)*.02;
  if(g.mode==='menu'){$('vbar').firstElementChild.style.width=Math.min(100,voice.lv*300)+'%';$('vbar').lastElementChild.style.left=Math.min(98,th*300)+'%'}
  if(l>th&&g.mode==='fly'&&(g.stage==='fall'?g.pos.y<(g.ship?960:2350)&&g.ign==null:g.stage==='catch'&&!g.armT&&g.pos.y-ARM_Y<62))clampArms()}

// ---------- 流程 ----------
let sayT=0;function say(m,s=2){$('say').textContent=t(m);$('say').classList.add('on');sayT=s}
function start(from){g.ship=opt.ship;const cp=from==='cp'&&g.cp;endId++;audio();W.reset();const m=sel<5?MISSIONS[sel]:{n:'自由試飛',time:free.time,wx:free.wx,wind:+free.wind,from:+free.from,gust:free.gust/100,assist:.35,off:[rnd()<.5?-60:60,rnd(-30,50)]};
  const real=opt.real,eng=sel===5?free.eng:'auto',bad=eng==='always'||(eng==='auto'&&real&&rnd()<.1),d=[[-1,0],[1,0],[-1,0],[1,0],[0,-1],[0,1]][Math.floor(rnd(6))];
  W.setVehicle(opt.ship);setEng(opt.ship);
  Object.assign(g,{side:!opt.ship&&rnd()<.45?rnd(.3,2.8):0,leanX:0,leanZ:0,lx:Math.sign(m.off[0]),ship:opt.ship,swT:null,flip:0,roll:0,temp:20,burnt:0,ft:0,m,real,full:opt.full,mode:'fly',t:0,vel:{x:rnd(-3,3),y:-prof(540),z:rnd(-3,3)},tilt:{x:0,z:0},tw:{x:0,z:0},u:{x:0,z:0},lag:{x:0,z:0},lw:null,arm:OPEN,armT:0,thr:1,fuel:100,scrape:0,tum:null,vent:false,passed:false,out:false,ph:rnd(99),closeAt:null,res:null,space:false,hi:0,rush:0,heat:0,ring:false,dead:null,lit:3,puff:false,br:false,sc:0,div:false,white:0,
    fault:bad?{x:d[0],z:d[1],at:opt.full&&rnd()<.6?9999:rnd(230,470)}:null,cpRun:!!cp,aErr:cp?cp.aErr:0,ign:null,
    pos:{x:m.off[0]*rnd(.85,1.15)*(real?.7:opt.ship?1:.85),y:ARM_Y+540,z:m.off[1]*rnd(.85,1.15)*(real?.7:opt.ship?1:.85)}});
  slow=1;paused=false;keys.clear();pad.x=pad.z=0;brakeP=fireP=false;W.setSky(m.time,m.wx);
  $('menu').hidden=$('end').hidden=$('stop').hidden=true;$('hud').hidden=false;document.activeElement?.blur();
  if(cp){g.fuel=cp.fuel;enterFall(cp.x,cp.z)}
  else if(opt.full&&opt.ship){const s=Math.sign(m.off[0])||1,s2=Math.sign(m.off[1])||1;Object.assign(g,{stage:'entry',space:true,hi:1,com:{x:0,y:HI,z:0},flip:Math.PI/2,roll:Math.PI/2,imp:{x:s*rnd(6.5,8),z:s2*rnd(2.4,3.6)},thr:0,aim:false,wind:{x:0,z:0},lc:null});place();rr=12;say('機腹朝下再入，把落點推向塔架',3)}
  else if(opt.full){const s=Math.sign(m.off[1])||1;Object.assign(g,{stage:'boost',space:true,hi:1,com:{x:0,y:HI,z:0},tilt:{x:.95,z:0},imp:{x:rnd(10.5,12.5),z:s*rnd(1.5,3)},thr:0,ring:true,idle:0,aim:false,wind:{x:0,z:0},burnT:0});rr=17;g.stg=0}
  else{if(g.ship){g.pos.y=ARM_Y+360;g.vel.y=-prof(360);g.pos.x*=.85;g.pos.z*=.85}enterCatch();say(sel?m.n:'推向塔架，把圓圈送進兩支夾臂中間',sel?1.6:3.4)}
  W.camera(0,g,true)}
function setGauge(lo,hi,z0,z1,lab){const f=v=>(v-lo)/(hi-lo)*100;g.ga=[lo,hi,z0,z1];const i=$('gauge').querySelector('i');i.style.bottom=f(z0)+'%';i.style.height=f(z1)-f(z0)+'%';$('gz').style.bottom=(f(z0)+f(z1))/2+'%';$('gz').textContent=lab}
// 由質心與姿態推回掛點位置（飛船橫躺時掛點偏向機頭）
function place(){const c=g.com,L=g.ship?11:27,a=g.tilt.x+g.flip;g.pos.x=c.x+L*Math.sin(a);g.pos.y=c.y+L*Math.cos(a)*Math.cos(g.tilt.z);g.pos.z=c.z+L*Math.sin(g.tilt.z)*Math.cos(a)}
function enterGlide(){if(g.ship){const e=Math.hypot(g.imp.x,g.imp.z);Object.assign(g,{aErr:e,stage:'glide',t:0,off:{x:g.imp.x*190,z:g.imp.z*190},ov:{x:0,z:0},tw:{x:0,z:0}});rr=Math.max(300,e*250);say(g.burnt>.25?'襟翼受損，舵效變差':'空氣變濃，用襟翼對準塔架',2.4);return}
  const e=Math.hypot(g.imp.x,g.imp.z);g.aErr=e;g.fuel=clamp(48+g.fuel,20,100);Object.assign(g,{stage:'glide',t:0,thr:0,ring:false,pos:{...g.pos},off:{x:g.imp.x*260,z:g.imp.z*260},ov:{x:0,z:0},tw:{x:0,z:0}});rr=Math.max(300,e*330);say('格柵翼展開，對準塔架',2.4)}
function enterFall(x,z){if(g.ship){Object.assign(g,{stage:'fall',space:false,hi:0,heat:0,rush:70,thr:0,lit:3,aim:true,white:0,flip:Math.PI/2,roll:Math.PI/2,ft:0,ign:null,pos:{x,y:1300,z},vel:{x:0,y:-VS,z:0},tilt:{x:0,z:0},tw:{x:0,z:0},lw:null});g.cp={x,z,fuel:g.fuel,aErr:g.aErr};$('flash').style.opacity=1;setGauge(300,1300,665,835,t('點火區'));rr=Math.max(130,Math.hypot(x,z)*1.4);W.camera(0,g,true);say('進入綠色區時點火翻正',1.8);return}
  Object.assign(g,{stage:'fall',space:false,hi:0,heat:0,rush:90,ring:true,thr:0,aim:true,white:0,pos:{x,y:2700,z},vel:{x:0,y:-V0,z:0},tilt:{x:0,z:0},tw:{x:0,z:0},lw:null});g.cp={x,z,fuel:g.fuel,aErr:g.aErr};$('flash').style.opacity=1;setGauge(1100,2700,1590,2000,t('點火區'));rr=Math.max(130,Math.hypot(x,z)*1.4);W.camera(0,g,true);say('進入綠色區時點火',1.8)}
function enterCatch(){if(!g.ship&&g.stage==='fall'){W.flareOff(g);burst(1100,90,1.1,.6)}Object.assign(g,{stage:'catch',rush:0,ring:false,aim:true});{const z=g.ship?(g.real?[24,58]:[4,34]):g.real?[12,54]:[3,32];setGauge(-10,100,z[0],z[1],t('夾取區'))}g.lit=3}
function ignite(){if(g.stage!=='fall'||g.ign!=null||g.out)return;const y=g.pos.y-640;g.ign=g.ship?clamp(36+(750-g.pos.y)/9,12,70):y>0?(V0*V0-VH())/(2*y):99;burst(700,90,1.4,.8);rumble(420,.5);W.hit(.35);W.ignite(g.vel.y);say(g.ign<27?'點火偏早，多耗推進劑':g.ign>46?'點火偏晚！':'點火時機很好',1.3);if(g.fault?.at===9999)engineFail()}
function engineFail(){const f=g.fault;g.fault=null;g.dead={x:f.x,z:f.z};g.hadFail=true;for(const k of['x','z'])g.tw[k]+=f[k]*.16;{const[fx,fz]=toScreen(f.x,f.z);say(t(g.ship?'引擎異常！{0}側引擎熄火，往{1}推':'引擎異常！{0}半圈熄火，往{1}推',t(fx<0?'左':fx>0?'右':fz<0?'後':'前'),t(fx<0?'右':fx>0?'左':fz<0?'下':'上')),3.2)}burst(1800,60,1.2,.9);W.hit(.6);tone(880,.18,.15,'square');tone(880,.18,.15,'square',.3);W.puffAt(g.pos.x,g.pos.y-LEN,g.pos.z)}
function divert(title,why){lose(title,why);g.mode='lost';g.div=true;g.t=0;g.thr=0;$('hud').hidden=true;g.white=0;endSoon(false,1300)}
function menu(){endId++;g.mode='menu';W.reset();W.setVehicle(opt.ship);Object.assign(g,{leanX:0,leanZ:0,side:0,ship:opt.ship,flip:0,roll:0,stage:'',lit:3,space:false,hi:0,rush:0,heat:0,ring:false,dead:null,white:0,t:0,pos:{x:0,y:ARM_Y+1,z:0},vel:{x:0,y:0,z:0},tilt:{x:0,z:0},arm:0,thr:0,aim:false,vent:true,tum:null,wind:{x:5,z:-1},u:{x:0,z:0}});paused=false;slow=1;
  const m=sel<5?MISSIONS[sel]:free;W.setSky(m.time,m.wx);W.camera(0,g,true);$('hud').hidden=$('end').hidden=$('stop').hidden=true;$('menu').hidden=false;list()}
function list(){$('list').innerHTML=[...MISSIONS,{n:'自由試飛',d:'自己設定風和天氣'}].map((m,i)=>`<button data-i="${i}" aria-pressed="${i===sel}"><b>${t(m.n)}</b><small>${t(m.d)}</small><em>${best[bkey().slice(0,-1)+i]?t('{0} 分',+best[bkey().slice(0,-1)+i]):''}</em></button>`).join('');$('free').hidden=sel!==5;document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===opt[b.dataset.o]));$('mdesc').textContent=t(opt.ship?'橫著落下，點火翻正後夾住。':'從太空返航，直立降落夾住。')+t(opt.real?'慣性重，偶有引擎熄火。':'反應快，適合上手。')}
$('lang').onclick=$('lang2').onclick=()=>{lang=lang==='en'?'zh':'en';opt.lang=lang;save.set('opt',opt);applyLang();list();freeOut();muteT();$('voice').textContent=t(voice.on?'聲控：開':'聲控：關');if(voice.msg)vmsg(voice.msg)};
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;opt[b.dataset.o]=+b.dataset.v;save.set('opt',opt);if(b.dataset.o==='ship')W?.setVehicle(opt.ship);list()};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.i;save.set('sel',sel);const m=sel<5?MISSIONS[sel]:free;W&&W.setSky(m.time,m.wx);list();$('list').children[sel].focus({preventScroll:true})};
const fmap={fw:'wind',fd:'from',fg:'gust',fs:'wx',ft:'time',fe:'eng'};
function freeOut(){for(const k in fmap){const e=$(k),o=e.parentNode.querySelector('output');if(o)o.textContent=k==='fw'?e.value+' m/s':k==='fd'?t(dirName(+e.value)):e.value+'%'}}
for(const k in fmap){$(k).value=free[fmap[k]];$(k).oninput=()=>{free[fmap[k]]=$(k).value;save.set('free',free);freeOut();if(k==='fs'||k==='ft')W.setSky(free.time,free.wx)}}freeOut();

const VIEWS=['追蹤視角','俯視視角','仰拍視角','塔架鏡頭（方向已對應畫面）','機上鏡頭'];
function nextView(){g.view=(g.view+1)%5;if(g.mode==='fly')say(VIEWS[g.view],1.3)}
// 畫面相對世界的轉向：0 正常、2 前後左右對調（塔架鏡頭）、1 朝箭尾看（飛船橫躺時的機上鏡頭）
const rot=()=>g.view===3&&(g.stage==='fall'||g.stage==='catch')?2:g.view===4&&g.ship&&g.flip>.8?1:0;
const toWorld=(x,y)=>{const r=rot();return r===2?[-x,-y]:r===1?[y,-x]:[x,y]},toScreen=(x,z)=>{const r=rot();return r===2?[-x,-z]:r===1?[-z,x]:[x,z]};
function clampArms(){if(g.mode!=='fly'||g.out)return;if(g.stage==='fall')return ignite();if(g.stage!=='catch')return;g.armT=g.armT?0:1;if(g.armT){g.closeAt=g.pos.y-ARM_Y;g.err={x:g.pos.x,z:g.pos.z}}burst(900,300,.35,.35,'bandpass')}
function lose(title,why){if(g.res)return;g.res={title,why};}
function crashFall(title,why){ // 失去支撐，墜落
  lose(title,why);g.out=true;g.thr=0;g.aim=false;g.tum={x:0,z:0};g.tumV={x:rnd(-.25,.25)+g.tilt.z,z:rnd(-.2,.2)-g.tilt.x};if(!calm)slow=.6;say(title,1.6)}
function explode(big=true){rumble(900,1);const p={x:g.pos.x,y:Math.max(8,g.pos.y-LEN*.7),z:g.pos.z};const v=W.rocket.position.clone().set(p.x,p.y,p.z);
  W.rocket.visible=false;W.boom(v,1.15);W.shatter(W.rocket.position,0);if(p.y<45){W.scorch.position.set(p.x,.4,p.z);W.scorch.visible=true;for(let i=0;i<4;i++)W.burn(p.x+rnd(-22,22),1,p.z+rnd(-18,18),rnd(.6,1.3));if(Math.hypot(p.x,p.z)<24)W.knockMount()}
  W.hit(1.25);bang(1);g.mode='lost';g.t=0;g.thr=0;g.aim=false;g.tum=null;slow=calm?1:.35;if(!calm){$('flash').style.opacity=.55}$('hud').hidden=true;endSoon(false)}
const gapAt=z=>GAP+(z-PIV)*Math.tan(g.arm);

function wind(dt){const m=g.m,a=m.from*Math.PI/180,t=g.t+g.ph,hi=1+.35*smooth(150,600,g.pos.y);
  const n=(s)=>Math.sin(t*.9+s)*.5+Math.sin(t*2.1+s*2.3)*.32+Math.sin(t*4.7+s*1.7)*.18;const k=m.wind*(1+n(0)*m.gust*1.1)*hi,sw=n(5)*m.gust*.6;
  g.wind.x=-Math.sin(a+sw)*k;g.wind.z=Math.cos(a+sw)*k} // 北＝-z
function step(dt){g.t+=dt;const p=g.pos,v=g.vel;
  if(g.mode==='menu'){g.wind.x=6+Math.sin(g.t*.7)*2;g.wind.z=-2;return}
  wind(dt);
  const ta=g.armT?0:OPEN,rate=OPEN/ARMT()*dt;g.arm+=clamp(ta-g.arm,-rate,rate);
  if(g.ship&&g.swT!=null&&g.mode==='fly'){g.swT+=dt;const T=g.real?4.6:3.6,k=clamp(g.swT/T,0,1);g.leanX=-.36*Math.sin(Math.PI*Math.pow(k,.75))*(1-k*.35)*smooth(20,70,p.y-ARM_Y);if(k>=1)g.swT=null}
  if(g.mode==='won'){g.leanX*=1-dt*2;g.leanZ*=1-dt*2;g.tilt.x*=1-dt;g.tilt.z*=1-dt;const s=Math.exp(-g.t*.9)*.5;p.x+=(Math.sin(g.t*3)*s*.6-p.x)*Math.min(1,dt*3);p.y=ARM_Y+1+Math.sin(g.t*8)*Math.exp(-g.t*3)*.6;g.thr=g.lit?Math.max(.5,g.thr-dt*.5):0;g.dead=null;
    const n=g.t<.5?3:g.t<1.5?2:g.t<2.4?1:0;if(n<g.lit){g.lit=n;W.cutoff(g);burst(900,120,.5,.45);if(!n)burst(2600,500,2.8,.16,'bandpass')}g.u.x=g.u.z=0;return}
  if(g.mode==='lost')return;
  if(g.out){v.y-=9.8*1.5*dt;p.x+=v.x*dt;p.y+=v.y*dt;p.z+=v.z*dt;g.tum.x+=g.tumV.x*dt;g.tum.z+=g.tumV.z*dt;g.u.x=g.u.z=0;
    const near=Math.hypot(p.x,p.z)<13;if(p.y-LEN*Math.cos(g.tum.x)*Math.cos(g.tum.z)<(near?18:0))explode();return}
  // 輸入
  let ux=pad.x+(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0),uz=pad.z+(keys.has('ArrowDown')||keys.has('KeyS')?1:0)-(keys.has('ArrowUp')||keys.has('KeyW')?1:0),br=brakeP||keys.has('ShiftLeft')||keys.has('ShiftRight');
  ux+=gp.x;uz+=gp.z;br=br||gp.br;
  [ux,uz]=toWorld(ux,uz);let fire=fireP||keys.has('Space')||gp.fire;if(g.bot)[ux,uz,br,fire]=g.bot(g);
  ux=clamp(ux,-1,1);uz=clamp(uz,-1,1);
  if(g.stage==='entry')return entry(dt,ux,uz);if(g.stage==='boost')return boost(dt,ux,uz,fire);if(g.stage==='glide')return glide(dt,ux,uz);
  if(g.fuel<=0)ux=uz=br=0;const R_=g.real,falling=g.stage==='fall',lit=!falling||g.ign!=null;if(falling)br=0;
  g.u.x=ux;g.u.z=uz;g.puff=!!(ux||uz);g.br=!!br;g.fuel=Math.max(0,g.fuel-dt*((Math.abs(ux)+Math.abs(uz))*(R_?3.6:4.2)+(br?6:0)));
  if(g.fault&&!falling&&p.y<g.fault.at)engineFail();
  const h=Math.max(0,p.y-ARM_Y);
  if(falling){if(g.ship)shipDown(dt,h);else if(!lit)g.thr=0;else{const need=p.y>641?(v.y*v.y-VH())/(2*(p.y-640)):99,a=clamp(need,10,R_?54:60);v.y+=a*dt;g.thr=clamp(g.thr+dt*4,0,1);if(a<32)g.fuel=Math.max(0,g.fuel-dt*5);if(a>47)g.fuel=Math.max(0,g.fuel-dt*3);
      if(-v.y<=prof(h)+.5){enterCatch();if(!g.dead)say(sel?'剩 3 具引擎，對準夾臂':'把圓圈送進兩支夾臂中間',2)}}
    p.y+=v.y*dt;g.rush=lit?(g.ship?25:60):g.ship?70:90;
    if(p.y-LEN<ARM_Y&&Math.hypot(p.x,p.z-TZ/2)<20&&g.stage==='fall'){lose('點火太晚','來不及減速就衝進塔架。看到綠色點火區就要按下。');W.collapse(60,Math.sign(v.x)||1);p.y=ARM_Y+20;explode();return}
    if(p.y<LEN&&g.stage==='fall'){p.y=LEN;lose(lit?'點火太晚':'沒有點火','減速距離不夠，火箭高速墜地。看到綠色點火區就要按下。');explode();return}}
  else{if(g.ship&&g.lit===3&&!g.dead&&h<150)g.lit=2;let tv=-prof(h);if(br)tv*=.5;if(g.dead)tv*=1.12;v.y+=(tv-v.y)*Math.min(1,dt*1.6)+(br?0:(prof(h+.4)**2-prof(h-.4)**2)/1.6*dt);p.y+=v.y*dt;g.thr=clamp(.72+(br?.28:0)+.1*smooth(300,100,p.y),0,1)}
  for(const k of['x','z']){const u=g.lag[k]+=(g.u[k]-g.lag[k])*Math.min(1,dt*(R_?2.6:30)),w=g.wind[k];
    const tgt=u*.095+(g.dead&&lit?g.dead[k]*.062:0),gu=(w-(g.lw?.[k]??w))/dt;g.tw[k]+=((tgt-g.tilt[k])*(R_?3.4:7)*(g.ship?1.25:1)-g.tw[k]*(R_?1.7:2.6)+clamp(gu,-40,40)*.012+w*.0012)*dt;g.tilt[k]+=g.tw[k]*dt;
    let a=u*(lit?(R_?2.5:3.2):7)+(lit?9.8*Math.tan(g.tilt[k]):0)+(g.ship?.08:.06)*(w-v[k]);if(!g.u[k]&&g.fuel>0)a-=g.m.assist*(R_?.4:1)*v[k];v[k]+=a*dt;p[k]+=v[k]*dt}
  g.lw={x:g.wind.x,z:g.wind.z};if(!g.ship){const L=falling?16/57.3*smooth(0,.8,g.thr):leanAt(h),q=Math.min(1,dt*3);g.leanZ+=(L-g.leanZ)*q;g.leanX+=(L*.6*g.lx*smooth(70,130,h)-g.leanX)*q}if(falling)return;
  // 碰撞與捕捉
  const dy=p.y-ARM_Y,bot=p.y-LEN,below=dy;const xa=p.x-Math.tan(g.tilt.x)*below,za=p.z-Math.tan(g.tilt.z)*below;
  if(bot<146&&za-R<TZ+6&&za+R>TZ-7&&Math.abs(xa)<6+R){lose('撞上塔架','往塔架方向推過頭了，靠近時要提早反向煞住。');W.collapse(clamp(p.y-20,40,120),Math.sign(v.x)||1);W.boom(W.rocket.position.clone().setY(Math.min(p.y,130)-10),.8);explode();return}
  if(bot<ARM_Y&&dy>-1){const inZ=za<PIV+34+R*.6&&za>PIV-2,ov=Math.abs(xa)+R-gapAt(Math.min(za,PIV+34)),s=Math.sign(xa)||1;
    if(!g.passed){g.passed=true;if(inZ&&(g.arm<.12||ov>0)){const early=g.arm<.2;W.puffAt(p.x,ARM_Y,p.z);W.breakArm(s>0?1:0,s);if(early)W.breakArm(s>0?0:1,-s);W.boom(W.rocket.position.clone().set(xa,ARM_Y-2,za),.45);W.hit(.8);bang(.5);crashFall(early?'夾臂太早合攏':'壓垮夾臂',early?'箭體還在上方，夾臂就關起來了。等箭尾通過夾臂再夾。':'下來時左右偏太多，直接砸在夾臂上。');return}}
    if(inZ&&ov>0){const lim=ov>3.4;const rel=Math.max(0,v.x*s);g.scrape+=(rel*.05+ov*.035);if(lim||g.scrape>1){W.breakArm(s>0?1:0,s);W.boom(W.rocket.position.clone().set(xa+s*R,ARM_Y-2,za),.45);W.hit(.8);bang(.5);crashFall('撞斷夾臂','側向速度太快，箭體把夾臂撞斷了。合攏前先把側移停下來。');return}
      p.x-=s*ov;v.x=-v.x*.25-s*.6;W.puffAt(xa+s*R,ARM_Y-1,za);W.hit(.3);if(!g.sc||g.t-g.sc>.2){burst(2400,700,.2,.35,'bandpass');g.sc=g.t}}}
  if(dy<=1&&!g.res){const ti=Math.hypot(g.tilt.x,g.tilt.z)*57.3;
    if(g.arm<.05&&Math.abs(p.x)<3&&p.z>PIV+4&&p.z<15){if(ti>(g.real?7.5:9))crashFall('傾斜滑脫','箭體太斜，沒能掛穩在夾臂上。');else win(ti)}
    else if(g.arm<.05||p.z>=15||Math.abs(p.x)>14){W.hit(.2);crashFall('夾空了','火箭不在兩支夾臂中間。用定位圖把點對準中心。')}
    else crashFall(g.armT?'晚了一步':'沒有夾',g.armT?t('夾臂合攏約需 {0} 秒，一進入綠色夾取區就要按下。',ARMT()):'火箭穿過夾臂掉下去了。進入綠色夾取區時按「夾」。')}
}
// 飛船：橫躺下墜 → 點火翻正 → 減速交給夾取段
function shipDown(dt,h){const v=g.vel,p=g.pos,R_=g.real,T=R_?3.2:2.6;if(g.ign==null){g.thr=0;v.y+=(-VS-v.y)*dt;return}
  g.ft+=dt;const q=clamp(g.ft/T,0,1);g.thr=clamp(g.thr+dt*4,0,1);
  if(q<1){g.flip=Math.PI/2*(1-smooth(0,1,q))-.09*Math.sin(Math.PI*smooth(.55,1,q))+1e-4;g.roll=Math.PI/2*(1-smooth(.3,1,q));v.y+=13*Math.cos(g.flip)*dt;v.x+=Math.sin(g.flip)*(R_?5.5:3.6)*dt;return}
  if(g.flip)g.swT=0;g.flip=g.roll=0;const y1=ARM_Y+150,need=p.y>y1+1?(v.y*v.y-prof(150)**2)/(2*(p.y-y1)):99,a=clamp(need,2.5,R_?21:25);v.y+=a*dt;if(a<8)g.fuel=Math.max(0,g.fuel-dt*5);if(a>18)g.fuel=Math.max(0,g.fuel-dt*3);
  if(-v.y<=prof(h)+.5){enterCatch();if(!g.dead)say('翻正了，對準夾臂',1.8)}}
// 再入：修正落點會讓迎風面升溫，太燙就要放開
const ET=20;
function entry(dt,ux,uz){const R_=g.real,q=clamp(g.t/ET,0,1);g.u.x=ux;g.u.z=uz;g.puff=q<.25&&!!(ux||uz);g.wind.x=g.wind.z=0;let m=0;
  for(const[k,u]of[['x',ux],['z',uz]]){g.lag[k]+=(u-g.lag[k])*Math.min(1,dt*(R_?1.7:4));g.imp[k]+=g.lag[k]*1.15*dt;g.tilt[k]+=(g.lag[k]*(k==='x'?.17:.3)-g.tilt[k])*Math.min(1,dt*3);m+=g.lag[k]**2}
  g.temp+=(28+44*Math.sin(Math.PI*Math.pow(q,.8))+Math.sqrt(m)*(R_?50:42)-g.temp)*dt*.55;if(g.temp>100)g.burnt+=(g.temp-100)*dt*(R_?.05:.035);
  g.heat=smooth(24,100,g.temp)*1.1;g.hi=1-.42*q;g.rush=lerp(20,60,q);place();
  const e=Math.hypot(g.imp.x,g.imp.z);g.good=e<.8||(e>.01&&-(g.imp.x*g.lag.x+g.imp.z*g.lag.z)/e>.5);g.cue=g.temp>92?'溫度過高，先放開！':e<.7?'落點對準了':'';if(g.t>3&&g.cue!==g.lc){g.lc=g.cue;if(g.cue)say(g.cue,1.3)}
  if(g.burnt>=1){lose('隔熱失效','再入時溫度過高太久，箭體燒穿了。溫度超過九成就先放開方向鍵。');W.rocket.visible=false;const v=W.rocket.position.clone().set(g.com.x,g.com.y,g.com.z);W.boom(v,1.1);W.boom(v,.7);W.hit(1);bang(.8);g.mode='lost';g.div=true;g.heat=0;g.t=0;$('hud').hidden=true;endSoon(false,2600);return}
  if(q>=1){if(e<4)enterGlide();else divert('落點偏離',t('再入結束時，預測落點離塔架還有 {0} 公里，只能改降海面。',e.toFixed(1)))}}
// 返航點火：機頭方向決定推力方向，把預測落點推回塔架
function boost(dt,ux,uz,fire){const R_=g.real,c=g.com;if(g.stg===0&&g.t>.45){g.stg=1;W.staging();W.hit(.7);burst(1500,60,2,.9);say('熱分離！',1.1)}if(g.stg===1&&g.t>1.7){g.stg=2;say('翻轉火箭，讓機頭指向塔架',2.6)}if(g.t<1.5)ux=uz=fire=0;g.u.x=ux;g.u.z=uz;g.puff=!!(ux||uz);g.wind.x=g.wind.z=0;
  for(const[k,u]of[['x',ux],['z',uz]]){g.tw[k]+=(u*(R_?.85:1.7)-g.tw[k]*(u?(R_?.45:.8):(R_?.6:3)))*dt;g.tilt[k]=clamp(g.tilt[k]+g.tw[k]*dt,-1.45,1.45);if(Math.abs(g.tilt[k])>=1.45)g.tw[k]=0}
  const on=fire&&g.fuel>0;g.thr=clamp(g.thr+(on?dt*(R_?1.8:4):-dt*(R_?2.2:5)),0,1);g.fuel=Math.max(0,g.fuel-dt*g.thr*5);
  const sx=Math.sin(g.tilt.x),sz=Math.sin(g.tilt.z);g.imp.x+=sx*g.thr*1.75*dt;g.imp.z+=sz*g.thr*1.75*dt;
  g.pos.x=c.x+27*sx;g.pos.y=c.y+27*Math.cos(g.tilt.x)*Math.cos(g.tilt.z);g.pos.z=c.z+27*sz;g.vel.x=g.vel.y=g.vel.z=0;
  const e=Math.hypot(g.imp.x,g.imp.z),al=e>.01?-(g.imp.x*sx+g.imp.z*sz)/e:0;g.cue=e<.8?'放開！':al>.8&&!on?'按住點火':'';g.good=al>.8||e<.8;
  if(g.t>4.2&&g.cue!==g.lc){g.lc=g.cue;if(g.cue)say(g.cue,1.4)}
  g.idle=g.thr<.02&&e<1?g.idle+dt:0;
  if(g.idle>.8)return enterGlide();
  if(g.t>30||g.fuel<=0&&g.thr<=0){if(e<3)enterGlide();else divert('落點偏離',t('返航點火後，預測落點離塔架還有 {0} 公里，只能改降海面。',e.toFixed(1)))}}
// 格柵翼滑翔：空氣越濃，舵越有力
const GT=14;
function glide(dt,ux,uz){const R_=g.real,q=clamp(g.t/GT,0,1),den=.3+.7*q,m=g.m;g.puff=false;g.u.x=ux;g.u.z=uz;
  for(const[k,u]of[['x',ux],['z',uz]]){g.lag[k]+=(u-g.lag[k])*Math.min(1,dt*(R_?2.2:8));const w=g.wind[k]*(1.1+Math.sin(g.t*.8+(k==='x'?0:2))*.9);
    g.ov[k]+=(g.lag[k]*(R_?46:62)*(1-.45*Math.min(1,g.burnt))*den+w*(R_?.6:.85)-g.ov[k]*(R_?.28:.5))*dt;g.off[k]+=g.ov[k]*dt;const tgt=g.lag[k]*.2+Math.sin(g.t*6+(k==='x'?0:1))*.008*m.wind/6;g.tilt[k]+=(tgt-g.tilt[k])*Math.min(1,dt*(g.t<2?1.6:3))}
  g.hi=(g.ship?.58:1)*(1-smooth(0,.95,q));g.heat=g.ship?Math.max(0,g.heat-dt*.35):smooth(.05,.25,q)*(1-smooth(.55,.85,q));g.rush=lerp(60,240,q);g.white=smooth(.93,1,q);place();
  const e=Math.hypot(g.off.x,g.off.z);g.good=e<120;
  if(q>=1){if(e>450)divert('偏離航道',t('滑翔結束時離塔架還有 {0} 公尺，超出修正範圍，改降海面。',Math.round(e)));else{const s=.45;enterFall(g.off.x*s,g.off.z*s)}}}
function win(ti){g.mode='won';g.t=0;g.wasDead=!!g.dead;g.vent=true;g.aim=false;rumble(260,.7);clank();W.hit(.45);W.puffAt(-5,ARM_Y,g.pos.z);W.puffAt(5,ARM_Y,g.pos.z);[523,659,784,1047].forEach((f,i)=>tone(f,.9,.12,'triangle',.5+i*.13));say('夾住了！',2);
  const d=Math.hypot(g.err.x,g.err.z),c=g.closeAt,parts=[['定位',30*clamp(1-(d-1)/10,0,1),30,d.toFixed(1)+' m'],['時機',30*clamp(1-Math.max(0,c-(g.ship?(g.real?44:20):g.real?38:18))/36,.1,1),30,t('高 {0} m',Math.round(c))],['姿態',20*clamp(1-ti/8,0,1),20,ti.toFixed(1)+'°'],['推進劑',20*clamp(g.fuel/45,0,1),20,t('剩 {0}%',Math.round(g.fuel))]];
  if(g.full){for(const q of parts){q[1]*=.8;q[2]*=.8}const i=g.ign??36;parts.unshift([g.ship?'再入':'返航',10*clamp(1-(g.aErr-.3)/2.5,0,1),10,t('差 {0} km',g.aErr.toFixed(1))],['點火',10*clamp(i<34?1-(34-i)/14:1-Math.max(0,i-44)/18,0,1),10,t(i<27?'偏早':i>46?'偏晚':'準時')])}
  g.score=clamp(Math.round(parts.reduce((s,q)=>s+q[1],0)-g.scrape*15+(g.wasDead?10:0)),10,100);g.parts=parts;if(!g.cpRun&&!(best[bkey()]>=g.score)){best[bkey()]=g.score;save.set('best',best)}endSoon(true,5200)}
let endId=0;const endSoon=(ok,ms=2600)=>{const id=++endId;setTimeout(()=>id===endId&&showEnd(ok),ms)};
function showEnd(ok){if(g.mode!=='won'&&g.mode!=='lost')return;slow=1;$('hud').hidden=true;$('end').hidden=false;$('ttl').textContent=t(ok?(g.score>=85?'完美捕捉':g.score>=60?'成功回收':'驚險夾住'):g.res.title);
  $('score').textContent=ok?g.score:'';$('why').textContent=t(ok?(g.wasDead?(g.ship?'少一具引擎還能夾住，加 10 分。':'半圈引擎熄火還能夾住，加 10 分。'):g.scrape>.1?'箭體和夾臂有擦撞，扣了一些分數。':'火箭穩穩掛在夾臂上。'):g.res.why);
  $('bars').innerHTML=ok?g.parts.map(([n,v,m,x])=>`<div><span>${t(n)}</span><i><u style="width:${v/m*100}%"></u></i><span>${x}</span></div>`).join(''):'';
  $('next').hidden=!(ok&&sel<4);$('cpb').hidden=!(g.full&&!ok&&!g.div);$('again').focus({preventScroll:true})}
$('go').onclick=()=>start();$('again').onclick=()=>start();$('cpb').onclick=()=>start('cp');$('home').onclick=$('quit').onclick=menu;$('next').onclick=()=>{sel++;save.set('sel',sel);start()};$('voice').onclick=toggleVoice;
const setPause=v=>{if(g.mode!=='fly')return;paused=v;$('stop').hidden=!v;keys.clear();fireP=brakeP=false;if(v)$('resume').focus()};
$('pause').onclick=()=>setPause(true);$('resume').onclick=()=>setPause(false);document.addEventListener('visibilitychange',()=>document.hidden&&setPause(true));
const muteT=()=>$('mute').textContent=t(muted?'開聲音':'靜音');muteT();$('mute').onclick=()=>{muted=!muted;save.set('mute',muted);muteT()};
$('cam').onclick=nextView;

// ---------- 說明頁 ----------
const guide=v=>{$('guide').hidden=!v;if(v){$('guide').scrollTop=0;$('gok').focus({preventScroll:true})}else save.set('seen',1)};
$('help').onclick=$('help2').onclick=()=>guide(true);$('gok').onclick=()=>guide(false);
if(!save.get('seen',0))guide(true);
addEventListener('keydown',e=>{if(!$('guide').hidden&&e.code==='Escape'){guide(false);e.stopImmediatePropagation()}},true);
// ---------- 遊戲手把（標準配置：A 確認、B 減速／返回、Y 視角、Start 暫停） ----------
const gp={x:0,z:0,br:false,fire:false,was:[],on:false,shown:false};
const pads=()=>{try{return navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):null}catch{return null}};
$('gpad').hidden=!pads();
function pollPad(){const q=pads()?.find(p=>p.connected!==false&&p.buttons.length>3);if(!q){if(gp.on){gp.on=false;gp.x=gp.z=0;gp.br=gp.fire=false;if(g.mode==='fly'&&!paused)setPause(true)}return}
  gp.on=true;if(!gp.shown&&!$('hud').hidden){gp.shown=true;say('已連接遊戲手把',1.4)}
  const d=v=>{const a=Math.abs(v||0);return a<.16?0:Math.sign(v)*Math.min(1,(a-.16)/.74)},b=i=>!!(q.buttons[i]&&(q.buttons[i].pressed||q.buttons[i].value>.4)),now=Array.from({length:16},(_,i)=>b(i)),hit=i=>now[i]&&!gp.was[i],
    sx=d(q.axes[0]),sy=d(q.axes[1]);now[16]=sy<-.6;now[17]=sy>.6;now[18]=Math.abs(sx)>.6;
  const live=g.mode==='fly'&&!paused&&$('guide').hidden;gp.x=live?clamp(sx+now[15]-now[14],-1,1):0;gp.z=live?clamp(sy+now[13]-now[12],-1,1):0;gp.br=live&&(now[1]||now[7]);gp.fire=live&&now[0]&&gp.armed;
  if(!now[0])gp.armed=true; // 用 A 開始後要先放開，才算點火
  if(!$('guide').hidden){if(hit(0)||hit(1))guide(false)}
  else if(live){if(hit(0)&&gp.armed)clampArms();if(hit(3))nextView();if(hit(9))setPause(true)}
  else if(paused){if(hit(0)||hit(9)){gp.armed=false;setPause(false)}else if(hit(1))menu()}
  else if(g.mode==='menu'){const mv=(hit(13)||hit(17)?1:0)-(hit(12)||hit(16)?1:0);if(mv)$('list').children[(sel+mv+6)%6].click();if(hit(2))$('opts').querySelector(`[data-o=ship][data-v="${1-opt.ship}"]`).click();if(hit(0)||hit(9)){gp.armed=false;start()}}
  else if(!$('end').hidden){if(hit(0)){gp.armed=false;start()}else if(hit(2)&&!$('cpb').hidden){gp.armed=false;start('cp')}else if(hit(3)&&!$('next').hidden){gp.armed=false;$('next').click()}else if(hit(1))menu()}
  gp.was=now;gp.q=q}
const rumble=(ms,k)=>{try{gp.on&&gp.q.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:k,weakMagnitude:k*.7})?.catch?.(()=>{})}catch{}};
// ---------- 操作 ----------
addEventListener('keydown',e=>{if(e.target.matches('input,select'))return;if(g.mode==='fly'){if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(e.repeat)return;keys.add(e.code);if(paused){if(e.code==='KeyP'||e.code==='Escape')setPause(false);return}if(e.code==='Space')clampArms();if(e.code==='KeyC')nextView();if(e.code==='KeyP'||e.code==='Escape')setPause(true)}});
addEventListener('keyup',e=>{keys.delete(e.code);if(g.mode==='fly'&&!paused&&e.code==='Space')e.preventDefault()});addEventListener('blur',()=>keys.clear());
const padE=$('pad'),arrows=Object.fromEntries([...padE.querySelectorAll('path')].map(p=>[p.dataset.d,p]));
const padMove=e=>{const r=padE.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1,l=Math.hypot(x,y);if(l<.16){pad.x=pad.z=0;return}pad.x=Math.abs(x)/l>.38?Math.sign(x):0;pad.z=Math.abs(y)/l>.38?Math.sign(y):0};
padE.onpointerdown=e=>{e.preventDefault();padE.setPointerCapture(e.pointerId);padMove(e)};padE.onpointermove=e=>{if(padE.hasPointerCapture(e.pointerId))padMove(e)};padE.onpointerup=padE.onpointercancel=()=>{pad.x=pad.z=0};
$('clamp').onpointerdown=e=>{e.preventDefault();$('clamp').setPointerCapture(e.pointerId);fireP=true;if(!paused)clampArms()};$('clamp').onpointerup=$('clamp').onpointercancel=()=>fireP=false;$('clamp').onkeydown=e=>{if(e.code==='Enter')clampArms()};
const bk=$('brake');bk.onpointerdown=e=>{e.preventDefault();bk.setPointerCapture(e.pointerId);brakeP=true};bk.onpointerup=bk.onpointercancel=()=>brakeP=false;
document.addEventListener('contextmenu',e=>e.preventDefault());

// ---------- 儀表 ----------
const rc=$('radar').getContext('2d');let rr=100;
function radar(){const c=$('radar'),s=c.clientWidth||136,d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(s*d))c.width=c.height=Math.round(s*d);{const r=rot(),S=s*d;r===2?rc.setTransform(-d,0,0,-d,S,S):r===1?rc.setTransform(0,d,-d,0,S,0):rc.setTransform(d,0,0,d,0,0)}rc.clearRect(0,0,s,s);const h=s/2,km=g.stage==='boost'||g.stage==='entry',p=km?g.imp:g.stage==='glide'?g.off:g.pos,vv=g.stage==='glide'?g.ov:g.vel;
  const need=clamp(Math.max(Math.abs(p.x),Math.abs(p.z))*1.3,km?2.5:26,1500);rr+=(need-rr)*.06;const k=(h-4)/rr,X=x=>h+x*k,Y=z=>h+z*k;
  rc.fillStyle='#21172bcc';rc.beginPath();rc.arc(h,h,h-1,0,7);rc.fill();rc.save();rc.clip();
  rc.strokeStyle='#ffffff33';rc.lineWidth=1;for(const r of km?[1,5,10]:[10,25,50,100,250,500]){rc.beginPath();rc.arc(h,h,r*k,0,7);rc.stroke()}
  if(km){const a=X(p.x),b=Y(p.z);rc.strokeStyle='#5fe3b0';rc.lineWidth=2.5;rc.beginPath();rc.arc(h,h,Math.max(6,.8*k),0,7);rc.stroke();rc.fillStyle='#ff5a36';rc.fillRect(h-2.5,h-2.5,5,5);
    rc.strokeStyle='#ffffff66';rc.setLineDash([4,4]);rc.lineWidth=1.5;rc.beginPath();rc.moveTo(a,b);rc.lineTo(h,h);rc.stroke();rc.setLineDash([]);
    const c=g.good?'#5fe3b0':'#fff',en=g.stage==='entry',nx=en?g.lag.x*30:Math.sin(g.tilt.x)*30,nz=en?g.lag.z*30:Math.sin(g.tilt.z)*30,q=Math.atan2(nz,nx);rc.strokeStyle=rc.fillStyle=c;rc.lineWidth=3;rc.beginPath();rc.moveTo(a,b);rc.lineTo(a+nx,b+nz);rc.stroke();rc.beginPath();rc.moveTo(a+nx+Math.cos(q)*7,b+nz+Math.sin(q)*7);rc.lineTo(a+nx+Math.cos(q+2.2)*6,b+nz+Math.sin(q+2.2)*6);rc.lineTo(a+nx+Math.cos(q-2.2)*6,b+nz+Math.sin(q-2.2)*6);rc.fill();
    rc.beginPath();rc.arc(a,b,5,0,7);rc.fill();rc.restore();rc.strokeStyle='#fff';rc.lineWidth=1.5;rc.beginPath();rc.arc(h,h,h-1.5,0,7);rc.stroke();return}
  if(rr>150){rc.strokeStyle='#5fe3b0';rc.lineWidth=2;rc.beginPath();rc.arc(h,h,Math.max(7,60*k),0,7);rc.stroke()}
  rc.fillStyle='#b9aebd';rc.fillRect(X(-6),Y(TZ-6),12*k,12*k);
  rc.strokeStyle='#ff5a36';rc.lineWidth=Math.max(2.5,2*k);for(const q of[-1,1]){rc.beginPath();rc.moveTo(X(q*(GAP+1)),Y(PIV));rc.lineTo(X(q*(GAP+1+Math.sin(g.arm)*34)),Y(PIV+Math.cos(g.arm)*34));rc.stroke()}
  rc.strokeStyle=rc.fillStyle=g.good?'#5fe3b0':'#fff';rc.lineWidth=2;rc.beginPath();rc.moveTo(X(p.x),Y(p.z));rc.lineTo(X(p.x+vv.x*2),Y(p.z+vv.z*2));rc.stroke();
  rc.beginPath();rc.arc(X(p.x),Y(p.z),Math.max(4,R*k),0,7);rc.fill();rc.restore();rc.strokeStyle='#fff';rc.lineWidth=1.5;rc.beginPath();rc.arc(h,h,h-1.5,0,7);rc.stroke()}
const ENB=[[0,-7,0],[6,4,0],[-6,4,0],...Array.from({length:10},(_,i)=>[Math.cos(i*.628)*21,Math.sin(i*.628)*21,1,i*.628])],ENS=[[7,-4,2],[-7,-4,2],[0,8,2],[17,10,3],[-17,10,3],[0,-19,3]];let EN,eg;
function setEng(ship){EN=ship?ENS:ENB;$('eng').innerHTML='<circle r="29" style="fill:#21172bcc"/>'+EN.map(([x,y,r])=>`<circle class="e" cx="${x}" cy="${y}" r="${r===3?7.5:r===2?5.2:4.6}"/>`).join('');eg=[...$('eng').querySelectorAll('.e')]}setEng(0);
const gem=$('gauge').querySelector('em'),fb=$('fuel').firstElementChild;let hudN=0;
function hud(){const live=g.mode==='fly';for(const k of['pad','acts','gauge','keys'])$(k).style.visibility=live?'':'hidden';const dy=g.pos.y-ARM_Y;const st=g.stage,gv=st==='fall'?g.pos.y:dy,[lo,hi,z0,z1]=g.ga||[-10,100,0,26];gem.style.bottom=clamp((gv-lo)/(hi-lo),0,1)*100+'%';radar();const[sx,sy]=toScreen(g.u.x,g.u.z);for(const[k,on]of[['l',sx<0],['r',sx>0],['u',sy<0],['d',sy>0]])arrows[k].classList.toggle('on',on);
  $('clamp').classList.toggle('go',g.mode==='fly'&&!g.out&&(st==='fall'?g.ign==null&&gv<z1&&gv>z0-150:st==='catch'?!g.armT&&dy<z1&&dy>z0:st==='boost'&&g.cue==='按住點火'));bk.classList.toggle('on',!!g.br);if(hudN++%4)return;
  const cl=t(st==='catch'?'夾':'點火');if($('cl').textContent!==cl){$('cl').textContent=cl;$('clamp').classList.toggle('two',cl.length>1)}
  $('gauge').hidden=st==='boost'||st==='glide'||st==='entry';bk.hidden=st!=='catch';$('clamp').hidden=st==='glide'||st==='entry';$('phase').textContent=(g.full?`${Object.keys(steps()).indexOf(st)+1}/4 `:'')+t(steps()[st]);$('wind').style.visibility=st==='boost'||st==='entry'?'hidden':'';
  eg.forEach((e,i)=>{const[x,y,r,a]=EN[i];if(r>1){const bad=r===2&&g.dead&&x*g.dead.x+y*g.dead.z>2.6;e.setAttribute('class','e '+(bad?'bad':r===2&&g.thr>.05&&(g.dead||i<g.lit)?'on':''));return}const dd=g.dead&&r&&Math.cos(a)*g.dead.x+Math.sin(a)*g.dead.z>-.05,on=g.thr>.05&&(r?g.ring||g.dead:i<(g.lit??3))&&!dd;e.setAttribute('class','e '+(dd?'bad':on?'on':''))});
  const q=clamp(g.t/GT,0,1);const en=st==='entry';$('altl').textContent=t(st==='boost'||en?'預測落點離塔架':st==='glide'?'高度':'距夾臂高度');$('alt').textContent=st==='boost'||en?Math.hypot(g.imp.x,g.imp.z).toFixed(1)+' km':st==='glide'?lerp(6.7,1.65,Math.sqrt(q))**2>=10?Math.round(lerp(6.7,1.65,Math.sqrt(q))**2)+' km':(lerp(6.7,1.65,Math.sqrt(q))**2).toFixed(1)+' km':Math.max(0,Math.round(dy))+' m';$('spd').textContent=en?t('高度 {0} km',Math.round(lerp(98,45,clamp(g.t/ET,0,1)))):st==='boost'?t('高度 {0} km',Math.round(68+8*Math.sin(Math.min(g.t,28)/28*3.1))):st==='glide'?t('偏離 {0} m',Math.round(Math.hypot(g.off.x,g.off.z))):t('下降 {0}　側移 {1} m/s',Math.abs(g.vel.y).toFixed(0),Math.hypot(g.vel.x,g.vel.z).toFixed(1));fb.style.width=g.fuel+'%';fb.style.background=g.fuel<25?'#ff5a36':'#fff';$('fuelt').textContent=t('推進劑 {0}%',Math.round(g.fuel));if(en){fb.style.width=Math.min(100,g.temp)+'%';fb.style.background=g.temp>85?'#ff5a36':g.temp>65?'#ffc27a':'#fff';$('fuelt').textContent=t('隔熱溫度 {0}%',Math.round(g.temp))}
  const s=Math.hypot(g.wind.x,g.wind.z),to=Math.atan2(g.wind.x,-g.wind.z)*57.296;$('warrow').setAttribute('transform',`rotate(${to+[0,90,180][rot()]})`);$('windt').textContent=`${t(dirName((to+540)%360))} ${s.toFixed(0)} m/s`;$('cst').textContent=t(st==='boost'?'按住':st==='fall'?(g.ign==null?'按一下':'減速中'):g.armT?'再按張開':'夾臂張開')}

// ---------- 主迴圈 ----------
let last=0,acc=0,slowN=0,fN=0;
function tick(dt){pollPad();if(!paused){const d=dt*slow;acc+=d;while(acc>=1/120){step(1/120);acc-=1/120}
    if(!g.space)g.good=Math.abs(g.pos.x)<3.5&&Math.abs(g.pos.z)<9;if(slow<1&&(g.mode==='lost'||g.out))slow=Math.min(1,slow+dt*.32);
    W.update(d,g);if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on')}
  const f=$('flash');if(+f.style.opacity>0)f.style.opacity=Math.max(0,f.style.opacity-dt*1.4);
  if(g.white>+f.style.opacity)f.style.opacity=g.white;
  W.camera(dt,g);if(!$('hud').hidden)hud();hear();
  if(ac){const q=paused||g.mode==='menu'?0:1;out.gain.setTargetAtTime(muted?0:voice.on?.22:.8,ac.currentTime,.05);setv(rum,q*g.thr*.75);rum.f.value=130+g.thr*110;setv(hiss,q*(g.puff&&g.mode==='fly'&&!g.out?.12:0));setv(air,q*Math.min(.3,Math.hypot(g.wind.x,g.wind.z)*.012))}}
function frame(t){requestAnimationFrame(frame);if(window.__hold)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;tick(dt);W.render();
  fN++;if(dt>.03)slowN++;if(fN>=90){if(slowN>50&&W.quality>.55)W.setQuality(W.quality*.8);fN=slowN=0}} // 太慢時自動降解析度
if(W){menu();requestAnimationFrame(frame)}else list();
window.rocketGame={g,tick,W,start,clampArms,pick(i){sel=i},opt,free};
}
