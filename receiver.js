const $ = id => document.getElementById(id);
const audio = $("receiverSong");
let current = {relation:"friend",name:"প্রিয় মানুষ",sender:"RNASAKS",senderPhone:""};
let selectedLanguage = "bn";
let selectedWish = null;
function normalizeBdPhone(value){let n=String(value||"").replace(/\D/g,"");if(n.startsWith("01")&&n.length===11)n="88"+n;else if(n.startsWith("1")&&n.length===10)n="880"+n;else if(n.startsWith("00880"))n=n.slice(2);return n;}
function validBdPhone(n){return /^8801[3-9]\d{8}$/.test(n);}
const humanWishes = {
  special: [
    {bn:n=>`${n}, নতুন বছরে তোমাকে খুব বেশি কিছু চাইতে বলব না। শুধু চাই, মন খারাপের দিনগুলো একটু কম আসুক, নিজের স্বপ্নগুলোর জন্য সময় পাও, আর প্রতিদিন অন্তত একটা কারণ থাকুক হাসার। তুমি আমার কাছে সত্যিই অনেকটা special। নতুন বছরের অনেক ভালোবাসা। ❤️`,en:n=>`${n}, I won’t wish you a perfect year. I just hope the hard days feel lighter, you find time for the dreams you keep close, and every day gives you at least one reason to smile. You truly mean a lot to me. Happy New Year. ❤️`},
    {bn:n=>`জানো ${n}, কিছু মানুষ জীবনে থাকলেই দিনটা একটু ভালো লাগে। তুমি তেমনই একজন। নতুন বছরে তোমার পাশে ভালো মানুষ থাকুক, অকারণ দুশ্চিন্তা কমুক, আর যেসব কথা মনে মনে চাও সেগুলো একদিন সত্যি হোক। ভালো থেকো, সবসময়।`,en:n=>`You know, ${n}, some people make ordinary days feel a little better just by being there. You are one of them. I hope this year brings kind people close, fewer worries, and a few of those quiet wishes you rarely say out loud. Take care, always.`}
  ],
  friend: [
    {bn:n=>`ওই ${n}, আরেকটা বছর পার করে ফেললাম! নতুন বছরে বেশি বড় বড় কথা না—তোর মুখে হাসি থাকুক, কাজগুলো ঠিকঠাক হোক, আর বিপদে পড়লে মনে রাখিস, ফোন দেওয়ার মতো একজন বন্ধু আছেই। চল, এ বছরও অনেক স্মৃতি বানাই। Happy New Year! 🎉`,en:n=>`Hey ${n}, we made it through another year! No big speeches—just wishing you more laughs, things working out, and the reminder that you’ve got a friend to call when life gets messy. Let’s make more memories this year. Happy New Year! 🎉`},
    {bn:n=>`${n}, নতুন বছরে তোর সব প্ল্যান একদম মতো মতো না-ও হতে পারে, কিন্তু হাল ছাড়িস না। নিজের গতিতে এগিয়ে যা। ভালো সময় আসবেই। আর হ্যাঁ, আড্ডা আর পাগলামি যেন কমে না যায়! শুভ নববর্ষ বন্ধু।`,en:n=>`${n}, not every plan will go perfectly this year, but don’t give up on yourself. Keep moving at your own pace. Good days will come—and let’s not run out of random talks and silly memories. Happy New Year, mate!`}
  ],
  family: [
    {bn:n=>`প্রিয় ${n}, নতুন বছরে তোমার কাছে আমার চাওয়া খুব সহজ—শরীরটা ভালো থাকুক, মনটা শান্ত থাকুক, আর ঘরের মানুষগুলোকে নিয়ে সুন্দর সময় কাটুক। সবসময় হয়তো বলা হয় না, কিন্তু তোমাকে আমরা অনেক ভালোবাসি। শুভ নববর্ষ। ❤️`,en:n=>`Dear ${n}, my wish for you is simple this year: good health, a peaceful heart, and more lovely moments with the people at home. We may not say it every day, but you are loved more than you know. Happy New Year. ❤️`},
    {bn:n=>`${n}, বছর বদলাবে, অনেক কিছুই বদলাবে—কিন্তু তোমার জন্য আমাদের ভালোবাসা আর দোয়া একই থাকবে। নতুন বছরটা কাটুক নিশ্চিন্তে, হাসিমুখে, আপনজনদের কাছে। তোমার প্রতিটি ভালো চাওয়া পূরণ হোক।`,en:n=>`${n}, years change and life keeps moving, but our love and prayers for you stay the same. May this year feel peaceful, warm, and full of time with the people who matter. I hope the things you wish for come your way.`}
  ]
};;
let wishTypingTimer = null;
let wishTypingToken = 0;
function typeWishMessage(message){
  const target=$("cardMessage");
  wishTypingToken++;
  const token=wishTypingToken;
  if(wishTypingTimer!==null){clearTimeout(wishTypingTimer);wishTypingTimer=null;}
  target.classList.remove("is-typing");
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduceMotion){target.textContent=message;return;}
  const chars=typeof Intl!=="undefined"&&Intl.Segmenter
    ? Array.from(new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(message),part=>part.segment)
    : Array.from(message);
  target.textContent="";
  target.classList.add("is-typing");
  let index=0;
  function typeNext(){
    if(token!==wishTypingToken)return;
    if(index>=chars.length){
      target.textContent=message;
      target.classList.remove("is-typing");
      wishTypingTimer=null;
      return;
    }
    target.textContent+=chars[index++];
    wishTypingTimer=setTimeout(typeNext,70);
  }
  typeNext();
}
function updateCard(){
  const en=selectedLanguage==="en";
  document.documentElement.lang=en?"en":"bn";
  $("cardTitle").textContent=en?"Happy New Year 2027":"শুভ নববর্ষ ২০২৭";
  typeWishMessage(selectedWish[en?"en":"bn"]);
  $("cardSign").textContent=en?"With warm wishes, "+current.sender:"ভালোবাসা ও শুভকামনায়, "+current.sender;
  $("showBangla").setAttribute("aria-pressed",String(!en));
  $("showEnglish").setAttribute("aria-pressed",String(en));
  $("createWishLabel").textContent=en?"CREATE WISH":"ইচ্ছা তৈরি করো";
  $("surpriseArea").querySelector(".overline").textContent=en?"A NEW YEAR SURPRISE FOR YOU":"তোমার জন্য নতুন বছরের সারপ্রাইজ";
  $("openGift").setAttribute("aria-label",en?"Open your surprise gift":"তোমার সারপ্রাইজ উপহার খোলো");
  $("openGift").querySelector(".gift-caption").textContent=en?"TAP TO OPEN YOUR SURPRISE":"সারপ্রাইজ খুলতে চাপ দাও";
  $("returnLabel").textContent=en?"Send a return message":"উত্তর পাঠাও";
  $("returnText").placeholder=en?"Write your reply here...":"এখানে উত্তর লিখো...";
  $("sendReturnLabel").textContent=en?"Send return message on WhatsApp ↗":"WhatsApp-এ উত্তর পাঠাও ↗";
  $("songHeading").textContent=en?"A SONG FOR THE NEW BEGINNING":"নতুন শুরুর জন্য একটি গান";
  $("songToggle").textContent=audio.paused?(en?"♫ Play New Year Song":"♫ নতুন বছরের গান চালাও"):(en?"Ⅱ Pause New Year Song":"Ⅱ গান থামাও");
}
function launchFireworks(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const canvas=$("particles"),ctx=canvas.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const colors=["#f2c66d","#ff4b62","#77e4e0","#fff"],particles=[],rockets=[];let started=performance.now(),lastLaunch=0;function burst(x,y){const color=colors[Math.floor(Math.random()*colors.length)];for(let i=0;i<90;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*5.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:65+Math.random()*45,max:110,color});}}function frame(now){ctx.fillStyle="rgba(3,5,16,.20)";ctx.fillRect(0,0,innerWidth,innerHeight);if(now-lastLaunch>480&&now-started<45000){rockets.push({x:innerWidth*(.12+Math.random()*.76),y:innerHeight+8,vy:-(7+Math.random()*4),target:innerHeight*(.12+Math.random()*.42),color:colors[Math.floor(Math.random()*colors.length)]});lastLaunch=now;}for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.y+=r.vy;r.vy+=.055;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(r.x,r.y,2.5,0,Math.PI*2);ctx.fill();if(r.y<r.target||r.vy>0){burst(r.x,r.y);rockets.splice(i,1);}}for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.992;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,1.5+Math.random()*1.4,0,Math.PI*2);ctx.fill();if(p.life<=0)particles.splice(i,1);}ctx.globalAlpha=1;if(now-started<46500||particles.length||rockets.length)requestAnimationFrame(frame);else ctx.clearRect(0,0,innerWidth,innerHeight);}requestAnimationFrame(frame);}
const p=new URLSearchParams(location.search);const compact=p.get("w")==="27";const relationCode=compact?p.get("r"):p.get("relation");const relation=compact?({s:"special",f:"friend",a:"family"}[relationCode]):relationCode;if((compact||p.get("wish")==="2027")&&["special","friend","family"].includes(relation)){current={relation,name:(compact?(p.get("n")||"প্রিয় মানুষ"):(p.get("to")||"প্রিয় মানুষ")).slice(0,32),sender:(compact?(p.get("s")||"RNASAKS"):(p.get("from")||"RNASAKS")).slice(0,32),senderPhone:normalizeBdPhone(compact?p.get("p"):p.get("reply")||"")};const custom=compact?p.get("c"):p.get("custom");selectedWish=custom?{bn:custom,en:custom}:(()=>{const a=humanWishes[relation],c=a[Math.floor(Math.random()*a.length)];return{bn:c.bn(current.name),en:c.en(current.name)}})();$("receiverName").textContent=current.name;$("receiverFrom").textContent=current.sender;$("surpriseArea").hidden=false;updateCard();}
$("openGift").addEventListener("click",()=>{if(audio.paused)tryAutoplay();$("openGift").animate([{transform:"scale(1)"},{transform:"scale(1.18) rotate(-8deg)"},{transform:"scale(.2) rotate(20deg)",opacity:0}],{duration:500,easing:"ease-in",fill:"forwards"});setTimeout(()=>{$("openGift").hidden=true;$("wishCard").hidden=false;updateCard();launchFireworks();},420);});
$("showEnglish").addEventListener("click",()=>{selectedLanguage="en";updateCard();});$("showBangla").addEventListener("click",()=>{selectedLanguage="bn";updateCard();});
$("sendReturn").addEventListener("click",()=>{const reply=$("returnText").value.trim();if(!reply){$("returnFeedback").textContent="আগে একটি message লিখো।";return;}if(!validBdPhone(current.senderPhone)){$("returnFeedback").textContent="এই link-এ sender-এর valid WhatsApp number নেই।";return;}const message="💌 Return message for "+current.sender+":\n\n"+reply+"\n\n— "+current.name+" | Happy New Year 2027";const whatsappUrl="https://wa.me/"+current.senderPhone+"?text="+encodeURIComponent(message);$("returnFeedback").textContent="WhatsApp খুলছে…";window.location.href=whatsappUrl;});
$("toggleCreate").addEventListener("click",()=>location.href="/#create");
async function tryAutoplay(){
  try{
    await audio.play();
    $("songToggle").textContent=selectedLanguage==="en"?"Ⅱ Pause New Year Song":"Ⅱ গান থামাও";
    $("songStatus").textContent="";
  }catch(error){
    // Mobile browsers and WhatsApp's in-app browser commonly block audible autoplay.
    $("songToggle").textContent=selectedLanguage==="en"?"♫ Play New Year Song":"♫ নতুন বছরের গান চালাও";
    $("songStatus").textContent=selectedLanguage==="en"?"Your browser requires a tap. Press Play to start the song.":"Browser-এর নিয়মে গান চালাতে Play চাপ দাও।";
  }
}
audio.addEventListener("canplay",()=>{$("songStatus").textContent="";});
audio.addEventListener("error",()=>{$("songStatus").textContent=selectedLanguage==="en"?"Song file could not be loaded. Please try again.":"গানের ফাইল লোড হয়নি। আবার চেষ্টা করো।";});
window.addEventListener("load",()=>{audio.load();tryAutoplay();});
$("songToggle").addEventListener("click",async()=>{
  try{
    if(audio.paused){
      if(audio.readyState===0) audio.load();
      await audio.play();
      $("songToggle").textContent=selectedLanguage==="en"?"Ⅱ Pause New Year Song":"Ⅱ গান থামাও";
      $("songStatus").textContent="";
    }else{
      audio.pause();
      $("songToggle").textContent=selectedLanguage==="en"?"♫ Play New Year Song":"♫ নতুন বছরের গান চালাও";
    }
  }catch(error){
    $("songStatus").textContent=selectedLanguage==="en"?"Playback failed. Check your connection and tap Play again.":"গান চালু হয়নি। Internet connection পরীক্ষা করে আবার Play চাপ দাও।";
  }
});
audio.addEventListener("ended",()=>{$("songToggle").textContent=selectedLanguage==="en"?"♫ Play New Year Song":"♫ নতুন বছরের গান চালাও";});
