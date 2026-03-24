/* ── scrollToSection (renamed from scrollTo to avoid conflict with window.scrollTo) ── */
function scrollToSection(id){
  document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
}

/* ── Toast ── */
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3200);
}

/* ── Scroll progress bar ── */
window.addEventListener('scroll', ()=>{
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress-bar').style.width = (scrollTop / docH * 100) + '%';
  document.getElementById('main-nav').classList.toggle('scrolled', scrollTop > 20);
  const sticky = document.getElementById('stickyCTA');
  sticky.classList.toggle('visible', scrollTop > 500);
}, {passive:true});

/* ── Tarot deck — Major Arcana 0–21 ── */
const DECK = [
  // 0 — The Fool
  { sym:'🌈', arc:'THE FOOL',
    title:'광대 — 새로운 시작',
    desc:'지금 당신은 아직 펼쳐지지 않은 이야기의 첫 페이지 앞에 서 있어요. 완벽하게 준비되지 않아도 괜찮아요, 일단 한 발을 내딛는 용기가 전부예요. 두려움보다 설렘이 앞서야 할 순간이에요. 새로운 시작은 항상 어딘가 어설프고 무모해 보이는 법이니까요.',
    tease:'광대 카드가 예고하는 당신의 첫걸음이 어디로 향할지, 전문 리더와 함께 확인해 보세요', g:'tc-g4' },

  // 1 — The Magician
  { sym:'✨', arc:'THE MAGICIAN',
    title:'마법사 — 잠재력의 발현',
    desc:'지금 당신 손 안에는 생각보다 많은 것들이 이미 쥐어져 있어요. 아직 꺼내지 않은 재능과 가능성이 당신 안에서 기다리고 있어요. 의심 대신 집중을 선택하면 원하는 것을 현실로 만들 수 있는 시기예요. 지금이 바로 행동에 옮길 때예요.',
    tease:'마법사 카드가 드러내는 당신만의 숨겨진 가능성, 리더와 함께 구체적으로 풀어봐요', g:'tc-g1' },

  // 2 — The High Priestess
  { sym:'🌊', arc:'THE HIGH PRIESTESS',
    title:'여교황 — 내면의 지혜',
    desc:'지금은 외부의 소음보다 내면의 목소리를 들을 때예요. 누군가의 말이나 눈치에 흔들리지 말고, 조용히 자신 안으로 들어가 보세요. 이미 당신은 알고 있어요, 다만 인정하기가 두려웠을 뿐이에요. 답은 밖이 아닌 안에 있어요.',
    tease:'여교황 카드가 전하는 당신 내면의 목소리, 전문 상담에서 더 자세히 풀어드릴게요', g:'tc-g3' },

  // 3 — The Empress
  { sym:'🌺', arc:'THE EMPRESS',
    title:'여황제 — 풍요와 창조',
    desc:'지금은 당신이 가진 감성과 창의력이 빛을 발할 시기예요. 억눌러 왔던 표현들을 조금씩 꺼내봐도 좋아요. 관계도, 일도, 당신이 관심을 쏟는 모든 것들이 천천히 무르익고 있어요. 풍요는 억지로 끌어당기는 게 아니라 자연스럽게 넘쳐 흐르는 거예요.',
    tease:'여황제가 예고하는 풍요로운 변화의 구체적인 방향, 리더와 함께 확인해 보세요', g:'tc-g1' },

  // 4 — The Emperor
  { sym:'🏔️', arc:'THE EMPEROR',
    title:'황제 — 안정과 구조',
    desc:'지금 당신에게 필요한 건 흔들리지 않는 중심이에요. 감정에 휩쓸리기보다 한 발짝 물러서서 전체를 바라보는 시각이 도움이 될 거예요. 작은 루틴과 구조가 지금의 불안을 잠재울 수 있어요. 스스로의 삶을 설계하는 건 결국 당신이에요.',
    tease:'황제 카드가 알려주는 지금 당신에게 필요한 안정의 방향, 전문 상담으로 확인해 보세요', g:'tc-g5' },

  // 5 — The Hierophant
  { sym:'🗝️', arc:'THE HIEROPHANT',
    title:'교황 — 배움과 신뢰',
    desc:'지금은 혼자 모든 걸 해결하려 하기보다 믿을 수 있는 누군가를 찾아볼 때예요. 선생님이든, 멘토든, 커뮤니티든 나보다 조금 더 앞서간 사람의 말에 귀 기울여 보세요. 이미 검증된 방법들 안에 당신에게 맞는 길이 숨어 있을 수 있어요. 배움은 언제나 새로운 문을 열어줘요.',
    tease:'교황 카드가 가리키는 당신에게 맞는 배움과 연결의 실마리, 리더와 함께 찾아봐요', g:'tc-g2' },

  // 6 — The Lovers
  { sym:'❤️', arc:'THE LOVERS',
    title:'연인 — 선택과 연결',
    desc:'중요한 선택 앞에 서 있는 당신에게, 이 카드는 말해요. 머리가 아닌 가슴이 이끄는 방향으로 가세요. 그 선택이 관계든 진로든, 진정한 연결은 용기 있는 선택에서 시작돼요. 정답은 없어요, 당신이 선택한 길이 정답이 되는 거예요.',
    tease:'연인 카드가 당신의 관계와 선택에 대해 전하는 메시지, 리더와 함께 풀어봐요', g:'tc-g2' },

  // 7 — The Chariot
  { sym:'⚡', arc:'THE CHARIOT',
    title:'전차 — 의지와 돌파',
    desc:'지금 당신은 가야 할 방향을 알면서도 망설이고 있어요. 불확실함이 두렵겠지만 멈추는 것이 더 손해인 순간이에요. 두 발을 모아 앞으로 나아가는 집중력과 의지가 지금 당신에게 가장 필요한 에너지예요. 엑셀을 밟을 타이밍이에요.',
    tease:'전차 카드가 알려주는 지금 당신이 돌파해야 할 것, 전문 상담에서 구체적으로 알아봐요', g:'tc-g5' },

  // 8 — Strength
  { sym:'🔥', arc:'STRENGTH',
    title:'힘 — 내면의 용기',
    desc:'진짜 강함은 억세게 버티는 것이 아니라 부드럽게 품는 데 있어요. 지금 상황이 버겁게 느껴지더라도 당신 안에는 이미 그것을 감당할 힘이 있어요. 자신을 믿는 것, 그게 모든 것의 시작이에요. 조금 더 자신에게 너그러워져도 괜찮아요.',
    tease:'힘 카드가 알려주는 지금 당신에게 필요한 구체적인 행동, 전문 상담에서 확인해 보세요', g:'tc-g2' },

  // 9 — The Hermit
  { sym:'🕯️', arc:'THE HERMIT',
    title:'은둔자 — 성찰과 고독',
    desc:'지금은 잠시 소음을 줄이고 혼자만의 시간이 필요한 때예요. SNS를 끄고, 남과의 비교를 멈추고, 조용히 자신에게 집중해 보세요. 고독은 외로움이 아니라 자기 자신을 더 깊이 이해하는 과정이에요. 그 침묵 안에서 다음 방향이 보이기 시작할 거예요.',
    tease:'은둔자 카드가 전하는 지금 당신에게 필요한 성찰의 방향, 리더와 함께 찾아봐요', g:'tc-g3' },

  // 10 — Wheel of Fortune
  { sym:'🎡', arc:'WHEEL OF FORTUNE',
    title:'운명의 수레바퀴 — 전환점',
    desc:'지금이 바로 중요한 흐름의 전환점에 서 있는 시기예요. 모든 것이 정체된 것 같아도 실은 보이지 않는 곳에서 변화가 이미 시작되고 있어요. 기회는 생각보다 가까운 곳에 있어요. 흐름에 몸을 맡기고, 오는 것을 두려움 없이 받아보세요.',
    tease:'수레바퀴가 예고하는 당신 삶의 전환 시점과 방향, 전문 상담에서 구체적으로 알아봐요', g:'tc-g4' },

  // 11 — Justice
  { sym:'⚖️', arc:'JUSTICE',
    title:'정의 — 균형과 책임',
    desc:'지금 당신이 느끼는 답답함은 어딘가 균형이 깨진 데서 비롯된 걸 수 있어요. 관계에서든 일에서든, 내가 너무 주고 있지는 않은지 혹은 너무 외면하고 있지는 않은지 돌아볼 시간이에요. 정직하게 자신을 들여다보는 것이 변화의 시작이에요. 공정함은 남에게만이 아니라 나 자신에게도 필요해요.',
    tease:'정의 카드가 보여주는 지금 당신의 상황 속 균형점, 전문 리더와 함께 확인해요', g:'tc-g5' },

  // 12 — The Hanged Man
  { sym:'🌿', arc:'THE HANGED MAN',
    title:'매달린 사람 — 기다림과 전환',
    desc:'지금은 억지로 무언가를 밀어붙이기보다 멈추고 기다리는 것이 더 현명한 때예요. 같은 상황을 다른 각도에서 바라보면 보이지 않던 것들이 보이기 시작해요. 지금의 정체감은 도약을 위한 준비 과정일 수 있어요. 손을 놓는 것이 오히려 새로운 것을 잡을 수 있게 해줘요.',
    tease:'매달린 사람 카드가 전하는 기다림의 진짜 의미, 리더와 함께 더 깊이 풀어봐요', g:'tc-g3' },

  // 13 — Death
  { sym:'🦋', arc:'DEATH',
    title:'죽음 — 변화와 탈피',
    desc:'걱정하지 마세요, 이 카드는 끝이 아니라 변화를 이야기해요. 지금 당신의 삶에서 낡아버린 무언가를 놓아줄 때가 된 거예요. 오래된 습관, 맞지 않는 관계, 자신을 옭아매는 믿음들. 그것들을 내려놓아야 진짜 새로운 챕터가 시작돼요.',
    tease:'죽음 카드가 예고하는 당신 삶의 변화와 새로운 시작, 전문 상담에서 자세히 알아봐요', g:'tc-g1' },

  // 14 — Temperance
  { sym:'🌸', arc:'TEMPERANCE',
    title:'절제 — 조화와 균형',
    desc:'지금 당신에게는 잠깐의 속도 조절이 필요해요. 너무 많은 것을 동시에 붙잡으려다 지치지 않았나요. 모든 것을 한 번에 해결하려 하지 않아도 돼요. 천천히, 하나씩, 지금 이 순간에 집중하는 것이 오히려 가장 빠른 길일 수 있어요.',
    tease:'절제 카드가 알려주는 지금 당신에게 맞는 페이스와 방향, 리더와 함께 찾아봐요', g:'tc-g4' },

  // 15 — The Devil
  { sym:'🔗', arc:'THE DEVIL',
    title:'악마 — 집착과 해방',
    desc:'지금 당신을 붙잡고 있는 것이 뭔지 알고 있나요. 두려움인지, 남의 시선인지, 아니면 놓기 싫은 관계인지. 그 사슬은 사실 언제든지 풀 수 있어요. 벗어나고 싶다면, 먼저 그것이 자신을 옭아매고 있다는 걸 인정하는 것부터 시작해요.',
    tease:'악마 카드가 드러내는 당신을 가로막는 것과 해방의 실마리, 전문 상담으로 알아봐요', g:'tc-g2' },

  // 16 — The Tower
  { sym:'⛈️', arc:'THE TOWER',
    title:'탑 — 붕괴와 각성',
    desc:'갑작스러운 변화나 충격이 있었나요. 무너지는 것처럼 느껴지는 순간이지만, 사실 이건 오래된 허상이 걷히는 과정일 수 있어요. 진짜 토대 위에 다시 세우기 위한 필연적인 과정이에요. 무너진 뒤에야 비로소 무엇이 진짜인지 보이는 법이에요.',
    tease:'탑 카드가 보여주는 지금 당신에게 일어나는 변화의 진짜 의미, 리더와 함께 풀어봐요', g:'tc-g5' },

  // 17 — The Star
  { sym:'⭐', arc:'THE STAR',
    title:'별 — 희망과 회복',
    desc:'가장 어두운 밤에야 별이 가장 밝게 빛나요. 지쳐있는 지금도 당신의 앞길을 비추는 빛은 꺼지지 않았어요. 포기하지 않고 한 발씩 나아가고 있는 자신을 믿어봐요. 지금의 노력이 쌓여 반드시 빛을 발하는 순간이 와요.',
    tease:'별 카드가 전하는 구체적인 희망의 시기와 방향, 전문 상담에서 확인해 보세요', g:'tc-g5' },

  // 18 — The Moon
  { sym:'🌙', arc:'THE MOON',
    title:'달 — 직관과 불안',
    desc:'지금 당신 안에는 아직 언어로 설명하기 어려운 감정들이 흔들리고 있어요. 불안할 수 있어요, 앞이 잘 보이지 않는 것 같은 느낌도 들 수 있어요. 하지만 그 혼란 속에 당신의 진짜 직관이 숨어 있어요. 두려움을 억누르기보다 조용히 마주해 보세요.',
    tease:'달 카드가 드러내는 당신의 숨겨진 감정과 직관의 메시지, 리더와 함께 풀어봐요', g:'tc-g1' },

  // 19 — The Sun
  { sym:'☀️', arc:'THE SUN',
    title:'태양 — 기쁨과 성공',
    desc:'지금 당신 주변에는 생각보다 좋은 에너지가 모이고 있어요. 의심과 걱정을 잠시 내려놓고 지금 이 순간을 있는 그대로 느껴봐요. 오랫동안 바라왔던 것들이 서서히 현실로 다가오고 있어요. 당신은 충분히 그럴 자격이 있어요.',
    tease:'태양 카드가 비추는 당신의 성공과 기쁨의 구체적인 영역, 전문 리더와 확인해요', g:'tc-g4' },

  // 20 — Judgement
  { sym:'🎺', arc:'JUDGEMENT',
    title:'심판 — 각성과 재출발',
    desc:'과거의 선택과 지금의 자신 사이에서 무언가 화해가 필요한 시간일 수 있어요. 스스로를 너무 오래 판단하고 심판해 왔다면, 이제 용서하고 새롭게 시작해도 돼요. 지금 들리는 내면의 부름에 귀 기울여 보세요. 다시 일어서는 힘이 당신 안에 있어요.',
    tease:'심판 카드가 전하는 당신의 재출발을 위한 메시지, 전문 상담에서 자세히 풀어봐요', g:'tc-g3' },

  // 21 — The World
  { sym:'🌍', arc:'THE WORLD',
    title:'세계 — 완성과 성취',
    desc:'오랫동안 해온 노력들이 하나로 모아지는 시기예요. 아직 실감이 나지 않더라도 당신은 분명히 한 챕터를 마무리하고 있어요. 이 완성이 끝이 아니라 더 넓은 세계로 나아가는 시작이에요. 스스로를 충분히 축하해 줘도 돼요.',
    tease:'세계 카드가 예고하는 당신의 완성과 다음 단계, 리더와 함께 구체적으로 그려봐요', g:'tc-g1' },
];

const FLIP_DURATION = 650;
let picked = false;
let lastCards = [];
const resultEl = document.getElementById('tarotResult');

function shuffle(a){ return [...a].sort(()=>Math.random()-.5); }

function renderTarot(){
  let pool = DECK.filter(c => !lastCards.includes(c));
  if(pool.length < 3) pool = DECK;
  const cards = shuffle(pool).slice(0, 3);
  lastCards = cards;

  const area = document.getElementById('tarotArea');
  const frag = document.createDocumentFragment();
  cards.forEach((card) => {
    const wrap = document.createElement('div');
    wrap.className = 't-wrap';
    const cardEl = document.createElement('div');
    cardEl.className = 't-card';
    cardEl.innerHTML = `
      <div class="t-back">
        <div class="t-back-deco"></div>
        <div class="t-back-frame"></div>
        <div class="t-back-center">
          <div class="t-back-star">✦</div>
          <div class="t-back-brand">TAROT SIGNALS</div>
        </div>
      </div>
      <div class="t-front ${card.g}">
        <div class="t-sym">${card.sym}</div>
        <div class="t-arcana">${card.arc}</div>
        <div class="t-name">${card.title}</div>
        <div class="t-hint">${card.desc.slice(0,55)}…</div>
      </div>`;
    cardEl.addEventListener('click', ()=>flipCard(cardEl, card));
    wrap.appendChild(cardEl);
    frag.appendChild(wrap);
  });
  area.innerHTML = '';
  area.appendChild(frag);
  resultEl.classList.remove('show');
  document.getElementById('tarotPrompt').style.opacity = '1';
  picked = false;
}

/* ── AudioContext lazy init on user interaction ── */
let audioCtx = null;
function playFlipSound(){
  try {
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(660, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(330, audioCtx.currentTime + .18);
    gain.gain.setValueAtTime(.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + .25);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + .25);
  } catch(e){}
}

/* Confetti particles on result reveal */
function spawnParticles(){
  const colors = ['#D4A6F0','#F0A0C4','#F5C8A0','#9B6FE0','#C8A84B'];
  for(let i=0; i<10; i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random()*6;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      left:${20+Math.random()*60}%;
      top:${30+Math.random()*30}%;
      animation-duration:${.8+Math.random()*.6}s;
      animation-delay:${Math.random()*.3}s;
    `;
    resultEl.appendChild(p);
    setTimeout(()=>p.remove(), 1500);
  }
}

function flipCard(cardEl, card){
  if(picked) return;
  picked = true;
  playFlipSound();
  cardEl.classList.add('flipped');
  document.getElementById('tarotPrompt').style.opacity = '0';

  setTimeout(()=>{
    document.getElementById('resSym').textContent = card.sym;
    document.getElementById('resTitle').textContent = card.title;
    document.getElementById('resDesc').textContent = card.desc;
    document.getElementById('resTease').textContent = '✨ ' + card.tease;
    resultEl.classList.add('show');
    setTimeout(()=>{
      resultEl.scrollIntoView({behavior:'smooth', block:'start'});
      spawnParticles();
    }, 80);
  }, FLIP_DURATION + 50);
}

function resetTarot(){
  renderTarot();
  setTimeout(() => scrollToSection('tarot-section'), 60);
}
renderTarot();

/* ── CTA handler ── */
async function handleCTA(e){
  e.preventDefault();
  const inp = document.getElementById('ctaInput');
  const value = inp.value.trim();
  if(!value){
    inp.focus();
    inp.style.borderColor = 'var(--accent3)';
    inp.style.boxShadow = '0 0 0 3px rgba(240,160,196,.18)';
    setTimeout(()=>{ inp.style.borderColor = ''; inp.style.boxShadow = ''; }, 2200);
    return;
  }

  const btn = document.querySelector('#ctaForm button[type="submit"]');
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '전송 중...';

  try {
    const formData = new FormData(document.getElementById('ctaForm'));
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if(data.success){
      showToast('접수했어요. 24시간 안에 연락드릴게요 ✨');
      inp.value = '';
    } else {
      showToast('전송에 실패했어요. 다시 시도해주세요.');
    }
  } catch(e){
    showToast('네트워크 오류가 발생했어요. 다시 시도해주세요.');
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

/* ── IntersectionObserver — fade-up + stagger ── */
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      e.target.querySelectorAll?.('[data-target]').forEach(el => animateCounter(el));
    }
  });
}, {threshold:.1});
document.querySelectorAll('.fade-up, .stagger-children').forEach(el=>io.observe(el));

/* Also observe stat-bar separately */
const statBar = document.querySelector('.stat-bar');
if(statBar){
  const statIO = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.querySelectorAll('[data-target]').forEach(el=>animateCounter(el));
        statIO.unobserve(e.target);
      }
    });
  }, {threshold:.5});
  statIO.observe(statBar);
}

/* ── Stats count-up animation ── */
function animateCounter(el){
  if(el.dataset.counted) return;
  el.dataset.counted = '1';
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const decimal = parseInt(el.dataset.decimal || '0');
  const duration = 1400;
  const start = Date.now();
  const update = ()=>{
    const elapsed = Date.now() - start;
    const pct = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - pct, 3);
    const current = eased * target;
    el.textContent = (decimal > 0 ? current.toFixed(decimal) : Math.round(current).toLocaleString()) + suffix;
    if(pct < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ── Save as PNG ── */
function saveResultAsImage(){
  const el = document.getElementById('tarotResult');
  if(!el || !el.classList.contains('show')){
    showToast('먼저 카드를 뽑아주세요 🔮');
    return;
  }
  el.scrollIntoView({behavior:'smooth', block:'center'});
  showToast('이미지 저장 중... ✨');
  setTimeout(() => {
    html2canvas(el, {
      backgroundColor: '#FAF7FF',
      scale: 2,
      useCORS: true,
      allowTaint: true,
      scrollX: 0,
      scrollY: -window.scrollY,
      windowWidth: document.documentElement.scrollWidth,
      windowHeight: document.documentElement.scrollHeight,
    }).then(canvas => {
      const a = document.createElement('a');
      a.download = 'tarot-result.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    }).catch(() => showToast('저장에 실패했어요. 다시 시도해주세요.'));
  }, 450);
}
