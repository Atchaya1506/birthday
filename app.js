/* ===================== BIRTHDAY app.js ===================== */

// ── Navigation ────────────────────────────────────────────────
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id==='page4') buildHeart();
}
document.querySelectorAll('.nav-btn').forEach(b=>{
  b.addEventListener('click',()=>{ if(b.dataset.page) showPage(b.dataset.page); });
});

/* ── INBUILT PHOTOS (replace src with your own image paths) ── */
const PHOTOS = [
  {src:'img1.jpeg',caption:'💖 Beautiful Memories'},
  {src:'img2.jpeg',caption:'✨ Golden Moments'},
  {src:'img3.jpeg',caption:'🌸 Lovely Times'},
  {src:'img4.jpeg',caption:'🎉 Pure Joy'},
  {src:'img5.jpeg',caption:'💕 Sweet Smiles'},
  {src:'img6.jpeg',caption:'🌟 Shining Star'},
  {src:'img7.jpeg',caption:'🦋 Free Spirit'},
  {src:'img8.jpeg',caption:'🌈 Colorful Days'},
  {src:'img9.jpeg',caption:'💫 Magic Moments'},
  {src:'img 10.png',caption:'🎊 Endless Happiness'},
  {src:'img11.jpeg',caption:'💝 Pure Love'},
  {src:'img12.jpeg',caption:'🌺 Beautiful Soul'},
];

/* =====================================================
   PAGE 1 — MATRIX RAIN + COUNTDOWN
===================================================== */
(function initP1(){
  const cvs=document.getElementById('matrixCanvas');
  const ctx=cvs.getContext('2d');
  const COL=16;
  let drops=[], W, H;

  function resize(){
    W=cvs.width=innerWidth; H=cvs.height=innerHeight;
    const cols=Math.floor(W/COL);
    drops=Array.from({length:cols},()=>Math.floor(Math.random()*-80));
  }
  resize(); addEventListener('resize',resize);

  const CHARS='HAPPYBIRTHDAYLOVE♥★✿01アイウABCDEFGHIJKLMN@#$%';
  function matrix(){
    // Fade overlay — lighter = longer trail
    ctx.fillStyle='rgba(6,0,16,0.13)';
    ctx.fillRect(0,0,W,H);
    drops.forEach((y,i)=>{
      const px=i*COL, py=y*COL;
      // Lead char — bright white-pink
      ctx.font='bold 14px "Courier New",monospace';
      ctx.fillStyle='#ffe0f0';
      ctx.fillText(CHARS[Math.floor(Math.random()*CHARS.length)],px,py);
      // One step above — hot pink
      if(y>1){
        ctx.fillStyle='#ff2d78';
        ctx.font='13px "Courier New",monospace';
        ctx.fillText(CHARS[Math.floor(Math.random()*CHARS.length)],px,py-COL);
      }
      // Two steps above — dimmer magenta
      if(y>2&&Math.random()>.4){
        ctx.fillStyle='rgba(233,30,140,0.55)';
        ctx.font='12px "Courier New",monospace';
        ctx.fillText(CHARS[Math.floor(Math.random()*CHARS.length)],px,py-COL*2);
      }
      // Reset drop
      if(py>H && Math.random()>.975) drops[i]=Math.floor(Math.random()*-30);
      else drops[i]++;
    });
  }
  setInterval(matrix,42);

  // Countdown
  const numEl=document.getElementById('countdownNum');
  const wrapEl=document.getElementById('countdownWrap');
  const msgEl=document.getElementById('welcomeMsg');
  let count=3;
  numEl.style.transition='opacity .35s,transform .35s';

  function tick(){
    numEl.style.opacity='0'; numEl.style.transform='scale(1.7)';
    setTimeout(()=>{
      count--;
      if(count>0){
        numEl.textContent=count;
        numEl.style.opacity='1'; numEl.style.transform='scale(1)';
        setTimeout(tick,950);
      } else {
        wrapEl.style.display='none';
        msgEl.classList.remove('hidden');
        launchConfetti();
        setTimeout(()=>showPage('page2'),5000);
      }
    },380);
  }
  setTimeout(tick,950);
  document.getElementById('enterBtn').onclick=()=>showPage('page2');
})();

function launchConfetti(){
  const box=document.getElementById('cfBox');
  const cols=['#ff2d78','#e91e8c','#ff6ec7','#fff','#ffeb3b','#c200fb','#ff9de2'];
  for(let i=0;i<150;i++){
    const el=document.createElement('div');
    el.className='cf';
    const s=5+Math.random()*10;
    el.style.cssText=`left:${Math.random()*100}%;top:-14px;
      background:${cols[Math.floor(Math.random()*cols.length)]};
      width:${s}px;height:${s}px;
      border-radius:${Math.random()>.5?'50%':'2px'};
      animation-duration:${2+Math.random()*3}s;
      animation-delay:${Math.random()*2}s`;
    box.appendChild(el);
    el.addEventListener('animationend',()=>el.remove());
  }
}

/* =====================================================
   PAGE 2 — BOOK WITH TWO-SIDED PAGE FLIP
===================================================== */
(function initBook(){
  // Build page items
  const pages=[
    {type:'cover'},
    ...PHOTOS.map((p,i)=>({type:'photo',photo:p,num:i+1})),
    {type:'secret'}
  ]; // 14 items total

  // Build spreads (pairs of pages shown side by side)
  // spread[0] = [pages[0], pages[1]], spread[1] = [pages[2], pages[3]] ...
  const spreads=[];
  for(let i=0;i<pages.length;i+=2){
    spreads.push([pages[i]||null, pages[i+1]||null]);
  }

  let sIdx=0, flipping=false;

  const bLeft  =document.getElementById('bLeft');
  const bUnder =document.getElementById('bUnder');
  const bCard  =document.getElementById('bFlipCard');
  const bFront =document.getElementById('bFront');
  const bBack  =document.getElementById('bBack');
  const pgNum  =document.getElementById('pageNum');
  const prevBtn=document.getElementById('prevPage');
  const nextBtn=document.getElementById('nextPage');

  function html(pg){
    if(!pg) return '<div class="bp-decor"><span>📖</span></div>';
    if(pg.type==='cover') return `<div class="bp-cover">
      <div class="cov-icon">🎂</div>
      <h2>Our Story<br/>in Pictures</h2>
      <p>Flip through our beautiful memories ✨</p></div>`;
    if(pg.type==='photo') return `<div class="bp-photo">
      <img src="${pg.photo.src}" alt="Memory ${pg.num}" loading="lazy"/></div>`;
    if(pg.type==='secret') return `<div class="bp-secret">
      <div class="s-icon"></div>
      <h3>Secret Message</h3>
      <p>From the very first day I knew you, my world became brighter and full of meaning.
      You are someone I treasure deeply. Today, on your special day — you are truly loved. 💖</p>
      <p>May every dream come true & every day bring joy as pure as your beautiful soul. 🌟</p>
      <div class="sign">— With all my heart ❤️</div></div>`;
    return '';
  }

  function render(){
    const [lp,rp]=spreads[sIdx];
    bLeft.innerHTML=html(lp);
    bFront.innerHTML=html(rp);
    bUnder.innerHTML='';
    bBack.innerHTML='';
    pgNum.textContent=`${sIdx+1} / ${spreads.length}`;
    prevBtn.disabled=sIdx===0;
    nextBtn.disabled=sIdx===spreads.length-1;
  }

  function goNext(){
    if(flipping||sIdx>=spreads.length-1) return;
    flipping=true; prevBtn.disabled=true; nextBtn.disabled=true;
    const [nl,nr]=spreads[sIdx+1];
    // Flip back = next LEFT page; Under = next RIGHT page
    bBack.innerHTML=html(nl);
    bUnder.innerHTML=html(nr);
    // Trigger 3D flip
    bCard.classList.add('flipping');
    setTimeout(()=>{
      sIdx++;
      // Reset without animation
      bCard.style.transition='none';
      bCard.classList.remove('flipping');
      void bCard.offsetWidth; // reflow
      bCard.style.transition='';
      render();
      flipping=false;
    },880);
  }

  function goPrev(){
    if(flipping||sIdx<=0) return;
    flipping=true; prevBtn.disabled=true; nextBtn.disabled=true;
    sIdx--;
    // Quick fade-in on back navigation
    bLeft.style.opacity='0'; bFront.style.opacity='0';
    render();
    requestAnimationFrame(()=>{
      bLeft.style.transition='opacity .4s'; bFront.style.transition='opacity .4s';
      bLeft.style.opacity='1'; bFront.style.opacity='1';
      setTimeout(()=>{
        bLeft.style.transition=''; bFront.style.transition='';
        flipping=false;
      },420);
    });
  }

  nextBtn.onclick=goNext; prevBtn.onclick=goPrev;
  document.addEventListener('keydown',e=>{
    if(!document.getElementById('page2').classList.contains('active')) return;
    if(e.key==='ArrowRight') goNext();
    if(e.key==='ArrowLeft')  goPrev();
  });
  render();
})();

/* =====================================================
   PAGE 3 — SPECIAL MESSAGE
===================================================== */
// The special message is statically defined in index.html

/* =====================================================
   PAGE 4 — HEART COLLAGE (parametric)
===================================================== */
function buildHeart(){
  const wrap=document.getElementById('heartWrap');
  wrap.innerHTML='';
  const W=wrap.offsetWidth||520, H=wrap.offsetHeight||500;
  const cx=W*.5, cy=H*.46, sx=W*.036, sy=H*.036;
  const n=PHOTOS.length;

  // Pink glow backdrop
  const glow=document.createElement('div');
  glow.style.cssText=`position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);
    width:85%;height:80%;border-radius:50%;pointer-events:none;z-index:0;
    background:radial-gradient(ellipse,rgba(255,45,120,.2) 0%,transparent 70%)`;
  wrap.appendChild(glow);

  PHOTOS.forEach((ph,i)=>{
    const t=(i/n)*2*Math.PI - Math.PI/2;
    const x=cx+sx*16*Math.pow(Math.sin(t),3);
    const y=cy-sy*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
    const size=78+Math.random()*24;
    const rot=-14+Math.random()*28;
    const img=document.createElement('img');
    img.className='h-photo';
    img.src=ph.src; img.title=ph.caption; img.loading='lazy';
    img.style.cssText=`width:${size}px;height:${size}px;
      left:${x-size/2}px;top:${y-size/2}px;
      transform:rotate(${rot}deg);
      animation-delay:${i*.07}s;z-index:${3+i%4}`;
    wrap.appendChild(img);
  });

  // Sparkle decorations
  ['💖','✨','💕','🌟','💗','⭐'].forEach((em,i)=>{
    const d=document.createElement('div');
    d.className='h-deco'; d.textContent=em;
    d.style.cssText=`left:${5+Math.random()*88}%;top:${5+Math.random()*88}%;
      font-size:${13+Math.random()*13}px;animation-delay:${i*.35}s;
      animation-duration:${2+Math.random()*2}s`;
    wrap.appendChild(d);
  });
}

/* =====================================================
   PAGE 4 — TWINKLING STARS
===================================================== */
(function initStars(){
  const c=document.getElementById('starCanvas');
  const cx=c.getContext('2d');
  let stars=[];
  function resize(){
    c.width=innerWidth; c.height=innerHeight;
    stars=Array.from({length:200},()=>({
      x:Math.random()*c.width, y:Math.random()*c.height,
      r:Math.random()*1.8+.3, tw:Math.random()*Math.PI*2,
      sp:.012+Math.random()*.028
    }));
  }
  resize(); addEventListener('resize',resize);
  function draw(){
    cx.clearRect(0,0,c.width,c.height);
    stars.forEach(s=>{
      s.tw+=s.sp;
      cx.beginPath(); cx.arc(s.x,s.y,s.r,0,Math.PI*2);
      cx.fillStyle=`rgba(255,224,240,${.2+.8*Math.abs(Math.sin(s.tw))})`;
      cx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();


