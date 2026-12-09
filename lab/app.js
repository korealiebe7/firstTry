const categories = { entrance: '등장', emphasis: '강조', transform: '변형', loading: '로딩' };
const motions = [
  { name: 'Fade in', ko: '페이드 인', category: 'entrance', description: '투명도만으로 부드럽게 나타납니다.', property: 'opacity', duration: 2400, frames: [{ opacity: 0 }, { opacity: 1, offset: .55 }, { opacity: 1, offset: .85 }, { opacity: 0 }] },
  { name: 'Slide up', ko: '슬라이드 업', category: 'entrance', description: '아래에서 위로, 자연스러운 첫 등장.', property: 'translateY', duration: 2400, frames: [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: .5 }, { transform: 'translateY(0)', opacity: 1, offset: .85 }, { transform: 'translateY(40px)', opacity: 0 }] },
  { name: 'Slide in', ko: '슬라이드 인', category: 'entrance', description: '옆에서 미끄러지듯 화면에 들어옵니다.', property: 'translateX', duration: 2400, frames: [{ transform: 'translateX(-65px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1, offset: .5 }, { transform: 'translateX(0)', opacity: 1, offset: .85 }, { transform: 'translateX(-65px)', opacity: 0 }] },
  { name: 'Zoom in', ko: '줌 인', category: 'entrance', description: '작은 점에서 시작해 존재감을 키웁니다.', property: 'scale', duration: 2400, frames: [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .5 }, { transform: 'scale(1)', opacity: 1, offset: .85 }, { transform: 'scale(.2)', opacity: 0 }] },
  { name: 'Bounce', ko: '바운스', category: 'emphasis', description: '통통 튀는 리듬으로 시선을 모읍니다.', property: 'translateY', duration: 1800, frames: [{ transform: 'translateY(15px) scale(1.1,.9)' }, { transform: 'translateY(-30px) scale(.95,1.05)', offset: .35 }, { transform: 'translateY(15px) scale(1.1,.9)', offset: .65 }, { transform: 'translateY(-8px)', offset: .82 }, { transform: 'translateY(15px) scale(1.1,.9)' }] },
  { name: 'Pulse', ko: '펄스', category: 'emphasis', description: '심장 박동처럼 은은하게 크기가 변합니다.', property: 'scale', duration: 1800, frames: [{ transform: 'scale(.85)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.85)' }] },
  { name: 'Shake', ko: '셰이크', category: 'emphasis', description: '좌우로 흔들어 주의가 필요함을 알립니다.', property: 'translateX', duration: 1800, frames: [{ transform: 'translateX(0)' }, ...[-12, 12, -9, 9, -5, 5, 0].map((x, i) => ({ transform: `translateX(${x}px)`, offset: .1 + i * .08 })), { transform: 'translateX(0)' }] },
  { name: 'Swing', ko: '스윙', category: 'emphasis', description: '매달린 추처럼 경쾌하게 흔들립니다.', property: 'rotate', duration: 2200, css: '.shape { transform-origin: 50% -20px; }', frames: [{ transform: 'rotate(-24deg)' }, { transform: 'rotate(24deg)' }, { transform: 'rotate(-24deg)' }] },
  { name: 'Rotate', ko: '로테이트', category: 'transform', description: '한 바퀴 회전하며 일정한 흐름을 만듭니다.', property: 'rotate', duration: 3200, easing: 'linear', frames: [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }] },
  { name: 'Flip', ko: '플립', category: 'transform', description: '카드를 뒤집듯 입체적으로 회전합니다.', property: 'rotateY', duration: 2800, frames: [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)', background: '#b9c99e' }, { transform: 'rotateY(360deg)' }] },
  { name: 'Morph', ko: '모프', category: 'transform', description: '사각형과 원 사이, 유연하게 형태를 바꿉니다.', property: 'border-radius', duration: 3000, frames: [{ borderRadius: '8px', transform: 'rotate(0deg)' }, { borderRadius: '50%', transform: 'rotate(90deg)' }, { borderRadius: '8px', transform: 'rotate(180deg)' }] },
  { name: 'Stretch', ko: '스트레치', category: 'transform', description: '쭉 늘어났다가 다시 제자리로 돌아옵니다.', property: 'scaleX / Y', duration: 2400, frames: [{ transform: 'scale(1)' }, { transform: 'scale(1.65,.6)', offset: .33 }, { transform: 'scale(.6,1.5)', offset: .66 }, { transform: 'scale(1)' }] },
  { name: 'Spinner', ko: '스피너', category: 'loading', description: '끊임없는 회전으로 진행 중임을 전합니다.', property: 'rotate', duration: 1300, easing: 'linear', css: '.shape { border-radius: 50%; background: transparent; border: 4px solid #dce3d1; border-top-color: #829858; }', frames: [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }] },
  { name: 'Wave dots', ko: '웨이브 도트', category: 'loading', description: '세 개의 점이 차례대로 파도를 만듭니다.', property: 'stagger', duration: 1400, stagger: 170, markup: '<span class="shape"></span><span class="shape"></span><span class="shape"></span>', css: '.demo { gap: 9px; } .shape { width: 13px; height: 13px; border-radius: 50%; }', frames: [{ transform: 'translateY(5px)', opacity: .4 }, { transform: 'translateY(-12px)', opacity: 1, offset: .4 }, { transform: 'translateY(5px)', opacity: .4, offset: .8 }, { transform: 'translateY(5px)', opacity: .4 }] },
  { name: 'Ripple', ko: '리플', category: 'loading', description: '수면의 물결처럼 원이 바깥으로 퍼집니다.', property: 'scale + opacity', duration: 2400, stagger: 800, markup: '<span class="shape"></span><span class="shape"></span><span class="shape"></span>', css: '.shape { position: absolute; border: 2px solid #829858; background: transparent; border-radius: 50%; }', frames: [{ transform: 'scale(.25)', opacity: 1 }, { transform: 'scale(1.8)', opacity: 0 }] },
  { name: 'Equalizer', ko: '이퀄라이저', category: 'loading', description: '각기 다른 높이로 살아 있는 리듬을 표현합니다.', property: 'scaleY', duration: 1100, stagger: 160, markup: '<span class="shape"></span><span class="shape"></span><span class="shape"></span><span class="shape"></span><span class="shape"></span>', css: '.demo { gap: 6px; } .shape { width: 8px; height: 45px; border-radius: 4px; transform-origin: bottom; }', frames: [{ transform: 'scaleY(.3)' }, { transform: 'scaleY(1)', offset: .4 }, { transform: 'scaleY(.55)', offset: .7 }, { transform: 'scaleY(.3)' }] }
];

const grid = document.querySelector('#motion-grid');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const animations = [];
let paused = reducedMotion.matches;
let speed = 1;
let filter = 'all';
let selectedMotion;
let language = 'html';
const palettes = [['#eef2e7', '#829858'], ['#f1eee7', '#b59b72'], ['#ebefec', '#7f9b8a'], ['#eeedf3', '#9a91b2']];

motions.forEach((motion, index) => {
  const card = document.createElement('article');
  const palette = palettes[index % palettes.length];
  card.className = 'motion-card';
  card.dataset.category = motion.category;
  card.style.setProperty('--stage-bg', palette[0]);
  card.style.setProperty('--motion-color', palette[1]);
  card.innerHTML = `<div class="stage"><span class="motion-id">${String(index + 1).padStart(2, '0')}</span><button class="replay" aria-label="${motion.ko} 다시 재생" title="다시 재생">↻</button><div class="demo" aria-hidden="true">${motion.markup || '<span class="shape"></span>'}</div></div><div class="card-body"><div class="card-heading"><h2>${motion.name}</h2><span class="category-tag">${categories[motion.category]}</span></div><p>${motion.description}</p><div class="card-footer"><span>${motion.property}</span><button class="code-button" aria-label="${motion.ko} 코드 보기">코드 보기 <span aria-hidden="true">↗</span></button></div></div>`;
  grid.append(card);
  // Scope each example's styles so copied examples and gallery cards match.
  if (motion.css) {
    card.id = `motion-${index + 1}`;
    const style = document.createElement('style');
    style.textContent = motion.css.replace(/([^{}]+)\{/g, (_, selector) => `#${card.id} ${selector.trim()} {`);
    document.head.append(style);
  }
  const group = [...card.querySelectorAll('.shape')].map((element, i) => {
    const animation = element.animate(motion.frames, {
      duration: motion.duration, iterations: Infinity,
      easing: motion.easing || 'ease-in-out', delay: i * (motion.stagger || 0), fill: 'both'
    });
    if (paused) { animation.pause(); animation.currentTime = motion.duration * .55; }
    return animation;
  });
  animations.push({ card, group });
  card.querySelector('.replay').addEventListener('click', () => {
    // A user-requested replay runs one cycle when the whole collection is paused.
    group.forEach(animation => {
      animation.effect.updateTiming({ iterations: paused ? 1 : Infinity });
      animation.currentTime = 0;
      animation.playbackRate = speed;
      animation.play();
    });
  });
  card.querySelector('.code-button').addEventListener('click', () => openCode(motion));
});

function syncPlayback() {
  animations.forEach(({ card, group }) => group.forEach(animation => {
    animation.playbackRate = speed;
    animation.effect.updateTiming({ iterations: Infinity });
    if (paused || card.hidden) animation.pause();
    else animation.play();
  }));
  const button = document.querySelector('#toggle-play');
  button.innerHTML = paused ? '▷ <span>전체 재생</span>' : 'Ⅱ <span>전체 일시정지</span>';
  button.setAttribute('aria-pressed', String(paused));
}
syncPlayback();
document.querySelector('#toggle-play').addEventListener('click', () => { paused = !paused; syncPlayback(); });
document.querySelector('#speed').addEventListener('change', event => { speed = Number(event.target.value); syncPlayback(); });
reducedMotion.addEventListener('change', event => { paused = event.matches; syncPlayback(); });
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  animations.forEach(({ card }) => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  const count = animations.filter(({ card }) => !card.hidden).length;
  document.querySelector('#result-count').textContent = count;
  document.querySelector('#live-status').textContent = `${filter === 'all' ? '전체' : categories[filter]} 모션 ${count}개`;
  syncPlayback();
}));

const dialog = document.querySelector('#code-dialog');
const tabs = [...document.querySelectorAll('[role="tab"]')];
function getCode(motion, lang) {
  if (lang === 'html') return `<div class="demo" role="img" aria-label="${motion.ko}">\n  ${(motion.markup || '<span class="shape"></span>').replaceAll('</span><', '</span>\n  <')}\n</div>\n\n<!-- CSS는 <style>, JS는 이 HTML 뒤의 <script>에 넣으세요. -->`;
  if (lang === 'css') return `.demo {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  width: 160px;\n  height: 160px;\n  perspective: 400px;\n}\n.shape {\n  display: block;\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: #829858;\n}\n${motion.css || ''}`;
  return `// Web Animations API · 외부 라이브러리 불필요\nconst reduced = matchMedia('(prefers-reduced-motion: reduce)');\nconst animations = [...document.querySelectorAll('.demo .shape')].map((el, i) => {\n  const animation = el.animate(${JSON.stringify(motion.frames, null, 2)}, {\n    duration: ${motion.duration},\n    iterations: Infinity,\n    easing: '${motion.easing || 'ease-in-out'}',\n    delay: i * ${motion.stagger || 0},\n    fill: 'both'\n  });\n  return animation;\n});\nfunction syncMotion() {\n  animations.forEach(animation => {\n    if (reduced.matches) {\n      animation.pause();\n      animation.currentTime = ${motion.duration * .55};\n    } else animation.play();\n  });\n}\nsyncMotion();\nreduced.addEventListener('change', syncMotion);`;
}
function showLanguage(lang, focus = false) {
  language = lang;
  tabs.forEach(tab => {
    const active = tab.dataset.lang === lang;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && focus) tab.focus();
  });
  document.querySelector('#code-panel').setAttribute('aria-labelledby', `tab-${lang}`);
  document.querySelector('#code-content').textContent = getCode(selectedMotion, lang);
  document.querySelector('#copy-status').textContent = '';
}
function openCode(motion) {
  selectedMotion = motion;
  document.querySelector('#dialog-title').textContent = `${motion.name} · ${motion.ko}`;
  document.querySelector('#dialog-description').textContent = motion.description;
  showLanguage('html');
  dialog.showModal();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showLanguage(tab.dataset.lang));
  tab.addEventListener('keydown', event => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    showLanguage(tabs[next].dataset.lang, true);
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
} });
document.querySelector('#copy-code').addEventListener('click', async () => {
  const content = getCode(selectedMotion, language);
  try {
    await navigator.clipboard.writeText(content);
    document.querySelector('#copy-status').textContent = `${language.toUpperCase()} 코드를 복사했습니다.`;
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('#code-content'));
    selection.removeAllRanges(); selection.addRange(range);
    document.querySelector('#copy-status').textContent = '자동 복사를 사용할 수 없습니다. 선택된 코드를 Ctrl+C 또는 ⌘C로 복사하세요.';
  }
});
