
const $ = id => document.getElementById(id);
const c = $('c');
const x = c.getContext('2d');

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const text = {
  gf: [
    'তোমার প্রতিটি দিন আনন্দে ভরে উঠুক। May your smile shine brighter every day. ❤️',
    'নতুন বছরে তোমার সব স্বপ্ন পূরণ হোক। Wishing you endless happiness and success. 🌹',
    'নতুন বছর, নতুন স্বপ্ন, আর অনেক সুন্দর মুহূর্ত। Happy New Year 2027! 💕'
  ],

  family: [
    'পরিবারের সবার জীবন সুখ, শান্তি ও সুস্বাস্থ্যে ভরে উঠুক। May our family stay happy and blessed. ❤️',
    'প্রতিটি সকাল নিয়ে আসুক নতুন আশা, প্রতিটি দিন হোক আনন্দময়। Wishing you all the best! 🏡',
    'তোমাদের ভালোবাসাই আমার সবচেয়ে বড় পাওয়া। Happy New Year to my lovely family! 🙏'
  ],

  dost: [
    'তোর বন্ধুত্ব আমার জীবনের অন্যতম সুন্দর উপহার। May you achieve everything you dream of! 🤝',
    'নতুন বছর, নতুন গল্প, নতুন স্মৃতি। আমাদের বন্ধুত্ব থাকুক চিরকাল। Happy New Year! 🎉',
    'তোর প্রতিটি স্বপ্ন পূরণ হোক। Keep shining and keep smiling, my friend! 🌟'
  ]
};

const defaults = {
  family: 'প্রিয় পরিবার ❤️',
  dost: 'প্রিয় বন্ধু ❤️',
  gf: 'Special Someone ❤️'
};

let turn = 0;
let bits = [];
let running = false;
let audio;
let timer;
let step = 0;
let opened = false;

// CANVAS
function size() {
  c.width = window.innerWidth;
  c.height = window.innerHeight;
}

addEventListener('resize', size);
size();

const cols = ['#ffd36b', '#ff2b47', '#fff4d6', '#ffae00'];

function add(px, py, vx, vy, l) {
  bits.push({
    x: px,
    y: py,
    vx,
    vy,
    l,
    max: l,
    col: cols[bits.length % 4]
  });

  if (!running) {
    running = true;
    draw();
  }
}

function burst() {
  const px = Math.random() * c.width;
  const py = Math.random() * c.height * 0.5;

  for (let i = 0; i < 50; i++) {
    const a = i / 50 * 6.283;
    const s = 1 + Math.random() * 3;

    add(
      px,
      py,
      Math.cos(a) * s,
      Math.sin(a) * s,
      80
    );
  }
}

function draw() {
  x.clearRect(0, 0, c.width, c.height);

  bits = bits.filter(b => b.l-- > 0);

  for (const b of bits) {
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.035;

    x.globalAlpha = b.l / b.max;
    x.fillStyle = b.col;
    x.beginPath();
    x.arc(b.x, b.y, 2.5, 0, 6.283);
    x.fill();
  }

  x.globalAlpha = 1;

  if (bits.length) {
    requestAnimationFrame(draw);
  } else {
    running = false;
  }
}

// BACKGROUND MUSIC
const tune = [
  784, 0, 988, 1175, 0, 988,
  880, 0, 1047, 1319, 0, 1047,
  988, 0, 1175, 1568, 1319, 1175
];

function note(f, len, type, vol) {
  if (!audio) return;

  const o = audio.createOscillator();
  const a = audio.createGain();
  const t = audio.currentTime;

  o.type = type;
  o.frequency.value = f;

  a.gain.setValueAtTime(0.001, t);
  a.gain.linearRampToValueAtTime(vol, t + 0.03);
  a.gain.exponentialRampToValueAtTime(0.001, t + len);

  o.connect(a);
  a.connect(audio.destination);

  o.start(t);
  o.stop(t + len);
}

function tick() {
  const f = tune[step % tune.length];

  if (f) {
    note(f, 1.2, 'sine', 0.14);
    note(f * 2, 0.5, 'sine', 0.04);
  }

  if (step % 3 === 0) {
    note(
      [196, 165, 131, 147][Math.floor(step / 3) % 4],
      0.9,
      'triangle',
      0.18
    );
  }

  step++;
}

function play() {
  try {
    audio = audio || new (
      window.AudioContext || window.webkitAudioContext
    )();

    audio.resume();
  } catch (e) {
    return;
  }

  if (!timer) {
    step = 0;
    tick();
    timer = setInterval(tick, 330);
    $('snd').textContent = '🔇 Stop Music';
  }
}

function stop() {
  clearInterval(timer);
  timer = null;
  $('snd').textContent = '🎵 Play Music';
}

// PERSONALIZED WISH
function fill() {
  const rel = $('rel').value;

  $('who').textContent =
    $('name').value.trim() || defaults[rel];

  $('wish').textContent =
    text[rel][turn % text[rel].length];
}

let currentSender = '';

function open() {
  if (opened) turn++;

  opened = true;

  fill();

  if (!$('from').textContent) {
    $('from').textContent = 'With love, RNASAKS ❤️';
  }

  play();

  document.body.classList.remove('open');
  void document.body.offsetWidth;
  document.body.classList.add('open');

  setTimeout(() => {
    $('card').scrollIntoView({
      behavior: calm ? 'auto' : 'smooth',
      block: 'center'
    });
  }, 1500);

  if (!calm) {
    for (let i = 0; i < 8; i++) {
      setTimeout(burst, 500 + i * 350);
    }
  }
}

$('go').onclick = $('box').onclick = open;

$('name').onkeydown = e => {
  if (e.key === 'Enter') open();
};

$('name').oninput = $('rel').onchange = fill;

$('snd').onclick = () => {
  timer ? stop() : play();
};

// BANGLADESH WHATSAPP NUMBER
const intl = value => {
  let p = String(value || '').replace(/\D/g, '');

  if (p.startsWith('00880')) {
    p = p.slice(2);
  }

  if (p.startsWith('01') && p.length === 11) {
    return '88' + p;
  }

  if (p.startsWith('1') && p.length === 10) {
    return '880' + p;
  }

  if (p.startsWith('8801') && p.length === 13) {
    return p;
  }

  return p;
};

const validBD = number =>
  /^8801[3-9]\d{8}$/.test(number);

const waUrl = (num, msg) => {
  const base = /Android|iPhone|iPad/i.test(navigator.userAgent)
    ? 'https://wa.me/'
    : 'https://web.whatsapp.com/send?phone=';

  return base + num + '?text=' + encodeURIComponent(msg);
};

// RECEIVER NUMBER FIELD
const link = new URLSearchParams(location.hash.slice(1));

const friend = document.createElement('input');

friend.id = 'friend';
friend.inputMode = 'numeric';
friend.maxLength = 15;
friend.placeholder = 'যার কাছে পাঠাবে তার WhatsApp Number';
friend.setAttribute('aria-label', friend.placeholder);

$('phone').after(friend);

$('phone').placeholder = 'তোমার WhatsApp Number';

// WHATSAPP REPLY
$('send').onclick = e => {
  const num = intl(link.get('p') || '');

  if (!validBD(num)) {
    e.preventDefault();
    alert('এই invitation link-এ সঠিক বাংলাদেশি WhatsApp number নেই।');
    return;
  }

  const reply = $('reply').value.trim() ||
    'তোমাকেও Happy New Year 2027! 🎉';

  $('send').href = waUrl(num, reply);
};

// SEND INVITATION
$('invite').onclick = e => {
  const n = $('name').value.trim();
  const me = $('me').value.trim();

  const p = intl($('phone').value);
  const to = intl(friend.value);

  let problem = '';

  if (
    location.protocol === 'file:' ||
    ['127.0.0.1', 'localhost'].includes(location.hostname)
  ) {
    problem = 'প্রথমে Live website খুলে চেষ্টা করো।';
  } else if (!n || !me) {
    problem = 'তোমার নাম ও বন্ধুর নাম লিখো।';
  } else if (!validBD(p) || !validBD(to)) {
    problem = 'দুটি সঠিক বাংলাদেশি WhatsApp number লিখো।';
  }

  $('note').textContent = problem;

  if (problem) {
    e.preventDefault();
    return;
  }

  const url =
    location.origin +
    location.pathname +
    '#' +
    new URLSearchParams({
      n,
      r: $('rel').value,
      f: me,
      p
    });

  const message =
    '🎁 Happy New Year 2027, ' + n + '!\n\n' +
    text[$('rel').value].join('\n\n') +
    '\n\n— With love, ' + me +
    '\n\nতোমার জন্য একটি special surprise! ✨\n' +
    url;

  $('invite').href = waUrl(to, message);
};

// SCREEN NAVIGATION
const home = document.querySelector('main');

function screen(money) {
  home.hidden = money;
  $('money').hidden = !money;
  window.scrollTo(0, 0);
}

$('toMoney').onclick = () => screen(true);
$('back').onclick = () => screen(false);

// QR IMAGE UPLOAD
$('file').onchange = () => {
  const f = $('file').files[0];

  if (!f) return;

  if (!f.type.startsWith('image/')) {
    alert('Please select a valid image.');
    return;
  }

  if (f.size > 5 * 1024 * 1024) {
    alert('Image must be smaller than 5 MB.');
    return;
  }

  const r = new FileReader();

  r.onload = () => {
    $('qr').src = r.result;
    $('qr').hidden = false;
  };

  r.readAsDataURL(f);
};

// LOAD INVITATION LINK
function fromLink() {
  if (link.get('n')) {
    $('name').value = link.get('n').slice(0, 30);

    if (text[link.get('r')]) {
      $('rel').value = link.get('r');
    }

    if (link.get('f')) {
      currentSender = link.get('f').slice(0, 30);

      $('from').textContent =
        'With love, ' + currentSender + ' ❤️';
    }

    $('pick').hidden = true;
    $('make').hidden = true;
    $('answer').hidden = false;
  }

  fill();
}

addEventListener('hashchange', () => location.reload());

fromLink();

// SPECIAL GIFT
$('cave').onclick = () => {
  $('cave').classList.add('open');

  $('cave').firstElementChild.textContent =
    '🎁 ✨ 💎\nA Special Surprise! ❤️';

  $('treasure').hidden = false;

  if (!calm) {
    for (let i = 0; i < 5; i++) {
      setTimeout(burst, 600 + i * 300);
    }
  }
};

// BDT GIFT AMOUNTS
$('amounts').onclick = e => {
  if (e.target.dataset.a) {
    $('amt').value = e.target.dataset.a;
  }
};

// SHARE GIFT MESSAGE
$('shagun').onclick = e => {
  const amount = $('amt').value.replace(/\D/g, '');
  const num = intl(link.get('p') || '');

  if (!amount || Number(amount) > 1000000) {
    e.preventDefault();
    alert('একটি সঠিক Gift Amount লিখো।');
    $('amt').focus();
    return;
  }

  if (!validBD(num)) {
    e.preventDefault();
    alert('এই gift link-এ WhatsApp number পাওয়া যায়নি।');
    return;
  }

  const message =
    '🎁 Happy New Year 2027! ❤️\n\n' +
    'তোমার জন্য একটি ছোট্ট উপহার: ৳' + amount +
    '\n\nMay your new year be filled with happiness, ' +
    'success and beautiful memories! ✨\n\n' +
    '— RNASAKS | Apurbo Sarker';

  $('shagun').href = waUrl(num, message);
};
