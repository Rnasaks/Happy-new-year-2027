const $ = id => document.getElementById(id);

const wishes = {
  special: {
    bn: name => `প্রিয় ${name}, নতুন বছরের প্রতিটি দিন তোমার জীবনে বয়ে আনুক শান্তি, আনন্দ আর অসংখ্য সুন্দর মুহূর্ত। তোমার স্বপ্নগুলো একে একে সত্যি হোক, আর তোমার মুখের হাসিটা সবসময় এমনই থাকুক। তুমি ভালো থেকো, নিজের যত্ন নিও। নতুন বছরের অনেক অনেক শুভেচ্ছা। ❤️`,
    en: name => `Dear ${name}, may every day of this new year bring you peace, joy, and beautiful moments. May your dreams find their way to reality and may your smile never fade. Keep shining and take good care of yourself. Wishing you a wonderful New Year. ❤️`
  },
  friend: {
    bn: name => `প্রিয় বন্ধু ${name}, নতুন বছরে তোর জীবনে আসুক নতুন adventure, দারুণ সব achievement আর হাসির অসংখ্য মুহূর্ত। সব স্বপ্নের পেছনে সাহস নিয়ে ছুটে চল। বন্ধুত্বটা থাকুক এমনই অটুট। Happy New Year, বন্ধু! 🎉`,
    en: name => `Dear friend ${name}, here's to new adventures, great achievements, and endless laughter. Chase every dream with courage, celebrate every little win, and keep being the amazing friend you are. Happy New Year! 🎉`
  },
  family: {
    bn: name => `প্রিয় ${name}, নতুন বছর তোমার জীবনে বয়ে আনুক সুস্বাস্থ্য, মানসিক শান্তি, বরকত আর অফুরন্ত আনন্দ। আমাদের পরিবারের ভালোবাসা ও বন্ধন আরও দৃঢ় হোক। প্রতিটি দিন কাটুক হাসি, মায়া আর সুন্দর স্মৃতিতে। নতুন বছরের আন্তরিক শুভেচ্ছা। ❤️`,
    en: name => `Dear ${name}, may the new year bless you with good health, peace, prosperity, and happiness. May our family grow closer and may your days be filled with love, laughter, and precious memories. Sending you my warmest New Year wishes. ❤️`
  }
};

let current = { relation:"friend", name:"Someone", sender:"RNASAKS", senderPhone:"" };
let selectedLanguage = "bn";
let selectedWish = null;
let audioContext = null;

function normalizeBdPhone(value) {
  let n = String(value || "").replace(/\D/g, "");
  if (n.startsWith("01") && n.length === 11) n = "88" + n;
  else if (n.startsWith("1") && n.length === 10) n = "880" + n;
  else if (n.startsWith("00880")) n = n.slice(2);
  return n;
}
function validBdPhone(n) { return /^8801[3-9]\d{8}$/.test(n); }
function safeText(el, value) { el.textContent = value; }

function updateCard() {
  const name = current.name || "প্রিয় মানুষ";
  $("cardTitle").textContent = selectedLanguage === "bn" ? "শুভ নববর্ষ ২০২৭" : "Happy New Year 2027";
  $("cardMessage").textContent = selectedWish ? selectedWish[selectedLanguage] : wishes[current.relation][selectedLanguage](name);
  $("cardSign").textContent = selectedLanguage === "bn" ? "ভালোবাসা ও শুভকামনায়, " + current.sender : "With warm wishes, " + current.sender;
  $("showBangla").setAttribute("aria-pressed", String(selectedLanguage === "bn"));
  $("showEnglish").setAttribute("aria-pressed", String(selectedLanguage === "en"));
}

function readForm() {
  current = {
    relation: $("relation").value,
    name: $("recipientName").value.trim() || "প্রিয় মানুষ",
    sender: $("senderName").value.trim() || "RNASAKS",
    senderPhone: normalizeBdPhone($("senderPhone").value)
  };
  selectedLanguage = "bn";
  updateCard();
}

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
};

function createWish() {
  readForm();
  const custom = $("useCustomWish").checked ? $("customWish").value.trim() : "";
  if ($("useCustomWish").checked && !custom) { $("feedback").textContent = "নিজের wish লিখে তারপর Generate করো।"; $("customWish").focus(); return; }
  if (custom) selectedWish = {bn:custom,en:custom};
  else { const choices=humanWishes[current.relation]; const choice=choices[Math.floor(Math.random()*choices.length)]; selectedWish={bn:choice.bn(current.name),en:choice.en(current.name)}; }
  $("previewName").textContent = current.name;
  $("previewWish").textContent = selectedWish.bn;
  $("previewFrom").textContent = "— শুভেচ্ছায়, " + current.sender;
  $("surpriseArea").hidden = false;
  $("wishCard").hidden = true;
  $("openGift").hidden = false;
  $("feedback").textContent = "তোমার surprise gift তৈরি! Box-এ click করে খুলে দেখো।";
  $("preview").animate([{transform:"translateY(8px)",opacity:.65},{transform:"translateY(0)",opacity:1}],{duration:420,easing:"ease-out"});
  $("surpriseArea").scrollIntoView({behavior:"smooth",block:"center"});
}

$("generate").addEventListener("click", createWish);
$("relation").addEventListener("change", () => {
  $("previewWish").textContent = wishes[$("relation").value].bn($("recipientName").value.trim() || "প্রিয় মানুষ");
});
$("openGift").addEventListener("click", () => {
  $("openGift").animate([{transform:"scale(1) rotate(0)"},{transform:"scale(1.18) rotate(-8deg)"},{transform:"scale(.2) rotate(20deg)",opacity:0}],{duration:500,easing:"ease-in",fill:"forwards"});
  setTimeout(() => {
    $("openGift").hidden = true;
    $("wishCard").hidden = false;
    updateCard();
    launchFireworks();
  }, 420);
});
$("showEnglish").addEventListener("click", () => { selectedLanguage="en"; updateCard(); });
$("showBangla").addEventListener("click", () => { selectedLanguage="bn"; updateCard(); });

$("share").addEventListener("click", () => {
  readForm();
  const recipientNumber = normalizeBdPhone($("sharePhone").value);
  if (!validBdPhone(recipientNumber)) {
    $("feedback").textContent = "সঠিক Bangladesh WhatsApp number দাও (01XXXXXXXXX)।";
    $("sharePhone").focus(); return;
  }
  if (!validBdPhone(current.senderPhone)) {
    $("feedback").textContent = "Return message পাওয়ার জন্য তোমার WhatsApp number-টিও দাও।";
    $("senderPhone").focus(); return;
  }
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("wish", "2027");
  url.searchParams.set("to", current.name);
  url.searchParams.set("from", current.sender);
  url.searchParams.set("relation", current.relation);
  url.searchParams.set("reply", current.senderPhone);
  if (selectedWish) url.searchParams.set("custom", selectedWish.bn);
  const message = `🎁 ${current.name}, তোমার জন্য একটি New Year surprise আছে! Link খুলে gift box-টি open করো:\n\n${url.toString()}\n\n— ${current.sender}`;
  window.open("https://wa.me/" + recipientNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  $("feedback").textContent = "তোমার personalised link WhatsApp message-এ যুক্ত হয়েছে। Send চাপলেই share হবে।";
});

$("sendReturn").addEventListener("click", () => {
  const reply = $("returnText").value.trim();
  if (!reply) { $("returnFeedback").textContent = "আগে একটি message লিখো।"; $("returnText").focus(); return; }
  if (!validBdPhone(current.senderPhone)) {
    $("returnFeedback").textContent = "এই invitation link-এ valid reply number নেই। Sender-এর WhatsApp number প্রয়োজন।";
    return;
  }
  const message = `💌 Return message for ${current.sender}:\n\n${reply}\n\n— ${current.name} | Happy New Year 2027`;
  window.open("https://wa.me/" + current.senderPhone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  $("returnFeedback").textContent = "WhatsApp-এ reply প্রস্তুত। Send চাপলেই পৌঁছে যাবে।";
});

function launchFireworks() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = $("particles"), ctx = canvas.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth*dpr; canvas.height = innerHeight*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  const colors=["#f2c66d","#ff4b62","#77e4e0","#fff"];
  const particles=[];
  const rockets=[];
  let frameId=0, started=performance.now(), lastLaunch=0;
  function burst(x,y){
    const color=colors[Math.floor(Math.random()*colors.length)];
    for(let i=0;i<90;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*5.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:65+Math.random()*45,max:110,color});}
  }
  function frame(now){
    ctx.fillStyle="rgba(3,5,16,.20)";ctx.fillRect(0,0,innerWidth,innerHeight);
    if(now-lastLaunch>480 && now-started<10500){rockets.push({x:innerWidth*(.12+Math.random()*.76),y:innerHeight+8,vy:-(7+Math.random()*4),target:innerHeight*(.12+Math.random()*.42),color:colors[Math.floor(Math.random()*colors.length)]});lastLaunch=now;}
    for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.y+=r.vy;r.vy+=.055;ctx.fillStyle=r.color;ctx.beginPath();ctx.arc(r.x,r.y,2.5,0,Math.PI*2);ctx.fill();if(r.y<r.target||r.vy>0){burst(r.x,r.y);rockets.splice(i,1);}}
    for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.992;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,1.5+Math.random()*1.4,0,Math.PI*2);ctx.fill();if(p.life<=0)particles.splice(i,1);}
    ctx.globalAlpha=1;
    if(now-started<12000||particles.length||rockets.length)frameId=requestAnimationFrame(frame);else{ctx.clearRect(0,0,innerWidth,innerHeight);cancelAnimationFrame(frameId);}
  }
  ctx.clearRect(0,0,innerWidth,innerHeight);frameId=requestAnimationFrame(frame);
}
$("sound").addEventListener("click", async () => {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    [392,494,587,784].forEach((f,i)=>setTimeout(()=>{const o=audioContext.createOscillator(),g=audioContext.createGain();o.frequency.value=f;g.gain.value=.035;o.connect(g);g.connect(audioContext.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.35);o.stop(audioContext.currentTime+.36);},i*150));
    $("sound").textContent="♫ Play sound again";
  } catch { $("feedback").textContent="Audio is not supported in this browser."; }
});

function loadIncomingWish() {
  const params = new URLSearchParams(location.search);
  if (params.get("wish") !== "2027") return;
  const relation = params.get("relation");
  if (!["special","friend","family"].includes(relation)) return;
  current = {
    relation,
    name: (params.get("to") || "প্রিয় মানুষ").slice(0,32),
    sender: (params.get("from") || "RNASAKS").slice(0,32),
    senderPhone: normalizeBdPhone(params.get("reply") || "")
  };
  document.body.classList.add("incoming-wish");
  $("create").hidden = false;
  $("recipientName").value = current.name;
  $("senderName").value = current.sender;
  $("relation").value = relation;
  $("sharePhone").closest("label").hidden = true;
  $("senderPhone").closest("label").hidden = true;
  $("share").hidden = true;
  $("generate").hidden = true;
  $("feedback").textContent = "";
  $("toggleCreate").hidden = false;
  $("surpriseArea").hidden = false;
  $("wishCard").hidden = true;
  $("openGift").hidden = false;
  const sharedCustom = params.get("custom");
  if (sharedCustom) selectedWish = {bn:sharedCustom,en:sharedCustom};
  else { const choices=humanWishes[current.relation]; const choice=choices[Math.floor(Math.random()*choices.length)]; selectedWish={bn:choice.bn(current.name),en:choice.en(current.name)}; }
  updateCard();
  setTimeout(()=>$("surpriseArea").scrollIntoView({behavior:"smooth",block:"center"}),350);
}

const incomingParams = new URLSearchParams(location.search);
const incoming = incomingParams.get("wish") === "2027";
if (incoming) loadIncomingWish();
$("toggleCreate").addEventListener("click", () => {
  const open = $("create").hidden;
  $("create").hidden = !open;
  if (incoming && open) { document.body.classList.remove("incoming-wish"); $("create").classList.add("receiver-create-open"); }
  $("toggleCreate").setAttribute("aria-expanded", String(open));
  $("toggleCreate").textContent = open ? "× CLOSE CREATE WISH" : "＋ CREATE WISH";
  if (open) $("create").scrollIntoView({behavior:"smooth",block:"start"});
});
if (!incoming) $("create").hidden = true;
const heroCreateLink = document.querySelector(".scroll-link");
if (heroCreateLink) heroCreateLink.addEventListener("click", event => { event.preventDefault(); $("toggleCreate").click(); });
$("useCustomWish").addEventListener("change", () => { $("customWish").hidden = !$("useCustomWish").checked; });

