const $=id=>document.getElementById(id),c=$('c'),x=c.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const text={
  gf:['Tumhare saath har din khaas lagta hai. Naya saal tumhari muskaan jitna pyaara ho. ❤️','Is saal ki meri sabse pyaari wish: tum hamesha khush raho. 🌹','Nayi tareekh, naya saal, aur dil mein wahi pyaar. Happy New Year! 💕'],
  family:['Aap hain to ghar mein har din tyohaar hai. Naye saal mein sabki sehat achhi rahe aur hum sab saath rahein. ❤️','Ghar ka har kona hansi se goonje, har subah sukoon laaye aur har sapna poora ho. 🏡','Aapka aashirwad aur pyaar hi hamari sabse badi daulat hai. Yeh saal aapko dher saari khushiyan de. 🙏'],
  dost:['Teri dosti mere saal ka sabse accha gift hai. Khoob masti aur dher saari kamyabi ho, yaar! 🤝','Naya saal, wahi purani dosti, aur bahut saari nayi yaadein. Party pakki samjhoon? 🎉','Tere har sapne ko pankh milein aur har din hansne ki koi wajah. Chamakta reh, dost! 🌟']
};
let turn=0;
let bits=[],running=false,audio,timer,step=0;
function size(){c.width=innerWidth;c.height=innerHeight}
addEventListener('resize',size);size();
const cols=['#ffd36b','#ff2b47','#fff4d6','#ffae00'];
function add(px,py,vx,vy,l){bits.push({x:px,y:py,vx,vy,l,max:l,col:cols[bits.length%4]});if(!running){running=true;draw()}}
function burst(){
  const px=Math.random()*c.width,py=Math.random()*c.height*.5;
  for(let i=0;i<50;i++){const a=i/50*6.283,s=1+Math.random()*3;add(px,py,Math.cos(a)*s,Math.sin(a)*s,80)}
}
function draw(){
  x.clearRect(0,0,c.width,c.height);
  bits=bits.filter(b=>b.l-->0);
  for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.035;x.globalAlpha=b.l/b.max;x.fillStyle=b.col;x.beginPath();x.arc(b.x,b.y,2.5,0,6.283);x.fill()}
  if(bits.length)requestAnimationFrame(draw);else running=false;
}
const tune=[784,0,988,1175,0,988,880,0,1047,1319,0,1047,988,0,1175,1568,1319,1175];
function note(f,len,type,vol){
  const o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime;
  o.type=type;o.frequency.value=f;
  a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(vol,t+.03);a.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(a);a.connect(audio.destination);o.start(t);o.stop(t+len);
}
function tick(){
  const f=tune[step%tune.length];
  if(f){note(f,1.2,'sine',.14);note(f*2,.5,'sine',.04)}
  if(step%3===0)note([196,165,131,147][Math.floor(step/3)%4],.9,'triangle',.18);
  step++;
}
function play(){
  try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch(e){return}
  if(!timer){step=0;tick();timer=setInterval(tick,330);$('snd').textContent='Music band karo'}
}
function stop(){clearInterval(timer);timer=0;$('snd').textContent='Music chalao'}
function fill(){
  $('who').textContent=$('name').value.trim()||{family:'Pyaare Parivaar',dost:'Mere Dost',gf:'Meri Jaan'}[$('rel').value];
  $('wish').textContent=text[$('rel').value].join('\n\n');
}
let opened=false;
function open(){
  if(opened)turn++;
  opened=true;
  fill();play();
  document.body.classList.remove('open');
  void document.body.offsetWidth;
  document.body.classList.add('open');
  setTimeout(()=>$('card').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'}),1500);
  if(!calm)for(let i=0;i<8;i++)setTimeout(burst,500+i*350);
}
$('go').onclick=$('box').onclick=open;
$('name').onkeydown=e=>{if(e.key==='Enter')open()};
$('name').oninput=$('rel').onchange=fill;
$('snd').onclick=()=>timer?stop():play();
const link=new URLSearchParams(location.hash.slice(1));
const friend=document.createElement('input');
friend.id='friend';
friend.inputMode='numeric';
friend.maxLength=15;
friend.placeholder='Jisko bhejna hai uska number';
friend.setAttribute('aria-label',friend.placeholder);
$('phone').after(friend);
$('phone').placeholder='Aapka number (reply yahan aayega)';

const intl=v=>{const p=v.replace(/\D/g,'').replace(/^0+/,'');return p.length===10?'91'+p:p};
const waUrl=(num,msg)=>/Android|iPhone|iPad/i.test(navigator.userAgent)
  ?'https://wa.me/'+num+'?text='+encodeURIComponent(msg)
  :'https://web.whatsapp.com/send?phone='+num+'&text='+encodeURIComponent(msg);

$('send').onclick=e=>{
  const num=intl(link.get('p')||'');
  if(num.length<11){e.preventDefault();alert('Is link mein number nahi hai. Naya link mangwao.');return}
  $('send').href=waUrl(num,$('reply').value.trim()||'Aapko bhi Happy New Year 2027! 🎉');
};

$('invite').onclick=e=>{
  const n=$('name').value.trim(),me=$('me').value.trim();
  const p=intl($('phone').value),to=intl(friend.value);
  let problem='';
  if(location.protocol==='file:'||['127.0.0.1','localhost'].includes(location.hostname))problem='Live website kholo.';
  else if(!n||!me)problem='Unka naam aur apna naam likho.';
  else if(p.length<11||to.length<11)problem='Dono WhatsApp number sahi likho.';
  $('note').textContent=problem;
  if(problem){e.preventDefault();return}
  const url=location.origin+location.pathname+'#'+new URLSearchParams({n,r:$('rel').value,f:me,p});
  $('invite').href=waUrl(to,'🎁 Happy New Year 2027, '+n+'!\n\n'+text[$('rel').value].join('\n\n')+'\n\n— '+me+'\n\nTumhare liye ek gift box hai:\n'+url);
};
const home=document.querySelector('main');
function screen(money){home.hidden=money;$('money').hidden=!money;scrollTo(0,0)}
$('toMoney').onclick=()=>screen(true);
$('back').onclick=()=>screen(false);
$('file').onchange=()=>{
  const f=$('file').files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{$('qr').src=r.result;$('qr').hidden=false};
  r.readAsDataURL(f);
};
function fromLink(){
  if(link.get('n')){
    $('name').value=link.get('n').slice(0,30);
    if(text[link.get('r')])$('rel').value=link.get('r');
    if(link.get('f'))$('from').textContent='Pyaar ke saath, '+link.get('f').slice(0,30);
    $('pick').hidden=true;$('make').hidden=true;$('answer').hidden=false;
  }
  fill();
}
addEventListener('hashchange',()=>location.reload());
fromLink();
$('cave').onclick=()=>{
  $('cave').classList.add('open');
  $('cave').firstElementChild.textContent='💎👑\n🪙💰🪙';
  $('treasure').hidden=false;
  if(!calm)for(let i=0;i<5;i++)setTimeout(burst,600+i*300);
};
$('amounts').onclick=e=>{if(e.target.dataset.a)$('amt').value=e.target.dataset.a};
$('shagun').onclick=e=>{
  const a=$('amt').value.replace(/\D/g,'');
  if(!a){e.preventDefault();$('amt').focus();return}
  $('shagun').href='https://wa.me/'+(link.get('p')||'').replace(/\D/g,'')+'?text='+encodeURIComponent('🎁 Happy New Year 2027! 🪔\n\nNaye saal ki khushi mein ₹'+a+' ka shagun. Yeh saal aapke ghar sukh, sehat aur dher saari barkat laaye. ✨');
};
$('gifts').onclick=e=>{
  const g=e.target.dataset.g;if(!g)return;
  const big=document.createElement('strong'),line=document.createElement('p');
  big.textContent=g;line.textContent=e.target.dataset.m;
  $('surprise').replaceChildren(big,line);
  if(!calm)burst();
};
function makeQR(){
  const id=$('upi').value.trim(),a=$('amt').value.replace(/\D/g,''),box=$('made');
  box.textContent='';box.hidden=true;
  if(!/^[\w.-]+@[\w.-]+$/.test(id)||!+a||!window.QRCode)return;
  box.hidden=false;
  new QRCode(box,{text:'upi://pay?pa='+encodeURIComponent(id)+'&am='+a+'&cu=INR',width:200,height:200});
  const t=document.createElement('p');t.textContent='₹'+a+' · '+id;box.append(t);
}
$('upi').oninput=$('amt').oninput=makeQR;
$('amounts').addEventListener('click',makeQR);
