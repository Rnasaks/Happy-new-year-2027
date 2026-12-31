/* RNASAKS New Year FX: receiver.js er porey load korun */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const COLORS = ["#f2c66d", "#ff4b62", "#77e4e0", "#fff3d6"];
  const TARGET = new Date(2027, 0, 1).getTime();
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

  const style = document.createElement("style");
  style.textContent = `
  #nyfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50}
  #nyCount{margin:0 auto 20px;text-align:center;font:700 1.5rem 'Hind Siliguri',sans-serif;
    color:#f2c66d;text-shadow:0 0 18px #f2c66d88;font-variant-numeric:tabular-nums}
  @media (prefers-reduced-motion:no-preference){
    #openGift{animation:nyFloat 3s ease-in-out infinite}
    @keyframes nyFloat{50%{translate:0 -12px;rotate:2deg;filter:drop-shadow(0 18px 24px #f2c66d66)}}
    #wishCard:not([hidden]){animation:nyReveal 1s cubic-bezier(.2,.9,.25,1.2) both}
    @keyframes nyReveal{from{opacity:0;transform:perspective(900px) rotateX(-55deg) scale(.85)}}
    #cardTitle{background:linear-gradient(100deg,#f2c66d 30%,#fff 45%,#ff4b62 55%,#f2c66d 70%);
      background-size:250% 100%;-webkit-background-clip:text;background-clip:text;
      color:transparent;animation:nyShine 4s linear infinite}
    @keyframes nyShine{from{background-position:100% 0}to{background-position:-150% 0}}
  }`;
  document.head.appendChild(style);

  /* Countdown */
  const count = document.createElement("p");
  count.id = "nyCount";
  const area = $("surpriseArea");
  (area && !area.hidden ? area : $("create") || document.body).prepend(count);

  let celebrated = Date.now() >= TARGET;
  function tick() {
    const en = document.documentElement.lang === "en";
    const left = Math.max(0, Math.ceil((TARGET - Date.now()) / 1000));
    const num = n => en ? String(n).padStart(2, "0")
      : n.toLocaleString("bn-BD", { minimumIntegerDigits: 2, useGrouping: false });
    if (left) {
      const t = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map(num).join(" : ");
      count.textContent = (en ? "2027 arrives in " : "২০২৭ আসতে বাকি ") + t;
    } else {
      count.textContent = en ? "🎉 2027 is here!" : "🎉 ২০২৭ এসে গেছে!";
      if (!celebrated) { celebrated = true; grandShow(); }
    }
  }
  tick();
  setInterval(tick, 1000);

  if (still) return;

  /* Canvas */
  const canvas = document.createElement("canvas");
  canvas.id = "nyfx";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let W, H;
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener("resize", resize);
  resize();

  let sparks = [];
  const stars = Array.from({ length: 45 }, () => ({ x: rand(0, 1), y: rand(0, 1), r: rand(.6, 1.8), s: rand(.01, .035), p: rand(0, 6) }));
  const newLantern = start => ({ x: rand(0, 1), y: start ? rand(.2, 1.2) : 1.15, size: rand(9, 20), speed: rand(.025, .055), p: rand(0, 6) });
  const lanterns = Array.from({ length: 6 }, () => newLantern(true));

  function spark(x, y, vx, vy, life, color, extra) {
    if (sparks.length < 1400) sparks.push({ x, y, vx, vy, life, max: life, color, ...extra });
  }
  function burst(x, y, n = 70) {
    const color = pick();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = i % 3 ? rand(2.5, 5) : rand(1, 2.5);
      spark(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(45, 80), color);
    }
  }

  /* Particle diye "2027" lekha */
  function write2027() {
    const off = document.createElement("canvas");
    off.width = Math.min(W, 600); off.height = 200;
    const o = off.getContext("2d");
    o.font = `800 ${off.width * .34}px Inter, sans-serif`;
    o.textAlign = "center"; o.textBaseline = "middle";
    o.fillText("2027", off.width / 2, 100);
    const data = o.getImageData(0, 0, off.width, 200).data;
    for (let y = 0; y < 200; y += 6)
      for (let x = 0; x < off.width; x += 6)
        if (data[(y * off.width + x) * 4 + 3] > 128)
          spark(W / 2, H * .75, 0, 0, rand(190, 230), pick(),
            { tx: (W - off.width) / 2 + x, ty: H * .22 - 100 + y });
  }

  function grandShow() {
    if (still) return;
    write2027();
    for (let i = 0; i < 12; i++)
      setTimeout(() => burst(rand(W * .1, W * .9), rand(H * .1, H * .55), 90), i * 280);
  }

  $("openGift")?.addEventListener("click", () => setTimeout(grandShow, 600), { once: true });

  addEventListener("pointerdown", e => {
    if (!e.target.closest("button,a,textarea,input,label")) burst(e.clientX, e.clientY, 45);
  });
  addEventListener("pointermove", e => {
    spark(e.clientX, e.clientY, rand(-.8, .8), rand(-.5, 1.2), rand(20, 35), pick());
  }, { passive: true });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 16.67, 3);
    last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    for (const s of stars) {
      ctx.globalAlpha = .2 + .5 * Math.abs(Math.sin(now * s.s * .06 + s.p));
      ctx.fillStyle = "#fff3d6";
      ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 7); ctx.fill();
    }

    /* Fanush (sky lantern) */
    lanterns.forEach((l, i) => {
      l.y -= l.speed * dt / 60;
      if (l.y < -.1) lanterns[i] = newLantern(false);
      const x = l.x * W + Math.sin(now / 1200 + l.p) * 18, y = l.y * H, s = l.size;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, s * 3);
      glow.addColorStop(0, "#ff9d3c66"); glow.addColorStop(1, "#ff9d3c00");
      ctx.globalAlpha = 1; ctx.fillStyle = glow;
      ctx.fillRect(x - s * 3, y - s * 3, s * 6, s * 6);
      ctx.globalAlpha = .65; ctx.fillStyle = "#ffb454";
      ctx.beginPath();
      ctx.moveTo(x - s * .45, y + s * .7);
      ctx.bezierCurveTo(x - s, y - s, x + s, y - s, x + s * .45, y + s * .7);
      ctx.fill();
    });

    sparks = sparks.filter(p => (p.life -= dt) > 0);
    for (const p of sparks) {
      if (p.tx !== undefined && p.life > 60) {
        const k = 1 - Math.pow(.93, dt);
        p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k;
      } else {
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += .04 * dt; p.vx *= Math.pow(.98, dt);
      }
      ctx.globalAlpha = Math.min(1, p.life / Math.min(p.max, 60));
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();