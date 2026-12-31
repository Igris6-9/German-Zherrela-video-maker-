/* ============================================================
   Zherrela Studio v2 (scratch rebuild)
   Mobile-first: offline art backgrounds + tap-safe audio +
   turant recording start + har error Hindi mein screen par.
============================================================ */
'use strict';

/* ---------- LOOKS (style = art theme + text look + music) ---------- */
const LOOKS = {
  cinematic:{name:'Cinematic',emoji:'🎬',palette:['#141033','#4a2b7a','#e8763a'],scenery:'mountain',layers:['#3b2a63','#2c1f4d','#1d1438'],accent:'#ffb84d',sun:'#ffd9a0',text:'#ffffff',font:"'Montserrat',sans-serif",music:'cinematic',filter:'contrast(1.12) saturate(1.05)',grain:.07,letterbox:true,imgSuffix:'cinematic film still, dramatic movie lighting, shallow depth of field, epic scene, ultra detailed'},
  anime:{name:'Anime',emoji:'🌸',palette:['#6db9ff','#ffb3d9','#fff3b0'],scenery:'hills',layers:['#7fb069','#588157','#3a5a40'],accent:'#ff8fc7',sun:'#fff7cc',text:'#ffffff',font:"'Poppins',sans-serif",music:'upbeat',filter:'saturate(1.35) brightness(1.04)',grain:0,letterbox:false,imgSuffix:'beautiful anime illustration, studio ghibli inspired, vibrant colors, highly detailed'},
  neon:{name:'Neon City',emoji:'🌃',palette:['#05001f','#2a0a5e','#ff2e88'],scenery:'city',layers:[],accent:'#00e5ff',sun:'#ff5ec4',text:'#eaffff',font:"'Montserrat',sans-serif",music:'upbeat',filter:'saturate(1.3) contrast(1.15)',grain:.04,letterbox:false,imgSuffix:'cyberpunk neon city night, glowing pink and cyan lights, futuristic, cinematic, ultra detailed'},
  horror:{name:'Horror',emoji:'👻',palette:['#000000','#180404','#3d0a0a'],scenery:'night',layers:['#241016','#170a0e','#0d0508'],accent:'#ff3b30',sun:'#dcdcb8',text:'#f2f2f2',font:"'Montserrat',sans-serif",music:'horror',filter:'contrast(1.25) brightness(.8)',grain:.1,letterbox:true,imgSuffix:'dark horror movie scene, scary fog, eerie atmosphere, terrifying, cinematic lighting'},
  nature:{name:'Nature',emoji:'🌿',palette:['#8fd0ff','#cdeac0','#5da85f'],scenery:'hills',layers:['#8fce6e','#5da85f','#38663d'],accent:'#7ee08a',sun:'#fff3b0',text:'#ffffff',font:"'Poppins',sans-serif",music:'calm',filter:'saturate(1.2)',grain:.02,letterbox:false,imgSuffix:'breathtaking nature photography, mountains and golden sunlight,National Geographic style, vivid'},
  kids:{name:'Kids Fun',emoji:'🎈',palette:['#7dd6ff','#c2f7ff','#ffe9a8'],scenery:'rainbow',layers:['#8fd07a','#69b65c','#478249'],accent:'#ffb703',sun:'#ffe66d',text:'#ffffff',font:"'Poppins',sans-serif",music:'kids',filter:'saturate(1.4) brightness(1.06)',grain:0,letterbox:false,imgSuffix:'cute colorful kids storybook illustration, rainbow, happy sunny day, 3d pixar style render'},
  romantic:{name:'Romantic',emoji:'💖',palette:['#2d0a3e','#93366d','#ffb38a'],scenery:'sea',layers:[],accent:'#ff9eb5',sun:'#ffc9a3',text:'#fff5f7',font:"'Caveat',cursive",music:'romantic',filter:'saturate(1.1) brightness(1.02)',grain:.03,letterbox:false,imgSuffix:'romantic couple at golden sunset, dreamy soft light, cherry blossoms, cinematic love scene'},
  business:{name:'Business',emoji:'💼',palette:['#0a1e3f','#1d4e89','#c9a24d'],scenery:'city',layers:[],accent:'#d4af37',sun:'#f5d67b',text:'#ffffff',font:"'Montserrat',sans-serif",music:'cinematic',filter:'contrast(1.08)',grain:.02,letterbox:false,imgSuffix:'modern corporate business photography, successful entrepreneur, sleek glass office skyline, premium'}
};

/* ---------- MUSIC MOODS ---------- */
const MOODS = {
  cinematic:{bpm:72,wave:'triangle',notes:[57,60,64,67,64,60,59,62],bass:[45,45,48,43],drum:0,vol:.5},
  upbeat:{bpm:116,wave:'triangle',notes:[69,72,76,79,76,72,74,76],bass:[45,48,52,43],drum:2,vol:.42},
  lofi:{bpm:76,wave:'sine',notes:[62,65,69,65,64,62,60,62],bass:[50,46,48,45],drum:1,vol:.5},
  horror:{bpm:52,wave:'sine',notes:[45,44,45,51,45,44,39,44],bass:[33,33,34,32],drum:0,vol:.55},
  romantic:{bpm:68,wave:'sine',notes:[65,69,72,76,72,69,67,69],bass:[53,48,50,55],drum:0,vol:.5},
  epic:{bpm:98,wave:'sawtooth',notes:[50,57,64,57,55,62,59,57],bass:[38,38,41,36],drum:2,vol:.3},
  kids:{bpm:122,wave:'triangle',notes:[72,76,79,84,79,76,74,76],bass:[48,55,48,55],drum:1,vol:.45},
  calm:{bpm:60,wave:'sine',notes:[69,72,76,81,76,72,69,72],bass:[45,50,45,50],drum:0,vol:.45}
};

/* ---------- TEMPLATES ---------- */
const TEMPLATES = [
  {emoji:'🎬',name:'Kahani',topic:'Ek gareeb ladka jo mehnat se bada aadmi bana',look:'cinematic',ratio:'16:9',
   lines:['Ek chhota sa ladka, Arjun, ek gareeb parivaar mein paida hua tha.','Log kehte the — iske paas kuch nahi hai, ye kabhi kuch nahi banega.','Lekin Arjun ke paas ek cheez thi — kabhi haar na maan-na.','Woh roz subah 4 baje uth-ta, padhai karta, aur sapno ki taraf badhta.','Saalo ki mehnat ke baad, wohi ladka ek din bada aadmi bana! 🏆','Agar kahani pasand aayi toh LIKE aur SUBSCRIBE zaroor karo! ❤️']},
  {emoji:'🔥',name:'Motivation',topic:'Haar mat maano, sapne sach hote hain',look:'cinematic',ratio:'9:16',
   lines:['HAR MAT MAANO! 🔥','Log tumhe todne ki koshish karenge...','Lekin yaad rakho — jeetne wale kabhi rukte nahi!','Aaj ki mehnat, kal ki pehchan banegi. 💪','Uth khada ho, aur apna kal khud likh!','TUM KAR SAKTE HO! 🚀']},
  {emoji:'👻',name:'Horror Kahani',topic:'Purani haveli ka raaz',look:'horror',ratio:'9:16',
   lines:['Us purani haveli mein... koi rehta nahi tha.','Lekin raat 12 baje, wahan se ajeeb awaazein aati thi...','Ek ladka himmat karke andar gaya.','Andar use ek purana aaina mila... jismein uska chehra nahi tha! 😱','Tabhi peeche se kisi ne kaha... "Mujhe tumhara chehra chahiye..."','Kya woh ladka bach paya? Agle part mein pata chalega! 👻']},
  {emoji:'🎈',name:'Baccho ki Kahani',topic:'Ek nanhi chidiya aur bada sapna',look:'kids',ratio:'9:16',
   lines:['🐦 Ek thi nanhi si chidiya, naam tha Chutki.','Chutki ko baadalon ke upar udna bahut pasand tha!','Ek din woh itni unchi udi... ki suraj ko chhu liya! ☀️','Saare dost bole — Wah Chutki, tum toh superstar ho! ⭐','Sapne dekhne walon ko aasman chhota padta hai! 🌈','Kahani kaisi lagi? Ek ❤️ zaroor dena!']},
  {emoji:'🛍️',name:'Product Ad',topic:'Bluetooth Headphones — dhamaka offer',look:'business',ratio:'1:1',
   lines:['🎧 Suno... suno... suno! DHAMAAKA OFFER!','Naye Bluetooth Headphones — 40 ghante battery! 🔋','Sound itna crystal clear ki dil dhadke! 🔊','Aaj hi order karo — limited time ke liye! ⏰','Link bio mein hai — abhi click karo! 🛒']}
];
const HOOKS = {
  cinematic:'🎬 Ye kahani aapko hila kar rakh degi...', anime:'🌸 Ek nayi anime duniya mein swagat hai!',
  neon:'🌃 Sheher ki neon roshniyon ke beech chhupa hai ek raaz...', horror:'👻 Ye kahani sunne ke baad aap akele nahi so paoge...',
  nature:'🌿 Prakriti ki god mein chhupa hai ek sundar sach...', kids:'🎈 Baccho, ek bahut pyaari kahani suno!',
  romantic:'💖 Kuch ehsaas sirf mehsoos kiye jaate hain...', business:'💼 Aaj ek aisa idea jo zindagi badal sakta hai.'
};
function generateScript(topic, lookKey){
  const t=((topic||'ek amazing kahani').trim().replace(/\.$/,''));
  const cap=t.charAt(0).toUpperCase()+t.slice(1);
  return [
    HOOKS[lookKey]||HOOKS.cinematic,
    'Aaj ki kahani hai — '+cap+'.',
    'Shuruaat mein sab aam lag raha tha... phir kuch aisa hua jisne sab badal diya.',
    'Mushkilein aayi, logon ne kaha "tum nahi kar paoge"... lekin haar maanna seekha hi nahi tha.',
    'Aur phir woh pal aaya — jab mehnat ne rang dikhaya! ✨',
    'Seekh ye hai: jo rukta nahi, wahi manzil paata hai. 💪',
    'Video pasand aayi toh LIKE aur SUBSCRIBE zaroor karo! ❤️'
  ];
}

/* ---------- STATE / DOM ---------- */
const $=id=>document.getElementById(id);
const canvas=$('videoCanvas'), ctx=canvas.getContext('2d');
const RATIOS={'16:9':{w:1920,h:1080,label:'16:9 • YouTube HD'},'9:16':{w:1080,h:1920,label:'9:16 • Reels HD'},'1:1':{w:1080,h:1080,label:'1:1 • Square'},'4:5':{w:1080,h:1350,label:'4:5 • Post'}};
let curLook='cinematic';
let scenes=[]; // {text, img, seed}
let playing=false, session=0;
let curRecorder=null, curWake=null, fadeDone=false;
const myVideos=[];
function setStatus(msg,isErr){ const el=$('statusText'); if(!el) return; el.textContent=msg; el.classList.toggle('error',!!isErr); }
function rng(seed){ let a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function textHash(s){ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return Math.abs(h); }

/* ---------- SUPPORT DETECTION ---------- */
function pickMime(){
  const opts=['video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  if(typeof window==='undefined'||typeof window.MediaRecorder==='undefined') return '';
  for(const o of opts){ try{ if(MediaRecorder.isTypeSupported(o)) return o; }catch(e){} }
  return '';
}
function detectSupport(){
  let cap=false;
  try{ cap=typeof document.createElement('canvas').captureStream==='function'; }catch(e){}
  const rec=typeof window.MediaRecorder!=='undefined';
  const mime=rec?pickMime():'';
  return {cap,rec,mime,ext:mime.indexOf('mp4')>=0?'mp4':'webm'};
}
function renderSupport(sup){
  const ul=$('supportList'); if(!ul) return;
  const okRec=sup.cap&&sup.rec;
  ul.innerHTML=
    '<li>'+(okRec?'✅':'❌')+' <b>Video banegi</b> — '+(okRec?('is browser mein recording chalegi ('+sup.ext.toUpperCase()+' milega)'):'is browser mein recording band hai — <b>Android Chrome</b> kholo, wahan chalegi')+'</li>'+
    '<li>✅ <b>Music</b> — pehle Preview dabao, awaaz aayegi; video mein bhi record hoga</li>'+
    '<li>✅ <b>Auto Art background</b> — bina internet ke bhi chalega</li>'+
    '<li>'+(typeof navigator!=='undefined'&&navigator.onLine?'✅':'⚠️')+' <b>Internet</b> — '+(typeof navigator!=='undefined'&&navigator.onLine?'connected hai, AI photos banengi 🤖':'nahi hai — Auto Art chalega, AI photos ke liye internet ON karo')+'</li>';
}

/* ---------- AUDIO ENGINE (tap ke andar banta hai — mobile rule) ---------- */
let AC=null, master=null, streamDest=null, noiseBuf=null, mTimer=null, nextNoteT=0, stepI=0, curMood=null;
function midi(f){ return 440*Math.pow(2,(f-69)/12); }
function ensureAudio(){
  try{
    if(!AC){
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if(!Ctx) return false;
      AC=new Ctx();
      master=AC.createGain(); master.gain.value=.9;
      streamDest=AC.createMediaStreamDestination();
      master.connect(streamDest);
      master.connect(AC.destination);
      noiseBuf=AC.createBuffer(1,Math.floor(AC.sampleRate*0.5),AC.sampleRate);
      const d=noiseBuf.getChannelData(0);
      for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(AC.state==='suspended') AC.resume();
    return true;
  }catch(e){ return false; }
}
window.addEventListener('pointerdown',function(){ ensureAudio(); },{passive:true});
function tone(freq,time,dur,wave,vol,slideTo){
  const o=AC.createOscillator(), g=AC.createGain();
  o.type=wave; o.frequency.setValueAtTime(freq,time);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),time+dur);
  g.gain.setValueAtTime(0,time);
  g.gain.linearRampToValueAtTime(vol,time+0.02);
  g.gain.exponentialRampToValueAtTime(0.001,time+dur);
  o.connect(g); g.connect(master); o.start(time); o.stop(time+dur+0.05);
}
function hat(time,vol,dur){
  const src=AC.createBufferSource(); src.buffer=noiseBuf;
  const f=AC.createBiquadFilter(); f.type='highpass'; f.frequency.value=6000;
  const g=AC.createGain(); g.gain.setValueAtTime(vol,time); g.gain.exponentialRampToValueAtTime(0.001,time+dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(time); src.stop(time+dur+0.05);
}
function schedStep(){
  const m=MOODS[curMood]; if(!m) return;
  const spb=60/m.bpm/2, s8=stepI%8;
  const n=m.notes[stepI%m.notes.length];
  tone(midi(n),nextNoteT,spb*1.8,m.wave,m.vol*.45);
  if(stepI%2===0) tone(midi(n+4),nextNoteT,spb*1.5,m.wave,m.vol*.14);
  if(s8===0||s8===4) tone(midi(m.bass[Math.floor(stepI/8)%m.bass.length]),nextNoteT,spb*3.2,'sine',m.vol*.75);
  if(m.drum===2){ if(s8===0||s8===4) tone(130,nextNoteT,0.18,'sine',0.65,45); if(s8%2===1) hat(nextNoteT,0.1,0.06); if(s8===2||s8===6) hat(nextNoteT,0.22,0.12); }
  else if(m.drum===1){ if(s8===0||s8===4) tone(110,nextNoteT,0.15,'sine',0.4,50); if(s8%2===1) hat(nextNoteT,0.05,0.05); }
  nextNoteT+=spb; stepI++;
}
function startMusic(mood){
  if(!mood||mood==='none'||!MOODS[mood]) return;
  if(!ensureAudio()) return;
  stopMusic();
  curMood=mood; stepI=0; nextNoteT=AC.currentTime+0.08;
  mTimer=setInterval(function(){ while(nextNoteT<AC.currentTime+0.3) schedStep(); },110);
}
function stopMusic(){ if(mTimer) clearInterval(mTimer); mTimer=null; curMood=null; }
let micStream=null;
async function attachMic(){
  try{
    micStream=await navigator.mediaDevices.getUserMedia({audio:true});
    const src=AC.createMediaStreamSource(micStream);
    const g=AC.createGain(); g.gain.value=1.1;
    src.connect(g); g.connect(streamDest);
    return true;
  }catch(e){ return false; }
}
function stopMic(){ if(micStream){ try{ micStream.getTracks().forEach(function(t){t.stop();}); }catch(e){} micStream=null; } }

/* ---------- SCENERY ART (offline backgrounds) ---------- */
function drawBackdrop(look,seed,w,h){
  const R=rng(seed*7919+17);
  const pad=w*0.2;
  const g=ctx.createLinearGradient(0,-pad,0,h+pad);
  g.addColorStop(0,look.palette[0]); g.addColorStop(0.55,look.palette[1]); g.addColorStop(1,look.palette[2]);
  ctx.fillStyle=g; ctx.fillRect(-pad,-pad,w+2*pad,h+2*pad);
  // suraj / chaand
  const sx=w*(0.2+R()*0.6), sy=h*(0.15+R()*0.18), sr=Math.min(w,h)*(0.065+R()*0.045);
  ctx.save(); ctx.globalAlpha=.30; ctx.fillStyle=look.accent;
  ctx.beginPath(); ctx.arc(sx,sy,sr*2.7,0,Math.PI*2); ctx.fill(); ctx.restore();
  ctx.fillStyle=look.sun; ctx.globalAlpha=.96;
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1;
  const sc=look.scenery;
  if(sc==='night'||sc==='city'){
    ctx.fillStyle='#ffffff';
    for(let i=0;i<70;i++){ ctx.globalAlpha=.25+R()*.7; const r=R()*2.2+0.6; ctx.fillRect(R()*w,R()*h*0.5,r,r); }
    ctx.globalAlpha=1;
  }
  if(sc==='hills'||sc==='mountain'||sc==='night'||sc==='rainbow'){
    // baadal
    ctx.fillStyle='#ffffff';
    for(let i=0;i<4;i++){ ctx.globalAlpha=.14+R()*.1; const cx=R()*w, cy=h*(0.08+R()*0.2), cw2=w*(0.12+R()*0.16);
      ctx.beginPath(); ctx.ellipse(cx,cy,cw2,cw2*0.32,0,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1;
  }
  if(sc==='rainbow'){
    const cols=['#ff5e5e','#ff9f43','#ffd93d','#6bcb77','#4da3ff','#9b5de5'];
    const cx=w*0.5, cy=h*0.82;
    cols.forEach(function(c,i){
      ctx.strokeStyle=c; ctx.globalAlpha=.8; ctx.lineWidth=h*0.032;
      ctx.beginPath(); ctx.arc(cx,cy,h*0.62-i*h*0.038,Math.PI,0); ctx.stroke();
    });
    ctx.globalAlpha=1;
  }
  if(sc==='sea'){
    const wg=ctx.createLinearGradient(0,h*0.52,0,h);
    wg.addColorStop(0,look.palette[2]); wg.addColorStop(1,look.palette[0]);
    ctx.globalAlpha=.92; ctx.fillStyle=wg; ctx.fillRect(-pad,h*0.52,w+2*pad,h*0.48+pad); ctx.globalAlpha=1;
    ctx.fillStyle=look.sun;
    for(let i=0;i<9;i++){ ctx.globalAlpha=.5-i*.045; const yy=h*(0.56+i*0.05); const ww=w*(0.05+i*0.016); ctx.fillRect(sx-ww/2,yy,ww,h*0.012); }
    ctx.globalAlpha=1;
  }
  if(sc==='city'){
    let x=-pad; const base=h+pad;
    while(x<w+pad){
      const bw=w*(0.06+R()*0.1), bh=h*(0.2+R()*0.4);
      ctx.fillStyle='rgba(5,5,20,0.82)'; ctx.fillRect(x,base-bh,bw,bh);
      ctx.fillStyle=look.accent;
      for(let wy=base-bh+8; wy<base-8; wy+=h*0.045){ for(let wx=x+5; wx<x+bw-4; wx+=w*0.028){ if(R()>0.45){ ctx.globalAlpha=.35+R()*.6; ctx.fillRect(wx,wy,3,4); } } }
      ctx.globalAlpha=1;
      x+=bw+w*0.01;
    }
  } else if(look.layers && look.layers.length){
    const bases=sc==='mountain'?[0.60,0.73,0.86]:[0.64,0.76,0.88];
    const amps=sc==='mountain'?[0.20,0.15,0.11]:[0.10,0.08,0.06];
    look.layers.forEach(function(col,L){
      const R2=rng(seed*31+L*777+5);
      ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(-pad,h+pad);
      const steps=7;
      for(let i=0;i<=steps;i++){
        const px=-pad+(w+2*pad)*i/steps;
        const py=h*bases[L]-(R2()*amps[L]*h)+(i%2? h*0.02:0);
        ctx.lineTo(px,py);
      }
      ctx.lineTo(w+pad,h+pad); ctx.closePath(); ctx.fill();
    });
  }
}
function drawBG(scene,sp,idx,look){
  const w=canvas.width,h=canvas.height;
  const zoom=idx%2===0 ? 1.06+0.10*sp : 1.16-0.10*sp;
  ctx.save();
  ctx.translate(w/2,h/2); ctx.scale(zoom,zoom); ctx.translate(-w/2+ (idx%2?1:-1)*(sp-0.5)*w*0.02,-h/2);
  if(scene.img){
    const img=scene.img;
    const base=Math.max(w/img.naturalWidth,h/img.naturalHeight);
    const dw=img.naturalWidth*base, dh=img.naturalHeight*base;
    ctx.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);
  } else {
    drawBackdrop(look,scene.seed,w,h);
  }
  ctx.restore();
}

/* ---------- TEXT / FRAME ---------- */
function wrapLines(text,maxW,font){
  ctx.font=font;
  const words=text.split(/\s+/),lines=[]; let line='';
  for(const wd of words){
    const test=line?line+' '+wd:wd;
    if(ctx.measureText(test).width>maxW&&line){ lines.push(line); line=wd; } else line=test;
    if(lines.length>=3) break;
  }
  if(line&&lines.length<3) lines.push(line);
  return lines;
}
function drawText(scene,sp,look,sceneDurSec){
  if(!$('subCheck').checked) return;
  const w=canvas.width,h=canvas.height;
  const anim=$('textAnimSel').value;
  const tSec=sp*sceneDurSec;
  let text=scene.text;
  const fs=Math.max(20,w*0.046);
  const font='800 '+fs+'px '+look.font;
  const pIn=Math.min(1,tSec/0.55);
  let lines;
  if(anim==='typewriter'){
    const chars=Math.max(0,Math.floor(Math.min(1,Math.max(0,(tSec-0.25)/1.5))*text.length));
    lines=wrapLines(text.slice(0,chars),w*0.86,font);
  } else lines=wrapLines(text,w*0.86,font);
  if(!lines.length) return;
  let alpha=pIn, dy=0, scale=1;
  if(anim==='fadeUp') dy=(1-pIn)*fs*0.9;
  if(anim==='zoomIn'){ scale=0.65+0.35*(1-Math.pow(1-pIn,3)); }
  const fadeOut=sp>0.93?Math.max(0,1-(sp-0.93)/0.07):1;
  alpha*=fadeOut;
  if(alpha<=0) return;
  const blockH=lines.length*fs*1.3;
  const cy=h*0.81-blockH/2+dy;
  ctx.save(); ctx.globalAlpha=alpha; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.font=font;
  // subtitle pill — photo par bhi text ekdum saaf dikhega (pro look)
  let maxLW=0; lines.forEach(function(ln){ const mw=ctx.measureText(ln).width; if(mw>maxLW) maxLW=mw; });
  const pillW=maxLW+fs*1.7, pillH=blockH+fs*0.8, px=(w-pillW)/2;
  const blockCY=cy+(lines.length-1)*fs*1.3/2, py=blockCY-pillH/2;
  ctx.fillStyle='rgba(0,0,0,0.42)';
  ctx.beginPath();
  if(ctx.arcTo){ const r=pillH/2; ctx.moveTo(px+r,py); ctx.arcTo(px+pillW,py,px+pillW,py+pillH,r); ctx.arcTo(px+pillW,py+pillH,px,py+pillH,r); ctx.arcTo(px,py+pillH,px,py,r); ctx.arcTo(px,py,px+pillW,py,r); ctx.closePath(); }
  else ctx.rect(px,py,pillW,pillH);
  ctx.fill();
  ctx.fillStyle=look.accent; ctx.fillRect(px,py,pillW,Math.max(3,fs*0.09));
  lines.forEach(function(ln,i){
    ctx.save(); ctx.translate(w/2,cy+i*fs*1.3); ctx.scale(scale,scale);
    ctx.shadowColor='rgba(0,0,0,.65)'; ctx.shadowBlur=fs*0.35; ctx.shadowOffsetY=3;
    ctx.lineWidth=Math.max(4,fs*0.17); ctx.strokeStyle='rgba(0,0,0,0.55)';
    ctx.strokeText(ln,0,0);
    ctx.fillStyle=look.text; ctx.fillText(ln,0,0);
    ctx.restore();
  });
  ctx.restore();
}
function drawFrame(elapsed){
  const look=LOOKS[curLook];
  const w=canvas.width,h=canvas.height, sd=sceneDurMs();
  if(!scenes.length){
    const g=ctx.createLinearGradient(0,0,0,h); g.addColorStop(0,'#2b1b4d'); g.addColorStop(1,'#0b0b14');
    ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#fff'; ctx.font='700 '+Math.max(18,w*0.03)+'px Poppins,sans-serif'; ctx.textAlign='center';
    ctx.fillText('🎬 Script likho aur Style chuno!',w/2,h/2);
    return;
  }
  const total=scenes.length*sd;
  const t=Math.max(0,Math.min(elapsed,total-1));
  const idx=Math.min(scenes.length-1,Math.floor(t/sd));
  const sp=(t-idx*sd)/sd;
  const trans=$('transSel').value;
  const tf=Math.min(0.35,500/sd);
  ctx.save(); ctx.filter=look.filter||'none';
  if(idx>0&&trans!=='none'&&sp<tf){
    drawBG(scenes[idx-1],1,idx-1,look);
    const tp=sp/tf;
    if(trans==='fade'){ ctx.globalAlpha=tp; drawBG(scenes[idx],sp,idx,look); ctx.globalAlpha=1; }
    else if(trans==='slide'){ ctx.save(); ctx.beginPath(); ctx.rect(0,0,w*tp,h); ctx.clip(); drawBG(scenes[idx],sp,idx,look); ctx.restore(); }
    else if(trans==='zoom'){ ctx.globalAlpha=tp; ctx.save(); ctx.translate(w/2,h/2); const zs=1.35-0.35*tp; ctx.scale(zs,zs); ctx.translate(-w/2,-h/2); drawBG(scenes[idx],sp,idx,look); ctx.restore(); ctx.globalAlpha=1; }
    else drawBG(scenes[idx],sp,idx,look);
  } else drawBG(scenes[idx],sp,idx,look);
  ctx.restore(); ctx.filter='none';
  // neeche kaala shade (text saaf dikhe)
  const g2=ctx.createLinearGradient(0,h*0.45,0,h);
  g2.addColorStop(0,'rgba(0,0,0,0)'); g2.addColorStop(1,'rgba(0,0,0,0.45)');
  ctx.fillStyle=g2; ctx.fillRect(0,h*0.45,w,h*0.55);
  if(look.grain>0){ try{ ctx.save(); ctx.globalAlpha=look.grain; ctx.globalCompositeOperation='overlay'; const ox=Math.floor(Math.random()*256), oy=Math.floor(Math.random()*256); for(let gx=-ox;gx<w;gx+=256) for(let gy=-oy;gy<h;gy+=256) ctx.drawImage(noiseCanvas,gx,gy); ctx.restore(); }catch(e){} }
  drawText(scenes[idx],sp,look,sd/1000);
  if(look.letterbox){ const bh=h*0.07*Math.min(1,sp*5); ctx.fillStyle='#000'; ctx.fillRect(0,0,w,bh); ctx.fillRect(0,h-bh,w,bh); }
  const chName=$('channelInput').value.trim();
  if(chName){
    ctx.save(); ctx.font='700 '+Math.max(15,w*0.02)+'px Poppins,sans-serif';
    ctx.textAlign='right'; ctx.textBaseline='top'; ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=6;
    ctx.fillStyle='rgba(255,255,255,.95)'; ctx.fillText(chName,w-w*0.035,h*0.03); ctx.restore();
  }
  // end card — aakhri scene ke end mein channel naam bada dikhega
  if(chName&&idx===scenes.length-1&&sp>0.78){
    const ea=Math.min(1,(sp-0.78)/0.22);
    ctx.save(); ctx.globalAlpha=ea; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle='rgba(0,0,0,0.45)'; const ew=w*0.72, eh=h*0.16;
    ctx.fillRect((w-ew)/2,h*0.34,ew,eh);
    ctx.fillStyle=look.accent; ctx.fillRect((w-ew)/2,h*0.34,ew,Math.max(3,h*0.008));
    ctx.font='900 '+Math.max(22,w*0.05)+'px '+look.font;
    ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=10;
    ctx.fillStyle='#ffffff'; ctx.fillText(chName,w/2,h*0.34+eh/2+2);
    ctx.restore();
  }
  ctx.fillStyle=look.accent; ctx.fillRect(0,h-6,w*(t/total),6);
  const ph=$('canvasPlaceholder'); if(ph) ph.style.display='none';
}

/* ---------- SCENES / IMAGES ---------- */
function syncScenes(){
  const lines=$('scriptInput').value.split('\n').map(function(s){return s.trim();}).filter(Boolean).slice(0,14);
  scenes=lines.map(function(text,i){
    const old=scenes[i];
    return {text:text, img:(old&&old.text===text)?old.img:null, imgKey:(old&&old.text===text)?old.imgKey:null, seed:(old&&old.text===text)?old.seed:(textHash(text)+i*131)};
  });
  return scenes;
}
function sceneDurMs(){ return parseFloat($('sceneDurSel').value)*1000; }
function loadImg(url,timeoutMs){
  return new Promise(function(res){
    const img=new Image(); img.crossOrigin='anonymous';
    let done=false; const fin=function(v){ if(!done){done=true;res(v);} };
    img.onload=function(){fin(img);}; img.onerror=function(){fin(null);};
    setTimeout(function(){fin(null);},timeoutMs||12000);
    img.src=url;
  });
}
function cleanPrompt(s){ return s.replace(/[^\w\s,.-]/g,' ').replace(/\s+/g,' ').trim().slice(0,110); }
function photoKey(scene,mode){ return mode+'|'+curLook+'|'+scene.seed; }
async function fetchScenePhoto(scene,mode){
  const W=canvas.width,H=canvas.height;
  if(mode==='ai'){
    const prompt=cleanPrompt(scene.text)+', '+LOOKS[curLook].imgSuffix;
    const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(prompt)+'?width='+W+'&height='+H+'&seed='+scene.seed+'&nologo=true';
    const img=await loadImg(url,45000);
    if(img) return img;
    // AI fail ho toh turant fast photo try karo
  }
  const url2='https://picsum.photos/seed/zr2-'+scene.seed+'/'+W+'/'+H;
  return loadImg(url2,15000);
}
async function loadPhotos(mode,onlyMissing){
  syncScenes();
  if(!scenes.length){ setStatus('⚠️ Pehle script likho.',true); return 0; }
  const btn=$('btnPhotos'); if(btn) btn.disabled=true;
  const todo=scenes.map(function(s,i){ return {s:s,i:i}; }).filter(function(o){ return !onlyMissing||!o.s.img||o.s.imgKey!==photoKey(o.s,mode); });
  const total=todo.length;
  if(!total){ $('imgStatus').textContent='✅ Photos pehle se ready hain!'; if(btn) btn.disabled=false; return 0; }
  setStatus('🤖 Photos ban rahi hain ('+total+') — internet se, thoda sabr karo... zyaada time lage toh Auto Art se bhi video banegi.');
  let ok=0, done=0, cursor=0;
  async function worker(){
    while(cursor<todo.length){
      const cur=todo[cursor++];
      const img=await fetchScenePhoto(cur.s,mode);
      if(img){ cur.s.img=img; cur.s.imgKey=photoKey(cur.s,mode); ok++; }
      done++;
      $('imgStatus').textContent='🖼️ Photo '+done+'/'+total+' ho gayi...';
      if(done===1) drawFrame(0);
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if(btn) btn.disabled=false;
  $('imgStatus').textContent=ok?('✅ '+ok+'/'+total+' photos ready! Ab Preview/Video banao 🎬'):('⚠️ Photos nahi mili (internet check karo) — auto art chalega, video phir bhi banegi.');
  drawFrame(0);
  return ok;
}
$('uploadInput').addEventListener('change',async function(e){
  const files=Array.prototype.slice.call(e.target.files||[]);
  if(!files.length) return;
  syncScenes();
  let added=0;
  for(const f of files){
    const url=URL.createObjectURL(f);
    const img=await loadImg(url,10000);
    if(!img) continue;
    if(added<scenes.length){ scenes[added].img=img; }
    else{ const t='Meri Photo '+(added+1)+' 📸'; scenes.push({text:t,img:img,seed:textHash(t)}); $('scriptInput').value=scenes.map(function(s){return s.text;}).join('\n'); }
    added++;
  }
  $('imgStatus').textContent='📤 '+added+' photo lag gayi!';
  drawFrame(0);
  e.target.value='';
});

/* ---------- PLAYBACK + RECORDING ---------- */
function fmt(ms){ const s=Math.floor(ms/1000); return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }
function lockUI(on){
  $('btnPreview').disabled=on; $('btnRender').disabled=on; $('btnStop').disabled=!on;
}
function stopPlayback(fromBtn){
  session++;
  playing=false; lockUI(false);
  stopMusic(); stopMic();
  if(curWake){ try{curWake.release();}catch(e){} curWake=null; }
  const rec=curRecorder; curRecorder=null;
  $('progressBar').style.width='0%'; $('playClock').textContent='0:00 / 0:00';
  if(rec&&rec.state && rec.state!=='inactive'){ try{rec.stop();}catch(e){} }
  else{ setStatus(fromBtn?'⏹️ Rok diya gaya.':'✅ Preview khatam! Pasand aaye toh VIDEO BANAO dabao.'); drawFrame(0); }
}
function finishVideo(chunks,mime){
  if(!chunks||!chunks.length){ setStatus('⚠️ Video khali ban gaya — dobara try karo. Phir bhi na ho toh Chrome mein kholo.',true); return; }
  const type=mime||'video/webm';
  const ext=type.indexOf('mp4')>=0?'mp4':'webm';
  const blob=new Blob(chunks,{type:type});
  const url=URL.createObjectURL(blob);
  const topic=($('topicInput').value.trim()||'meri-video').slice(0,40);
  const fname='zherrela-'+curLook+'-'+topic.replace(/[^\w]+/g,'-')+'.'+ext;
  const rv=$('resultVideo'); rv.src=url;
  const dl=$('downloadLink'); dl.href=url; dl.download=fname;
  $('resultMeta').textContent='📁 '+fname+' • '+(blob.size/1024/1024).toFixed(2)+' MB';
  $('resultBox').classList.remove('hidden');
  $('resultBox').scrollIntoView({behavior:'smooth',block:'center'});
  setStatus('🎉 Video ready hai! Download karke YouTube / Reels / WhatsApp par daal do!');
  myVideos.unshift({url:url,name:fname,size:blob.size});
  renderGallery();
}
function renderGallery(){
  const g=$('galleryGrid');
  g.innerHTML=myVideos.length?'':'<p class="status">Abhi koi video nahi bani. Upar pehli video banao! 🎥</p>';
  myVideos.forEach(function(v){
    const d=document.createElement('div'); d.className='gal-card';
    d.innerHTML='<video src="'+v.url+'" controls playsinline preload="metadata"></video><p class="status small">'+v.name+' • '+(v.size/1024/1024).toFixed(2)+' MB</p><a class="btn btn-grad btn-sm" href="'+v.url+'" download="'+v.name+'">⬇️ Download</a>';
    g.appendChild(d);
  });
}
async function play(record){
  if(playing) return;
  ensureAudio(); /* sabse pehle, tap ke andar — mobile audio rule */
  syncScenes();
  if(!scenes.length){ setStatus('⚠️ Pehle script likho — "✨ Script Banao" dabao ya kuch lines likho.',true); return; }
  const sup=detectSupport();
  if(record&&(!sup.rec||!sup.cap)){
    setStatus('⚠️ Is browser mein video recording nahi chalti. Android Chrome kholo — wahan chalegi. (Upar wali list mein ❌ dikh raha hoga)',true);
    return;
  }
  $('resultBox').classList.add('hidden');
  playing=true;
  const my=++session;
  lockUI(true);
  const look=LOOKS[curLook];
  const moodSel=$('musicSel').value;
  const mood=moodSel==='auto'?look.music:moodSel;
  let recorder=null, chunks=[];
  fadeDone=false;
  try{
    const bgMode=$('bgSourceSel')?$('bgSourceSel').value:'ai';
    if(bgMode==='ai'||bgMode==='picsum'){ await loadPhotos(bgMode,true); if(my!==session) return; ensureAudio(); }
    startMusic(mood);
    if(record&&$('micCheck').checked){
      const okMic=await attachMic();
      if(my!==session) return;
      if(!okMic) setStatus('⚠️ Mic nahi mila — sirf music ke saath video banegi.');
    }
    if(record){
      const cs=canvas.captureStream(30);
      const tracks=[].concat(cs.getVideoTracks());
      if(streamDest) streamDest.stream.getAudioTracks().forEach(function(t){tracks.push(t);});
      const stream=new MediaStream(tracks);
      const mime=pickMime();
      recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:5000000}:undefined);
      recorder.ondataavailable=function(e){ if(e.data&&e.data.size) chunks.push(e.data); };
      recorder.onstop=function(){ const rc=recorder; if(curRecorder===rc) curRecorder=null; finishVideo(chunks,rc.mimeType||mime); };
      curRecorder=recorder;
      recorder.start(200);
      setStatus('🎬 Video ban raha hai... rukna mat, screen band mat karo!');
      if('wakeLock' in navigator){ navigator.wakeLock.request('screen').then(function(w){curWake=w;}).catch(function(){}); }
    } else {
      setStatus('▶️ Preview chal raha hai — awaaz bhi sunai degi...');
    }
  }catch(err){
    console.error(err);
    stopPlayback(false);
    setStatus('⚠️ Video shuru nahi hua: '+(err&&err.message?err.message:String(err))+' — dobara try karo, ya Chrome mein kholo.',true);
    return;
  }
  const total=scenes.length*sceneDurMs();
  const t0=performance.now();
  function loop(now){
    if(my!==session) return;
    const el=now-t0;
    if(el>=total){ stopPlayback(false); return; }
    if(record&&!fadeDone&&total-el<700&&AC&&master){ fadeDone=true; try{ const gv=master.gain; gv.setValueAtTime(gv.value,AC.currentTime); gv.linearRampToValueAtTime(0.25,AC.currentTime+0.6); }catch(e){} }
    drawFrame(el);
    $('progressBar').style.width=(el/total*100)+'%';
    $('playClock').textContent=fmt(el)+' / '+fmt(total);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ---------- UI BUILD ---------- */
function buildLooks(){
  const grid=$('styleGrid');
  Object.keys(LOOKS).forEach(function(key){
    const s=LOOKS[key];
    const b=document.createElement('button');
    b.className='style-card'+(key===curLook?' active':'');
    b.dataset.look=key;
    b.style.setProperty('--c1',s.palette[1]); b.style.setProperty('--c2',s.palette[0]);
    b.innerHTML='<span class="emoji">'+s.emoji+'</span><span class="sname">'+s.name+'</span>';
    b.onclick=function(){ selectLook(key); };
    grid.appendChild(b);
  });
}
function selectLook(key){
  curLook=key;
  document.querySelectorAll('.style-card').forEach(function(el){ el.classList.toggle('active',el.dataset.look===key); });
  drawFrame(0);
  setStatus('🎨 Look lag gaya: '+LOOKS[key].emoji+' '+LOOKS[key].name+' — ab Preview dabao!');
}
function buildChips(){
  const wrap=$('templateChips');
  TEMPLATES.forEach(function(t){
    const b=document.createElement('button');
    b.className='chip-btn';
    b.textContent=t.emoji+' '+t.name;
    b.onclick=function(){
      $('topicInput').value=t.topic;
      $('scriptInput').value=t.lines.join('\n');
      $('ratioSel').value=t.ratio;
      onRatioChange();
      selectLook(t.look);
      syncScenes();
      drawFrame(0);
      setStatus('🧩 "'+t.name+'" template lag gaya! Ab Preview dekho, phir VIDEO BANAO.');
    };
    wrap.appendChild(b);
  });
}

/* ---------- EVENTS ---------- */
$('btnScript').onclick=function(){
  syncScenes();
  $('scriptInput').value=generateScript($('topicInput').value,curLook).join('\n');
  syncScenes(); drawFrame(0);
  setStatus('✨ Script taiyaar hai! Chaho toh lines badal sakte ho.');
};
$('btnPhotos').onclick=function(){
  const m=$('bgSourceSel').value;
  if(m==='art'){ setStatus('🎨 Auto Art mode mein photo nahi lagti — AI photo chahiye toh upar "AI Photos" chunno.'); $('imgStatus').textContent='🎨 Auto Art chal raha hai — bina photo ke sundar background aayega.'; return; }
  if(m==='photo'){ setStatus('📤 "Meri Photo Lagao" se photo chuno — wahi har scene par lagegi.'); return; }
  loadPhotos(m,false);
};
$('bgSourceSel').addEventListener('change',function(){
  const m=$('bgSourceSel').value, b=$('btnPhotos');
  b.textContent=m==='ai'?'🤖 AI Photos Banao':(m==='picsum'?'🌐 Online Photos Lao':'🖼️ Photos Load Karo');
  drawFrame(0);
});
$('btnPreview').onclick=function(){ play(false); };
$('btnRender').onclick=function(){ play(true); };
$('btnStop').onclick=function(){ if(playing) stopPlayback(true); };
$('btnNewVideo').onclick=function(){
  $('resultBox').classList.add('hidden');
  $('progressBar').style.width='0%'; $('playClock').textContent='0:00 / 0:00';
  setStatus('🔄 Nayi video ke liye topic/script badlo aur phir VIDEO BANAO dabao!');
};
$('scriptInput').addEventListener('change',function(){ syncScenes(); drawFrame(0); });
$('channelInput').addEventListener('input',function(){ drawFrame(0); });
function onRatioChange(){
  const r=RATIOS[$('ratioSel').value];
  let W=r.w,H=r.h;
  const small=Math.min(window.innerWidth||999,window.innerHeight||999)<640||(navigator.deviceMemory&&navigator.deviceMemory<=4);
  if(small){ const sc=Math.min(1,1280/Math.max(W,H)); W=Math.max(2,Math.round(W*sc/2)*2); H=Math.max(2,Math.round(H*sc/2)*2); }
  canvas.width=W; canvas.height=H;
  $('ratioBadge').textContent=r.label;
  const wrap=$('canvasWrap');
  wrap.classList.remove('landscape','square');
  if($('ratioSel').value==='16:9') wrap.classList.add('landscape');
  if($('ratioSel').value!=='9:16') wrap.classList.add('square');
  drawFrame(0);
}
$('ratioSel').addEventListener('change',onRatioChange);

/* ---------- PWA INSTALL + OFFLINE ---------- */
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault(); deferredInstall=e;
  const b=$('installBtn'); if(b) b.classList.remove('hidden');
});
(function(){
  const b=$('installBtn'); if(!b) return;
  b.addEventListener('click',async function(){
    if(deferredInstall){
      deferredInstall.prompt();
      try{ const r=await deferredInstall.userChoice; if(r.outcome==='accepted') b.classList.add('hidden'); }catch(e){}
      deferredInstall=null;
    } else {
      alert('📲 App phone mein lagane ke liye:\n\n• Android (Chrome): menu ⋮ → "Install app" / "Add to Home screen"\n• iPhone (Safari): Share ⬆️ → "Add to Home Screen"\n\nYa APK file download karke install karo!');
    }
  });
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches;
  if(isIOS&&!standalone) b.classList.remove('hidden');
})();
if(('serviceWorker' in navigator)&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}

/* ---------- INIT ---------- */
(function init(){
  buildLooks();
  buildChips();
  renderSupport(detectSupport());
  $('topicInput').value='Ek gareeb ladka jo mehnat se bada aadmi bana';
  $('scriptInput').value=generateScript($('topicInput').value,curLook).join('\n');
  syncScenes();
  onRatioChange();
  drawFrame(0);
})();
