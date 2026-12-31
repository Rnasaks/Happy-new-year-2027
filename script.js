const $ = id => document.getElementById(id);

const messages = {
  friend: [
    "তোর প্রতিটি নতুন চেষ্টা সফল হোক। Keep learning, keep growing and keep shining! ✨",
    "নতুন বছর, নতুন adventure, আর আরও অনেক স্মৃতি। Here's to a brilliant year ahead!",
    "বন্ধুত্ব থাকুক আগের মতোই, আর স্বপ্নগুলো হোক আরও বড়। Happy New Year! 🤝"
  ],
  family: [
    "পরিবারের সবার জীবন ভরে উঠুক সুস্থতা, শান্তি আর ভালোবাসায়। Wishing us a beautiful year together. ❤️",
    "প্রতিটি সকাল নিয়ে আসুক নতুন আশা, প্রতিটি দিন হোক আনন্দময়। Stay blessed!",
    "তোমাদের ভালোবাসাই সবচেয়ে বড় strength. Happy New Year to my lovely family!"
  ],
  special: [
    "তোমার দিনগুলো হোক সুন্দর, স্বপ্নগুলো হোক সত্যি। Keep smiling and stay amazing. 🌟",
    "May this year bring you calm moments, big opportunities and countless reasons to smile.",
    "নতুন বছরে তোমার জন্য রইল অনেক শুভকামনা। Wishing you happiness, always. ❤️"
  ]
};

let messageIndex = 0;
let currentMessage = messages.friend[0];
let audioContext = null;
let soundOn = false;
let particleFrame = 0;

function getRelation() {
  return $("relation").value;
}

function createWish() {
  const relation = getRelation();
  const name = $("recipientName").value.trim() || "Someone Wonderful";
  const sender = $("senderName").value.trim() || "RNASAKS";
  currentMessage = messages[relation][messageIndex % messages[relation].length];

  $("previewName").innerHTML = "";
  const safeName = document.createTextNode(name);
  const line = document.createElement("span");
  line.textContent = ".";
  $("previewName").append(safeName, line);

  $("previewWish").textContent = currentMessage;
  $("previewFrom").textContent = "— With wishes, " + sender;
  $("feedback").textContent = "Your greeting is ready. এবার share করো!";

  $("preview").animate(
    [{transform:"translateY(8px)",opacity:.65},{transform:"translateY(0)",opacity:1}],
    {duration:420,easing:"ease-out"}
  );
  launchParticles();
}

$("generate").addEventListener("click", () => {
  messageIndex++;
  createWish();
});

$("relation").addEventListener("change", () => {
  messageIndex = 0;
  createWish();
});

function bdNumber(value) {
  let n = String(value || "").replace(/\D/g,"");
  if (n.startsWith("01") && n.length === 11) n = "88" + n;
  if (n.startsWith("1") && n.length === 10) n = "880" + n;
  return n;
}

$("share").addEventListener("click", () => {
  const number = bdNumber($("sharePhone").value);
  if (!/^8801[3-9]\d{8}$/.test(number)) {
    $("feedback").textContent = "একটি valid Bangladesh WhatsApp number দাও।";
    $("sharePhone").focus();
    return;
  }
  const recipient = $("recipientName").value.trim() || "বন্ধু";
  const sender = $("senderName").value.trim() || "RNASAKS";
  const relation = getRelation();
  const wish = messages[relation][messageIndex % messages[relation].length];
  const message = `✨ Happy New Year 2027, ${recipient}!\n\n${wish}\n\n— ${sender}\nCreated with RNASAKS`;
  window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  $("feedback").textContent = "WhatsApp message প্রস্তুত করা হয়েছে।";
});

function launchParticles() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = $("particles");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const palette = ["#f2c66d","#ff4b62","#77e4e0","#f4f6ff"];
  const dots = Array.from({length:70}, () => ({
    x: innerWidth * .5 + (Math.random()-.5)*180,
    y: innerHeight * .45,
    vx:(Math.random()-.5)*5,
    vy:-1-Math.random()*4,
    life:55+Math.random()*35,
    color:palette[Math.floor(Math.random()*palette.length)]
  }));
  function frame() {
    ctx.clearRect(0,0,innerWidth,innerHeight);
    dots.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .055; p.life--;
      ctx.globalAlpha = Math.max(0,p.life/90);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x,p.y,2.2,0,Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (dots.some(p => p.life > 0)) requestAnimationFrame(frame);
    else ctx.clearRect(0,0,innerWidth,innerHeight);
  }
  frame();
}

function tone(frequency, duration=.3) {
  if (!audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  osc.type = "sine";
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(.045,now+.04);
  gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  osc.connect(gain); gain.connect(audioContext.destination);
  osc.start(now); osc.stop(now+duration);
}

$("sound").addEventListener("click", async () => {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    soundOn = !soundOn;
    if (soundOn) {
      [392,494,587,784].forEach((f,i) => setTimeout(() => tone(f,.45),i*170));
      $("sound").textContent = "♫ Play sound again";
    } else {
      $("sound").textContent = "♫ Enable ambient sound";
    }
  } catch {
    $("feedback").textContent = "Audio is not supported in this browser.";
  }
});

createWish();
