/* ============================================================
   Zherrela Studio — Free Unlimited Video Maker
   100% client-side: Canvas rendering + MediaRecorder + AI images
   (Pollinations free API, fallback Picsum) + WebAudio music.
   Koi server charge nahi => sach mein unlimited & free!
============================================================ */
'use strict';

/* ---------- STYLES (Claude/Gemini jaise saare popular styles) ---------- */
const STYLES = {
  cinematic:{name:'Cinematic',emoji:'🎬',desc:'Movie jaisa look, letterbox bars',font:"'Montserrat',sans-serif",accent:'#ffb84d',textColor:'#ffffff',filter:'contrast(1.12) saturate(1.05) brightness(0.95)',overlay:'rgba(10,8,20,0.45)',grain:.06,vignette:.55,letterbox:true,glow:0,music:'cinematic',imgSuffix:'cinematic film still, dramatic lighting, shallow depth of field, movie scene, 8k'},
  anime:{name:'Anime',emoji:'🌸',desc:'Japanese anime style',font:"'Poppins',sans-serif",accent:'#ff8fc7',textColor:'#ffffff',filter:'saturate(1.6) contrast(1.1) brightness(1.05)',overlay:'rgba(60,20,60,0.30)',grain:0,vignette:.25,letterbox:false,glow:14,music:'upbeat',imgSuffix:'beautiful anime style illustration, studio ghibli inspired, vibrant colors, detailed'},
  cartoon3d:{name:'Cartoon 3D',emoji:'🧸',desc:'Pixar jaisa 3D cartoon',font:"'Poppins',sans-serif",accent:'#ffd93d',textColor:'#ffffff',filter:'saturate(1.4) brightness(1.08)',overlay:'rgba(20,20,50,0.28)',grain:0,vignette:.2,letterbox:false,glow:10,music:'kids',imgSuffix:'cute 3d pixar style cartoon render, soft lighting, adorable character, vibrant'},
  neon:{name:'Neon Cyberpunk',emoji:'🌃',desc:'Neon lights, futuristic glow',font:"'Montserrat',sans-serif",accent:'#00e5ff',textColor:'#eaffff',filter:'saturate(1.5) contrast(1.2) hue-rotate(10deg)',overlay:'rgba(5,0,25,0.45)',grain:.04,vignette:.6,letterbox:false,glow:26,music:'upbeat',imgSuffix:'cyberpunk neon lights futuristic city night, glowing pink and cyan, ultra detailed'},
  vintage:{name:'Vintage Film',emoji:'📼',desc:'Purane film jaisa retro look',font:"'Caveat',cursive",accent:'#e8c07d',textColor:'#ffe9c4',filter:'sepia(.55) contrast(1.05) brightness(.92) saturate(.8)',overlay:'rgba(45,30,10,0.30)',grain:.16,vignette:.7,letterbox:false,glow:0,music:'lofi',scratches:true,imgSuffix:'vintage retro film photograph 1990s, nostalgic warm tones, grainy film look'},
  minimal:{name:'Minimal Clean',emoji:'🤍',desc:'Saaf-suthra modern look',font:"'Poppins',sans-serif",accent:'#111111',textColor:'#ffffff',filter:'brightness(1.02) saturate(.85)',overlay:'rgba(255,255,255,0.08)',grain:0,vignette:0,letterbox:false,glow:0,music:'calm',imgSuffix:'minimalist clean aesthetic photography, soft light, lots of empty space, modern'},
  horror:{name:'Horror Dark',emoji:'👻',desc:'Darawna dark mahaul',font:"'Montserrat',sans-serif",accent:'#ff2a2a',textColor:'#f5f5f5',filter:'contrast(1.3) brightness(.62) saturate(.55)',overlay:'rgba(0,0,0,0.55)',grain:.12,vignette:.9,letterbox:true,glow:6,music:'horror',flicker:true,imgSuffix:'dark horror atmosphere, scary fog, eerie abandoned place, terrifying mood, cinematic'},
  nature:{name:'Nature Earth',emoji:'🌿',desc:'Prakriti, pahad, nadi...',font:"'Poppins',sans-serif",accent:'#7ee08a',textColor:'#ffffff',filter:'saturate(1.25) brightness(1.03)',overlay:'rgba(10,40,15,0.30)',grain:0,vignette:.35,letterbox:false,glow:8,music:'calm',imgSuffix:'beautiful nature landscape photography, mountains river forest, golden sunlight, breathtaking'},
  motivation:{name:'Motivational',emoji:'🔥',desc:'Josh bhara energetic style',font:"'Montserrat',sans-serif",accent:'#ff7b2e',textColor:'#ffffff',filter:'contrast(1.2) saturate(1.15) brightness(.97)',overlay:'rgba(30,10,0,0.42)',grain:.03,vignette:.5,letterbox:false,glow:16,music:'epic',imgSuffix:'powerful dramatic sunrise mountain peak silhouette, epic motivational atmosphere, determined climber'},
  kids:{name:'Kids Fun',emoji:'🎈',desc:'Bacchon ke liye rang-biranga',font:"'Poppins',sans-serif",accent:'#ffdf5e',textColor:'#ffffff',filter:'saturate(1.5) brightness(1.12)',overlay:'rgba(80,40,120,0.22)',grain:0,vignette:.15,letterbox:false,glow:18,music:'kids',imgSuffix:'colorful cute kids storybook illustration, rainbow balloons, happy sunny day, playful'},
  business:{name:'Business Pro',emoji:'💼',desc:'Professional corporate look',font:"'Montserrat',sans-serif",accent:'#4da3ff',textColor:'#ffffff',filter:'saturate(1.05) contrast(1.08)',overlay:'rgba(5,15,40,0.45)',grain:0,vignette:.4,letterbox:false,glow:8,music:'cinematic',imgSuffix:'modern professional business corporate office, successful entrepreneur, sleek city skyline'},
  romantic:{name:'Romantic Love',emoji:'💖',desc:'Pyar bhara soft style',font:"'Caveat',cursive",accent:'#ff9eb5',textColor:'#fff5f7',filter:'saturate(1.15) brightness(1.05) hue-rotate(-8deg)',overlay:'rgba(70,15,35,0.32)',grain:.02,vignette:.45,letterbox:false,glow:20,music:'romantic',imgSuffix:'romantic couple golden sunset, dreamy soft light, cherry blossoms, love atmosphere'}
};

/* ---------- MUSIC MOODS (live-generated, copyright-free) ---------- */
const MOODS = {
  cinematic:{bpm:72,wave:'triangle',notes:[57,60,64,67,64,60,59,62],bass:[45,45,48,43],drum:0,vol:.45,noteLen:1.6},
  upbeat:{bpm:116,wave:'triangle',notes:[69,72,76,79,76,72,74,76],bass:[45,48,52,43],drum:2,vol:.4,noteLen:.7},
  lofi:{bpm:76,wave:'sine',notes:[62,65,69,65,64,62,60,62],bass:[50,46,48,45],drum:1,vol:.5,noteLen:1.3},
  horror:{bpm:52,wave:'sine',notes:[45,44,45,51,45,44,39,44],bass:[33,33,34,32],drum:0,vol:.55,noteLen:2.6},
  romantic:{bpm:68,wave:'sine',notes:[65,69,72,76,72,69,67,69],bass:[53,48,50,55],drum:0,vol:.5,noteLen:1.7},
  epic:{bpm:98,wave:'sawtooth',notes:[50,57,64,57,55,62,59,57],bass:[38,38,41,36],drum:2,vol:.28,noteLen:1.0},
  kids:{bpm:122,wave:'triangle',notes:[72,76,79,84,79,76,74,76],bass:[48,55,48,55],drum:1,vol:.42,noteLen:.65},
  calm:{bpm:60,wave:'sine',notes:[69,72,76,81,76,72,69,72],bass:[45,50,45,50],drum:0,vol:.42,noteLen:2.0}
};

/* ---------- TEMPLATES ---------- */
const TEMPLATES = [
  {emoji:'🎬',name:'YouTube Kahani Video',desc:'Ek chhote ladke ki safalta ki kahani — cinematic style mein.',style:'cinematic',ratio:'16:9',topic:'Ek gareeb ladka jo mehnat se bada aadmi bana',
   lines:['Ek chhota sa ladka, Arjun, ek gareeb parivaar mein paida hua tha.','Log kehte the — iske paas kuch nahi hai, ye kabhi kuch nahi banega.','Lekin Arjun ke paas ek cheez thi — kabhi haar na maan-na.','Woh roz subah 4 baje uth-ta, padhai karta, aur sapno ki taraf badhta.','Saalo ki mehnat ke baad, wohi ladka ek din bada scientist bana! 🏆','Seekh: Halat chahe jaise bhi hon, sapna dekhna kabhi mat chhodo.','Agar kahani pasand aayi toh LIKE aur SUBSCRIBE zaroor karo! ❤️']},
  {emoji:'🔥',name:'Motivation Reel',desc:'Shorts/Reels ke liye full-josh wala motivational video.',style:'motivation',ratio:'9:16',topic:'Haar mat maano, sapne sach hote hain',
   lines:['HAR MAT MAANO! 🔥','Log tumhe todne ki koshish karenge...','Lekin yaad rakho — jeetne wale kabhi rukte nahi!','Aaj ki mehnat, kal ki pehchan banegi. 💪','Uth khada ho, aur apna kal khud likh!','TUM KAR SAKTE HO! 🚀']},
  {emoji:'👻',name:'Horror Darawni Kahani',desc:'Raat ko akele dekhne wali darawni kahani.',style:'horror',ratio:'9:16',topic:'Purani haveli ka raaz',
   lines:['Us purani haveli mein... koi rehta nahi tha.','Lekin raat 12 baje, wahan se awaazein aati thi...','Ek ladka himmat karke andar gaya.','Andar use ek purana aaina mila — jismein uska chehra nahi, kisi aur ka tha! 😱','Tabhi peeche se kisi ne kaha... "Mujhe tumhara chehra chahiye..."','Kya woh ladka zinda bach paya? Agle part mein pata chalega! 👻']},
  {emoji:'🎈',name:'Kids Story — Nanhi Chidiya',desc:'Bacchon ke liye rang-birangi cute kahani.',style:'kids',ratio:'9:16',topic:'Ek nanhi chidiya aur bada sapna',
   lines:['🐦 Ek thi nanhi si chidiya, naam tha Chutki.','Chutki ko baadalon ke upar udna bahut pasand tha!','Ek din woh itni unchi udi... itni unchi... ki suraj ko chhu liya! ☀️','Saare dost bole — Wah Chutki, tum toh superstar ho! ⭐','Seekh baccho: Sapne dekhne walon ko aasman chhota padta hai! 🌈','Kahani kaisi lagi? Ek ❤️ zaroor dena!']},
  {emoji:'💖',name:'Romantic Shayari Video',desc:'Pyar bhari shayari, soft romantic style mein.',style:'romantic',ratio:'9:16',topic:'Tum meri har subah ho',
   lines:['💖 Tum meri har subah ki pehli kiran ho...','Tum meri har raat ka sabse khoobsurat khwab ho...','Na chahiye duniya ki daulat, na chahiye shaan...','Bas tum saath ho toh har pal lagta hai... jannat! ✨','I love you — hamesha, har pal, har dam. ❤️']},
  {emoji:'🛍️',name:'Product Ad Video',desc:'Apne product ki zabardast advertisement!',style:'business',ratio:'1:1',topic:'Bluetooth Headphones — dhamaaka offer',
   lines:['🎧 Suno... suno... suno! DHAMAAKA OFFER!','Naye Bluetooth Headphones — 40 ghante battery! 🔋','Crystal clear sound, bass itna gehra ki dil dhadke! 🔊','Aaj hi order karo — sirf limited time ke liye! ⏰','Link bio mein hai — abhi click karo! 🛒']},
  {emoji:'🏔️',name:'Travel Vlog — Manali Trip',desc:'Pahadon ki sair ka sundar travel video.',style:'nature',ratio:'9:16',topic:'Manali ki pahadiyon mein ek khubsurat subah',
   lines:['🏔️ Swagat hai aapka Manali ki waadiyon mein!','Subah ki thandi hawa aur barf se dhake pahad...','Nadi ke kinare baithkar chai peene ka maza hi alag hai ☕','Yahan har mod par ek naya nazara milta hai! 🌿','Agar aapko bhi pahad pasand hain toh follow karo! ❤️']},
  {emoji:'🌸',name:'Anime Adventure',desc:'Anime-style mazedaar adventure kahani.',style:'anime',ratio:'16:9',topic:'Ek ladka aur uska jaadui dost',
   lines:['🌸 Ek ladka tha, naam tha Kai.','Ek din use ek bolne wala jaadui dost mila! 🐱✨','Dono milkar nikal pade — duniya bachane ke liye! ⚔️','Raaste mein aaye bade-bade khatre... lekin dosti se bade nahi! 💪','Kya Kai duniya ko bacha payega? Agla episode jald aa raha hai! 🎬']},
  {emoji:'🍰',name:'Birthday Wish Video',desc:'Kisi khaas ke liye birthday surprise video!',style:'cartoon3d',ratio:'1:1',topic:'Happy Birthday mere dost!',
   lines:['🎂 HAPPY BIRTHDAY! 🎉','Aaj ka din sirf tumhara hai! 🥳','Tumhari muskurahat duniya ki sabse pyaari cheez hai. 😊','Bhagwan kare tumhari har manokamna poori ho! 🙏','Party toh banti hai! 🎈🎁 Huggs! ❤️']},
  {emoji:'😂',name:'Funny Comedy Video',desc:'Hasne-hasaane wala mazedaar comedy video.',style:'cartoon3d',ratio:'9:16',topic:'Exam se ek raat pehle ka haal',
   lines:['😂 Exam kal hai... aur mujhe kuch yaad nahi!','Kitab kholte hi neend aane lagti hai 😴','Dost bolta hai — tension mat le, sab aata hai!','Paper mein sawal dekha — aur dimag blank! 🤯','Phir bhi pass ho gaya? Teacher bhi hairaan! 😆','Aisi kahani roz dekhni hai toh SUBSCRIBE karo! 🔔']}
];

/* ---------- SCRIPT GENERATOR (offline AI-style) ---------- */
const STYLE_HOOKS = {
  cinematic:'🎬 Ye ek aisi kahani hai jo aapko hila kar rakh degi...',
  anime:'🌸 Ek nayi anime duniya mein aapka swagat hai!',
  cartoon3d:'🧸 Ek mazedaar kahani shuru hoti hai...',
  neon:'🌃 Sheher ki neon roshniyon ke beech chhupa hai ek raaz...',
  vintage:'📼 Ye kahani hai purane zamane ki...',
  minimal:'🤍 Kabhi kabhi sabse khubsurat cheezein sabse simple hoti hain.',
  horror:'👻 Ye kahani sunne ke baad aap akele nahi so paoge...',
  nature:'🌿 Prakriti ki god mein chhupa hai ek sundar sach...',
  motivation:'🔥 Aaj jo main kehne ja raha hoon, woh tumhari zindagi badal dega!',
  kids:'🎈 Baccho, ek bahut hi pyaari kahani suno!',
  business:'💼 Aaj hum baat karenge ek aise idea ki jo aapki zindagi badal sakta hai.',
  romantic:'💖 Kuch ehsaas alfaazon mein nahi, sirf mehsoos kiye jaate hain...'
};
function generateScript(topic, styleKey){
  const t = (topic||'ek amazing kahani').trim().replace(/\.$/,'');
  const hook = STYLE_HOOKS[styleKey] || STYLE_HOOKS.cinematic;
  const cap = t.charAt(0).toUpperCase()+t.slice(1);
  return [
    hook,
    `Aaj ki kahani hai — ${cap}.`,
    'Shuruaat mein sab kuch aam lag raha tha... lekin phir kuch aisa hua, jisne sab badal diya.',
    'Mushkilein aayi, logon ne kaha "tum nahi kar paoge"... lekin haar maanna seekha hi nahi tha.',
    'Aur phir woh pal aaya — jab mehnat ne rang dikhaya! ✨',
    'Seekh ye hai: Jo rukta nahi, wohi manzil paata hai. 💪',
    'Agar ye video aapko pasand aayi, toh LIKE karo aur SUBSCRIBE zaroor karo! ❤️'
  ];
}

/* ---------- STATE ---------- */
const RATIOS = {'16:9':{w:1280,h:720,label:'16:9 • YouTube'},'9:16':{w:720,h:1280,label:'9:16 • Reels/Shorts'},'1:1':{w:1080,h:1080,label:'1:1 • Square'},'4:5':{w:1080,h:1350,label:'4:5 • Post'}};
let currentStyle = 'cinematic';
let scenes = [];               // {text, img(null|HTMLImageElement), url}
let session = 0;               // playback session id (stop button ke liye)
let isPlaying = false;
const myVideos = [];

/* ---------- DOM ---------- */
const $ = id => document.getElementById(id);
const canvas = $('videoCanvas'), ctx = canvas.getContext('2d');
const scriptInput = $('scriptInput'), topicInput = $('topicInput');

/* noise texture (film grain ke liye) */
const noiseCanvas = document.createElement('canvas'); noiseCanvas.width=noiseCanvas.height=256;
(function(){ const n=noiseCanvas.getContext('2d'), d=n.createImageData(256,256);
  for(let i=0;i<d.data.length;i+=4){ const v=Math.random()*255; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=255; }
  n.putImageData(d,0,0); })();

/* ---------- BUILD STYLE GRID + SHOWCASE ---------- */
function buildStyles(){
  const grid = $('styleGrid'), show = $('styleShowcase');
  Object.entries(STYLES).forEach(([key,s])=>{
    const b=document.createElement('button');
    b.className='style-card'+(key===currentStyle?' active':'');
    b.dataset.style=key;
    b.innerHTML=`<span class="emoji">${s.emoji}</span><span class="sname">${s.name}</span>`;
    b.title=s.desc;
    b.onclick=()=>selectStyle(key,true);
    grid.appendChild(b);
    const c=document.createElement('button'); c.className='tpl-card';
    c.innerHTML=`<div class="big">${s.emoji}</div><h3>${s.name}</h3><p>${s.desc}</p><span class="tag">Style lagao →</span>`;
    c.onclick=()=>{ selectStyle(key,true); document.getElementById('studio').scrollIntoView({behavior:'smooth'}); };
    show.appendChild(c);
  });
}
function selectStyle(key,announce){
  currentStyle=key;
  document.querySelectorAll('.style-card').forEach(el=>el.classList.toggle('active',el.dataset.style===key));
  drawFrameAt(0);
  if(announce) setStatus(`🎨 Style lag gaya: ${STYLES[key].emoji} ${STYLES[key].name} — ab Preview dabao!`);
}

/* ---------- BUILD TEMPLATES ---------- */
function buildTemplates(){
  const g=$('templateGrid');
  TEMPLATES.forEach(t=>{
    const b=document.createElement('button'); b.className='tpl-card';
    b.innerHTML=`<div class="big">${t.emoji}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tag">${STYLES[t.style].emoji} ${STYLES[t.style].name} • ${t.ratio}</span>`;
    b.onclick=()=>applyTemplate(t);
    g.appendChild(b);
  });
}
function applyTemplate(t){
  topicInput.value=t.topic;
  scriptInput.value=t.lines.join('\n');
  $('ratioSel').value=t.ratio; onRatioChange();
  selectStyle(t.style,true);
  syncScenesFromScript();
  setStatus(`🧩 Template "${t.name}" lag gaya! Ab "AI Images Load Karo" dabao, phir "VIDEO BANAO".`);
  $('imgStatus').textContent='👆 Template ready hai — ab images load karo!';
  document.getElementById('studio').scrollIntoView({behavior:'smooth'});
}

/* ---------- SCENES ---------- */
function syncScenesFromScript(){
  const lines = scriptInput.value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,14);
  scenes = lines.map((text,i)=>{
    const old = scenes[i];
    return {text, img:(old && old.text===text)?old.img:null, url:(old && old.text===text)?old.url:null};
  });
  return scenes;
}
function setStatus(msg){ $('statusText').textContent=msg; }

/* ---------- IMAGE LOADING ---------- */
function loadImageEl(url,timeoutMs){
  return new Promise(res=>{
    const img=new Image(); img.crossOrigin='anonymous';
    let done=false;
    const finish=v=>{ if(!done){done=true;res(v);} };
    img.onload=()=>finish(img); img.onerror=()=>finish(null);
    setTimeout(()=>finish(null), timeoutMs||20000);
    img.src=url;
  });
}
function picsumUrl(seed,w,h){ return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`; }
function pollinationsUrl(prompt,w,h,seed){ return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${w}&height=${h}&seed=${seed}&nologo=true`; }

let loadingImages=false;
async function loadSceneImages(mode){
  if(loadingImages) return;
  syncScenesFromScript();
  if(!scenes.length){ setStatus('⚠️ Pehle script likho ya "AI Script Banao" dabao!'); return; }
  loadingImages=true;
  const w=canvas.width,h=canvas.height, s=STYLES[currentStyle];
  const btn=$('btnImages'), btn2=$('btnImagesFast');
  btn.disabled=btn2.disabled=true;
  let ok=0;
  for(let i=0;i<scenes.length;i++){
    const sc=scenes[i];
    $('imgStatus').textContent=`🖼️ Image ${i+1}/${scenes.length} ban rahi hai... thoda sabr 😊`;
    const prompt=`${sc.text.replace(/[^\w\s]/g,'')}, ${s.imgSuffix}`;
    let img=null,url=null;
    if(mode==='ai'){
      url=pollinationsUrl(prompt,w,h, 1000+i*17+currentStyle.length);
      img=await loadImageEl(url, 30000);
    }
    if(!img){ url=picsumUrl('zherrela-'+currentStyle+'-'+i+'-'+sc.text.slice(0,20),w,h); img=await loadImageEl(url,15000); }
    if(img){ sc.img=img; sc.url=url; ok++; }
    if(i===0) drawFrameAt(0);
  }
  loadingImages=false; btn.disabled=btn2.disabled=false;
  $('imgStatus').textContent = ok? `✅ ${ok}/${scenes.length} images ready! Ab "VIDEO BANAO" dabao 🎬` : '⚠️ Images nahi mil payi — internet check karo, phir "Fast Images" dabao.';
  setStatus('🖼️ Images load ho gayi! Preview karke dekho, phir Video Banao dabao.');
  drawFrameAt(0);
}

/* uploaded photos */
$('uploadInput').addEventListener('change', async e=>{
  const files=[...e.target.files]; if(!files.length) return;
  syncScenesFromScript();
  let added=0;
  for(const f of files){
    const url=URL.createObjectURL(f);
    const img=await loadImageEl(url,10000);
    if(!img) continue;
    if(added<scenes.length){ scenes[added].img=img; scenes[added].url=url; }
    else { const t=`Meri Photo ${added+1} 📸`; scenes.push({text:t,img,url}); scriptInput.value=scenes.map(s=>s.text).join('\n'); }
    if(added===0) drawFrameAt(0);
    added++;
  }
  $('imgStatus').textContent=`📤 ${added} photo(s) lag gayi! Scene lines se zyada photo ho toh nayi lines ban gayi hain.`;
  drawFrameAt(0);
  e.target.value='';
});

/* ---------- CANVAS DRAWING ENGINE ---------- */
function wrapText(text,maxW,font){
  ctx.font=font;
  const words=text.split(/\s+/), lines=[]; let line='';
  for(const wd of words){
    const test=line?line+' '+wd:wd;
    if(ctx.measureText(test).width>maxW && line){ lines.push(line); line=wd; } else line=test;
    if(lines.length>=3) break;
  }
  if(line && lines.length<3) lines.push(line);
  return lines;
}
function drawSceneImage(img,sp,idx,withKenBurns=true,endZoom=false){
  const cw=canvas.width,ch=canvas.height;
  if(!img){ // gradient placeholder
    const g=ctx.createLinearGradient(0,0,cw,ch); g.addColorStop(0,'#2b1b4d'); g.addColorStop(1,'#0b0b14');
    ctx.fillStyle=g; ctx.fillRect(0,0,cw,ch); return;
  }
  let zoom = withKenBurns ? (endZoom?1.20:(1.08+0.13*sp)) : 1.12;
  if(idx%2===1 && withKenBurns && !endZoom) zoom = 1.21-0.13*sp; // alternate direction
  const base=Math.max(cw/img.naturalWidth,ch/img.naturalHeight);
  const w=img.naturalWidth*base*zoom, h=img.naturalHeight*base*zoom;
  const panAmt=(idx%2===0?1:-1)*(sp-0.5)*cw*0.03;
  ctx.drawImage(img,(cw-w)/2+panAmt,(ch-h)/2,w,h);
}
function drawTextBlock(sc,sp,style){
  if(!$('subCheck').checked) return;
  const cw=canvas.width,ch=canvas.height;
  const anim=$('textAnimSel').value;
  const tGlobal=sp*(parseFloat($('sceneDurSel').value));
  let text=sc.text;
  const fontSize=Math.max(24, cw*0.042);
  const font=`800 ${fontSize}px ${style.font}`;
  let lines=wrapText(text,cw*0.86,font);
  if(anim==='typewriter'){
    const chars=Math.max(0,Math.floor(Math.min(1,(tGlobal-0.25)/1.4)*text.length));
    lines=wrapText(text.slice(0,chars),cw*0.86,font);
  }
  // animation transforms
  let alpha=1,dy=0,scale=1;
  const pIn=Math.min(1,tGlobal/0.6);
  if(anim==='fadeUp'){ alpha=pIn; dy=(1-pIn)*fontSize*0.9; }
  else if(anim==='zoomIn'){ alpha=pIn; scale=0.6+0.4*(1-Math.pow(1-pIn,3)); }
  else if(anim==='bounce'){ const t=Math.min(1,tGlobal/0.7); scale=t<0.6?(0.5+ (t/0.6)*0.7):(1.2-((t-0.6)/0.4)*0.2); alpha=Math.min(1,tGlobal/0.15); }
  else if(anim==='slideIn'){ alpha=pIn; /* dy handled below via x offset */ }
  const fadeOut = sp>0.92 ? Math.max(0,1-(sp-0.92)/0.08) : 1;
  alpha*=fadeOut;
  if(alpha<=0||!lines.length) return;
  ctx.save();
  ctx.globalAlpha=alpha;
  const blockH=lines.length*fontSize*1.28;
  const cy=ch*0.80 - blockH/2 + dy;
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.font=font;
  lines.forEach((ln,i)=>{
    let x=cw/2;
    if(anim==='slideIn') x=cw/2 + (1-pIn)*(i%2? -cw*0.25 : cw*0.25);
    ctx.save();
    ctx.translate(x, cy+i*fontSize*1.28);
    ctx.scale(scale,scale);
    if(style.glow){ ctx.shadowColor=style.accent; ctx.shadowBlur=style.glow; }
    ctx.shadowOffsetY=3; ctx.shadowColor=ctx.shadowColor||'rgba(0,0,0,.6)';
    ctx.lineWidth=Math.max(4,fontSize*0.16); ctx.strokeStyle='rgba(0,0,0,0.55)';
    ctx.strokeText(ln,0,0);
    ctx.fillStyle=style.textColor;
    ctx.fillText(ln,0,0);
    ctx.restore();
  });
  ctx.restore();
}
function drawChrome(style,overallP,sp,idx,totalScenes){
  const cw=canvas.width,ch=canvas.height;
  // bottom gradient for text
  const g=ctx.createLinearGradient(0,ch*0.5,0,ch);
  g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,style.overlay);
  ctx.fillStyle=g; ctx.fillRect(0,ch*0.45,cw,ch*0.55);
  // top gradient
  const g2=ctx.createLinearGradient(0,0,0,ch*0.2);
  g2.addColorStop(0,'rgba(0,0,0,0.25)'); g2.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g2; ctx.fillRect(0,0,cw,ch*0.2);
  // vignette
  if(style.vignette>0){
    const r=Math.hypot(cw,ch)/2;
    const vg=ctx.createRadialGradient(cw/2,ch/2,r*0.45,cw/2,ch/2,r);
    vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,`rgba(0,0,0,${style.vignette})`);
    ctx.fillStyle=vg; ctx.fillRect(0,0,cw,ch);
  }
  // horror flicker
  if(style.flicker && Math.random()<0.06){ ctx.fillStyle=`rgba(0,0,0,${Math.random()*0.35})`; ctx.fillRect(0,0,cw,ch); }
  // film grain
  if(style.grain>0){
    ctx.save(); ctx.globalAlpha=style.grain; ctx.globalCompositeOperation='overlay';
    const ox=Math.floor(Math.random()*256), oy=Math.floor(Math.random()*256);
    for(let x=-ox;x<cw;x+=256) for(let y=-oy;y<ch;y+=256) ctx.drawImage(noiseCanvas,x,y);
    ctx.restore();
  }
  // vintage scratches
  if(style.scratches){
    ctx.save(); ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1;
    for(let i=0;i<3;i++){ const x=Math.random()*cw; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+(Math.random()*10-5),ch); ctx.stroke(); }
    ctx.restore();
  }
  // letterbox bars (cinematic/horror)
  if(style.letterbox){
    const bh=ch*0.075*Math.min(1,sp*4);
    ctx.fillStyle='#000'; ctx.fillRect(0,0,cw,bh); ctx.fillRect(0,ch-bh,cw,bh);
  }
  // channel name
  const chName=$('channelInput').value.trim();
  if(chName){
    ctx.save(); ctx.font=`700 ${Math.max(16,cw*0.02)}px 'Poppins',sans-serif`;
    ctx.textAlign='right'; ctx.textBaseline='top';
    ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=6;
    ctx.fillStyle='rgba(255,255,255,0.92)';
    ctx.fillText(chName, cw-cw*0.03, ch*0.035);
    ctx.restore();
  }
  // scene dots + progress bar
  ctx.fillStyle=style.accent; ctx.fillRect(0,ch-6,cw*overallP,6);
}
function drawFrameAt(elapsedMs){
  const style=STYLES[currentStyle];
  const cw=canvas.width,ch=canvas.height;
  const sceneDur=parseFloat($('sceneDurSel').value)*1000;
  if(!scenes.length){ // blank decorative frame
    ctx.fillStyle='#151525'; ctx.fillRect(0,0,cw,ch);
    ctx.fillStyle='#9a9ab5'; ctx.font=`700 ${cw*0.03}px 'Poppins',sans-serif`;
    ctx.textAlign='center'; ctx.fillText('🎬 Script likho aur style chuno!',cw/2,ch/2);
    return;
  }
  const total=scenes.length*sceneDur;
  const t=Math.min(elapsedMs,total-1);
  const idx=Math.min(scenes.length-1,Math.floor(t/sceneDur));
  const sp=(t-idx*sceneDur)/sceneDur;
  const trans=$('transSel').value;
  const transFrac=Math.min(0.30, 450/sceneDur);
  ctx.save();
  ctx.filter=style.filter;
  // previous scene (for transitions)
  if(idx>0 && trans!=='none' && sp<transFrac){
    drawSceneImage(scenes[idx-1].img,1,idx-1,false,true);
  }
  // current scene with transition effect
  const tp=sp<transFrac? sp/transFrac : 1;
  if(idx>0 && trans!=='none' && sp<transFrac){
    if(trans==='fade'){ ctx.globalAlpha=tp; drawSceneImage(scenes[idx].img,sp,idx); ctx.globalAlpha=1; }
    else if(trans==='slide'){ ctx.save(); ctx.beginPath(); ctx.rect(0,0,cw*tp,ch); ctx.clip(); drawSceneImage(scenes[idx].img,sp,idx); ctx.restore(); }
    else if(trans==='wipe'){ ctx.save(); ctx.beginPath(); ctx.rect(cw*(1-tp),0,cw*tp,ch); ctx.clip(); drawSceneImage(scenes[idx].img,sp,idx); ctx.restore(); }
    else if(trans==='zoom'){ ctx.globalAlpha=tp; ctx.save(); ctx.translate(cw/2,ch/2); ctx.scale(1.3-0.3*tp,1.3-0.3*tp); ctx.translate(-cw/2,-ch/2); drawSceneImage(scenes[idx].img,sp,idx); ctx.restore(); ctx.globalAlpha=1; }
    else drawSceneImage(scenes[idx].img,sp,idx);
  } else {
    drawSceneImage(scenes[idx].img,sp,idx);
  }
  ctx.restore();
  ctx.filter='none';
  drawTextBlock(scenes[idx],sp,style);
  drawChrome(style,t/total,sp,idx,scenes.length);
  $('canvasPlaceholder').style.display='none';
}

/* sparkle particles for magical styles (drawn on top lightly) */
const sparkles=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),s:Math.random()*3+1,p:Math.random()*Math.PI*2}));

/* ---------- AUDIO ENGINE (music + mic) ---------- */
let actx=null, audioDest=null, musicTimer=null, nextNote=0, step=0, noiseBuf=null, micStream=null, masterGain=null;
function midi(f){ return 440*Math.pow(2,(f-69)/12); }
function tone(freq,time,dur,wave,vol,dest,slideTo){
  const o=actx.createOscillator(), g=actx.createGain();
  o.type=wave; o.frequency.setValueAtTime(freq,time);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),time+dur);
  g.gain.setValueAtTime(0,time);
  g.gain.linearRampToValueAtTime(vol,time+0.02);
  g.gain.exponentialRampToValueAtTime(0.001,time+dur);
  o.connect(g); g.connect(dest); o.start(time); o.stop(time+dur+0.05);
}
function noiseHit(time,vol,dur){
  const src=actx.createBufferSource(); src.buffer=noiseBuf;
  const f=actx.createBiquadFilter(); f.type='highpass'; f.frequency.value=6000;
  const g=actx.createGain(); g.gain.setValueAtTime(vol,time); g.gain.exponentialRampToValueAtTime(0.001,time+dur);
  src.connect(f); f.connect(g); g.connect(masterGain); src.start(time); src.stop(time+dur+0.05);
}
function scheduleStep(moodKey){
  const m=MOODS[moodKey]; if(!m) return;
  const spb=60/m.bpm/2; // 8th notes
  const s8=step%8;
  // melody
  const n=m.notes[step % m.notes.length];
  tone(midi(n),nextNote,m.noteLen*spb*1.6,m.wave,m.vol*0.5,masterGain);
  // harmony third (quiet)
  if(step%2===0) tone(midi(n+4),nextNote,m.noteLen*spb*1.4,m.wave,m.vol*0.16,masterGain);
  // bass every 4 steps
  if(s8===0||s8===4){ const b=m.bass[Math.floor(step/8)%m.bass.length]; tone(midi(b),nextNote,spb*3.4,'sine',m.vol*0.8,masterGain); }
  // drums
  if(m.drum===2){ if(s8===0||s8===4) tone(130,nextNote,0.18,'sine',0.7,masterGain,45); if(s8%2===1) noiseHit(nextNote,0.12,0.06); if(s8===2||s8===6) noiseHit(nextNote,0.25,0.12); }
  else if(m.drum===1){ if(s8===0||s8===4) tone(110,nextNote,0.15,'sine',0.4,masterGain,50); if(s8%2===1) noiseHit(nextNote,0.05,0.05); }
  // pad chord at bar start for chill/cinematic
  if(s8===0 && (moodKey==='cinematic'||moodKey==='romantic'||moodKey==='calm')){
    const b=m.bass[Math.floor(step/8)%m.bass.length];
    [0,4,7].forEach(iv=>tone(midi(b+24+iv),nextNote,spb*7,'sine',0.07,masterGain));
  }
  nextNote+=spb; step++;
}
async function setupAudio(mood,useMic,record){
  actx=new (window.AudioContext||window.webkitAudioContext)();
  audioDest=actx.createMediaStreamDestination();
  masterGain=actx.createGain(); masterGain.gain.value=0.9;
  masterGain.connect(audioDest);
  if(!useMic) masterGain.connect(actx.destination); // preview mein sunai de; mic ke saath feedback avoid
  // noise buffer
  noiseBuf=actx.createBuffer(1,actx.sampleRate*0.5,actx.sampleRate);
  const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  if(mood && mood!=='none' && MOODS[mood]){
    step=0; nextNote=actx.currentTime+0.1;
    musicTimer=setInterval(()=>{ while(nextNote<actx.currentTime+0.35) scheduleStep(mood); },120);
  }
  if(useMic){
    try{
      micStream=await navigator.mediaDevices.getUserMedia({audio:true});
      const src=actx.createMediaStreamSource(micStream);
      const g=actx.createGain(); g.gain.value=1.2;
      src.connect(g); g.connect(audioDest);
    }catch(e){ setStatus('⚠️ Microphone nahi mila — sirf music ke saath video banega.'); }
  }
  return audioDest.stream;
}
function stopAudio(){
  if(musicTimer) clearInterval(musicTimer); musicTimer=null;
  if(micStream){ micStream.getTracks().forEach(t=>t.stop()); micStream=null; }
  if(actx){ actx.close().catch(()=>{}); actx=null; }
}

/* ---------- PLAYBACK (preview + record) ---------- */
function fmtTime(ms){ const s=Math.floor(ms/1000); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function pickMime(){
  const opts=['video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm',''];
  for(const o of opts){ if(o && window.MediaRecorder && MediaRecorder.isTypeSupported(o)) return o; }
  return '';
}
async function ensureSceneImages(){
  syncScenesFromScript();
  const missing=scenes.filter(s=>!s.img);
  if(!missing.length) return true;
  setStatus('🖼️ Images auto-load ho rahi hain (fast)...');
  const w=canvas.width,h=canvas.height;
  for(const sc of missing){
    const url=picsumUrl('zherrela-'+currentStyle+'-'+scenes.indexOf(sc)+'-'+sc.text.slice(0,24),w,h);
    const img=await loadImageEl(url,15000);
    if(img){ sc.img=img; sc.url=url; }
  }
  if(!scenes.some(s=>s.img)){
    setStatus('⚠️ Internet/images nahi mili — koi baat nahi! Colorful background ke saath video ban jayegi. Internet ho toh AI images aur acchi aayengi.');
  }
  return true; // images na hon toh bhi video bane (gradient scenes) — mobile/offline friendly
}
async function startPlayback(record){
  if(isPlaying) return;
  syncScenesFromScript();
  if(!scenes.length){ setStatus('⚠️ Pehle script likho! "✨ AI Script Banao" dabao ya kuch lines likho.'); return; }
  if(!$('resultBox').classList.contains('hidden')===false) {}
  $('resultBox').classList.add('hidden');
  const ok=await ensureSceneImages();
  if(!ok){ setStatus('⚠️ Images load nahi hui — internet on karke "Fast Images" dabao.'); return; }

  const style=STYLES[currentStyle];
  const sceneDur=parseFloat($('sceneDurSel').value)*1000;
  const total=scenes.length*sceneDur;
  const mySession=++session;
  isPlaying=true;
  $('btnPreview').disabled=true; $('btnRender').disabled=true; $('btnStop').disabled=false;

  // --- audio ---
  let combinedStream=null, recorder=null, chunks=[];
  const moodSel=$('musicSel').value;
  const mood = moodSel==='auto'? style.music : moodSel;
  const useMic=$('micCheck').checked;
  try{
    const audioStream=await setupAudio(mood,useMic,record);
    if(actx && actx.state==='suspended'){ try{ await actx.resume(); }catch(e2){} }
    if(record){
      if(typeof canvas.captureStream!=='function') throw new Error('captureStream-not-supported');
      const vStream=canvas.captureStream(30);
      combinedStream=new MediaStream([...vStream.getVideoTracks(),...audioStream.getAudioTracks()]);
    }
  }catch(e){
    if(record && e && e.message==='captureStream-not-supported'){
      isPlaying=false; session++;
      resetPlayUI(); stopAudio();
      setStatus('⚠️ Is browser mein video recording support nahi hai. Android par Chrome se kholo, ya 📲 APK install karke banao — wahan 100% chalega!');
      return;
    }
    /* audio fail toh video-only */
  }

  if(record){
    const mime=pickMime();
    try{
      recorder=new MediaRecorder(combinedStream||canvas.captureStream(30), mime?{mimeType:mime,videoBitsPerSecond:6_000_000}:undefined);
    }catch(e){ recorder=new MediaRecorder(canvas.captureStream(30)); }
    chunks=[];
    recorder.ondataavailable=e=>{ if(e.data && e.data.size) chunks.push(e.data); };
    recorder.onstop=()=>finishRecording(chunks,mime);
    recorder.start(250);
    setStatus('🎬 VIDEO BAN RAHA HAI... screen par jo dikh raha hai wahi record ho raha hai. Rukna mat! 😊');
  } else {
    setStatus('▶️ Preview chal raha hai... pasand aaye toh "VIDEO BANAO" dabao!');
  }

  const t0=performance.now();
  function loop(now){
    if(mySession!==session){ return; } // stopped externally
    const elapsed=now-t0;
    if(elapsed>=total){
      $('progressBar').style.width='100%';
      $('playClock').textContent=fmtTime(total)+' / '+fmtTime(total);
      endPlayback(record,recorder);
      return;
    }
    drawFrameAt(elapsed);
    $('progressBar').style.width=(elapsed/total*100)+'%';
    $('playClock').textContent=fmtTime(elapsed)+' / '+fmtTime(total);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  window.__currentRecorder=recorder;
}
function resetPlayUI(){
  $('btnPreview').disabled=false; $('btnRender').disabled=false; $('btnStop').disabled=true;
}
function endPlayback(record,recorder){
  session++; // invalidate loop
  isPlaying=false;
  resetPlayUI();
  if(window.__wakeLock){ window.__wakeLock.release().catch(()=>{}); window.__wakeLock=null; }
  stopAudio();
  if(record && recorder){
    if(recorder.state!=='inactive') recorder.stop();
    else finishRecording([],recorder.mimeType);
  } else {
    setStatus('✅ Preview khatam! Style pasand aaya? Ab "🎬 VIDEO BANAO" dabao.');
  }
  drawFrameAt(0);
}
function finishRecording(chunks,mime){
  if(!chunks.length){ setStatus('⚠️ Recording fail ho gayi — dobara try karo (Chrome/Edge best rahega).'); return; }
  const type=mime||'video/webm';
  const ext=type.includes('mp4')?'mp4':'webm';
  const blob=new Blob(chunks,{type});
  const url=URL.createObjectURL(blob);
  const topic=(topicInput.value.trim()||'meri-video').slice(0,40);
  const fname=`zherrela-${currentStyle}-${topic.replace(/[^\w]+/g,'-')}.${ext}`;
  const rv=$('resultVideo'); rv.src=url;
  const dl=$('downloadLink'); dl.href=url; dl.download=fname;
  $('resultMeta').textContent=`📁 ${fname} • ${(blob.size/1024/1024).toFixed(2)} MB • ${STYLES[currentStyle].emoji} ${STYLES[currentStyle].name} • ${$('ratioSel').selectedOptions[0].textContent.split('—')[0].trim()}`;
  $('resultBox').classList.remove('hidden');
  $('resultBox').scrollIntoView({behavior:'smooth',block:'center'});
  setStatus('🎉 Video ready hai! Download karke YouTube/Reels/WhatsApp par daal do!');
  addToGallery(url,fname,blob.size);
  if(navigator.share){ /* mobile par share hint */ }
}
function addToGallery(url,name,size){
  myVideos.unshift({url,name,size});
  renderGallery();
}
function renderGallery(){
  const g=$('galleryGrid'); g.innerHTML='';
  if(!myVideos.length){ g.innerHTML='<p class="status">Abhi tak koi video nahi bani. Upar Studio mein pehli video banao! 🎥</p>'; return; }
  myVideos.forEach(v=>{
    const d=document.createElement('div'); d.className='gal-card';
    d.innerHTML=`<video src="${v.url}" controls playsinline preload="metadata"></video>
      <p class="status small">${v.name} • ${(v.size/1024/1024).toFixed(2)} MB</p>
      <a class="btn btn-grad btn-sm gal-dl" href="${v.url}" download="${v.name}">⬇️ Download</a>`;
    g.appendChild(d);
  });
}

/* ---------- EVENTS ---------- */
$('btnScript').onclick=()=>{
  const lines=generateScript(topicInput.value,currentStyle);
  scriptInput.value=lines.join('\n');
  syncScenesFromScript();
  setStatus('✨ AI script taiyaar hai! Chaho toh lines badal sakte ho, phir "AI Images Load Karo" dabao.');
  drawFrameAt(0);
};
$('btnImages').onclick=()=>loadSceneImages('ai');
$('btnImagesFast').onclick=()=>loadSceneImages('fast');
$('btnPreview').onclick=()=>startPlayback(false);
$('btnRender').onclick=()=>startPlayback(true);
$('btnStop').onclick=()=>{
  if(!isPlaying) return;
  const rec=window.__currentRecorder;
  session++; isPlaying=false;
  $('btnPreview').disabled=false; $('btnRender').disabled=false; $('btnStop').disabled=true;
  $('progressBar').style.width='0%'; $('playClock').textContent='0:00 / 0:00';
  stopAudio();
  if(rec && rec.state!=='inactive'){ setStatus('⏹️ Roka gaya — bane hue hisse ki video Result mein save ho rahi hai...'); try{rec.stop();}catch(e){} }
  else setStatus('⏹️ Rok diya gaya.');
  drawFrameAt(0);
};
$('btnNewVideo').onclick=()=>{
  $('resultBox').classList.add('hidden');
  $('progressBar').style.width='0%'; $('playClock').textContent='0:00 / 0:00';
  setStatus('🔄 Nayi video ke liye topic/script badlo aur phir se VIDEO BANAO dabao!');
  window.scrollTo({top:document.getElementById('studio').offsetTop-70,behavior:'smooth'});
};
function onRatioChange(){
  const r=RATIOS[$('ratioSel').value];
  canvas.width=r.w; canvas.height=r.h;
  $('ratioBadge').textContent=r.label;
  const wrap=$('canvasWrap');
  wrap.classList.remove('portrait','square');
  if($('ratioSel').value==='9:16') wrap.classList.add('portrait');
  if($('ratioSel').value==='1:1') wrap.classList.add('square');
  drawFrameAt(0);
}
$('ratioSel').addEventListener('change',onRatioChange);
$('channelInput').addEventListener('input',()=>drawFrameAt(0));
scriptInput.addEventListener('change',()=>{ syncScenesFromScript(); drawFrameAt(0); });

/* ---------- PWA INSTALL + OFFLINE (mobile par app jaisa chalega) ---------- */
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); deferredInstall=e;
  const b=$('installBtn'); if(b) b.classList.remove('hidden');
});
(function(){
  const b=$('installBtn'); if(!b) return;
  b.addEventListener('click',async()=>{
    if(deferredInstall){
      deferredInstall.prompt();
      try{ const {outcome}=await deferredInstall.userChoice; if(outcome==='accepted') b.classList.add('hidden'); }catch(e){}
      deferredInstall=null;
    }else{
      alert('📲 App phone mein lagane ke liye:\n\n• Android (Chrome): menu ⋮ → "Install app" ya "Add to Home screen"\n• iPhone (Safari): Share ⬆️ → "Add to Home Screen"\n\n— ya —\n\nAndroid ke liye APK file download karke install karo (repo mein Zherrela-Studio.apk milega). Bilkul free hai! 🎉');
    }
  });
  // iOS par install prompt event nahi aata, isliye button hamesha dikhao wahan
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone=window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true;
  if(isIOS && !isStandalone) b.classList.remove('hidden');
})();
if(('serviceWorker' in navigator) && /^https?:$/.test(location.protocol)){
  window.addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}

/* ---------- INIT ---------- */
(function init(){
  buildStyles(); buildTemplates();
  topicInput.value='Ek gareeb ladka jo mehnat se bada aadmi bana';
  scriptInput.value=generateScript(topicInput.value,currentStyle).join('\n');
  onRatioChange();
  // fast images quietly load taaki preview turant dikhe
  (async()=>{
    syncScenesFromScript();
    for(let i=0;i<scenes.length;i++){
      const url=picsumUrl('zherrela-welcome-'+i,canvas.width,canvas.height);
      const img=await loadImageEl(url,12000);
      if(img){ scenes[i].img=img; scenes[i].url=url; }
      if(i===0) drawFrameAt(0);
    }
    drawFrameAt(0);
    $('imgStatus').textContent='⚡ Fast images load ho gayi hain. Aur acchi AI images ke liye "🖼️ AI Images Load Karo" dabao!';
  })();
  drawFrameAt(0);
})();
