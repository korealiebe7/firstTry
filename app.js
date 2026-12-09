const versions = [
  { id: 1, title: '움직임의 시작', english: 'THE BASICS', duration: '1:06', audio: '무음', tint: '#eef2e6', description: '16가지 도형 모션을 한눈에 보고, 하나씩 자세히 살펴봅니다.', tags: ['16가지 모션', '세로 MP4'], changes: ['전체 모션을 2초 동안 빠르게 소개', '16가지 모션을 4초씩 순서대로 재생', '모션의 이름과 주요 속성, 설명 추가'], context: '모든 버전의 출발점입니다. 웹에서 실험한 도형의 움직임을 66초짜리 세로 영상으로 옮겼습니다.', features: [true, false, false, false, false] },
  { id: 2, title: '이미지로 확장', english: 'IMAGE IN MOTION', duration: '1:06', audio: '무음', tint: '#f2eee5', description: '단순한 도형 대신, 새로 만든 캐릭터 이미지에 모션을 적용합니다.', tags: ['캐릭터 이미지', '표현의 확장'], changes: ['배경이 투명한 메신저 캐릭터 이미지 생성', '도형의 키프레임을 이미지에 적용', '프레임 변형·파동·이퀄라이저를 이미지에 맞게 조정'], context: 'V1과 같은 16가지 모션, 같은 66초 구성입니다. 대상이 도형에서 이미지로 바뀌면 느낌이 어떻게 달라지는지 비교해 보세요.', features: [true, true, false, false, false] },
  { id: 3, title: '소리로 완성', english: 'SOUND & MOVEMENT', duration: '1:06', audio: '효과음', tint: '#eaf0eb', description: '스윽, 팝, 물방울 소리. 이미지의 움직임에 어울리는 소리를 더합니다.', tags: ['효과음 추가', '동작과 동기화'], changes: ['등장·이동·회전에는 가벼운 스윕', '착지·바운스에는 탄성 있는 팝 소리', '이미지의 동작과 소리의 시작 시점을 동기화'], context: 'V2의 화면을 유지하고 효과음만 더했습니다. V2와 번갈아 재생하면 소리가 만드는 차이를 직접 느낄 수 있습니다.', features: [true, true, true, false, false] },
  { id: 4, title: '과정을 설명하다', english: 'HOW IT’S MADE', duration: '1:38', audio: '자막 + 효과음', tint: '#efedf3', description: '웹 미리보기부터 영상 변환, 이미지와 효과음 추가까지 과정을 설명합니다.', tags: ['제작 과정', '설명 자막'], changes: ['실제 웹 미리보기와 재생 제어 화면 소개', '프레임 캡처·MP4 변환·이미지 적용 과정 설명', '한국어 자막과 무음·효과음 비교 장면 추가'], context: '모션 컬렉션에서 제작 과정 설명 영상으로 확장한 버전입니다. 음성 내레이션 없이 자막을 읽으며 과정을 이해할 수 있습니다.', features: [true, true, true, true, false] },
  { id: 5, title: '목소리로 연결', english: 'A NARRATED STORY', duration: '4:09', audio: '내레이션 + 효과음', tint: '#e8efdc', description: '직접 녹음한 목소리에 맞춰 장면을 엮고, 전환과 효과음의 흐름을 다듬었습니다.', tags: ['직접 녹음', '부드러운 전환'], changes: ['녹음의 반복 구간과 긴 쉼을 정리', '목소리에 맞춰 장면 길이와 한국어 자막을 재배치', '부드러운 장면 전환과 효과음 잔향을 보존'], context: 'V4를 녹음 중심으로 다시 편집했습니다. 원래 목소리와 발화 속도를 유지하면서 장면 사이를 자연스럽게 연결한 최신 버전입니다.', features: [true, true, true, true, true] }
];

const grid = document.querySelector('#version-grid');
versions.forEach(version => {
  const article = document.createElement('article');
  article.className = `version-card${version.id === 5 ? ' latest' : ''}`;
  article.style.setProperty('--card-tint', version.tint);
  article.innerHTML = `<button class="card-play" data-play="${version.id}" aria-label="V${version.id} ${version.title} 영상 재생"><span class="poster-wrap"><img src="assets/posters/v${version.id}.jpg" alt="" width="540" height="960" loading="lazy"><span class="version-badge">V${version.id}</span><span class="poster-play" aria-hidden="true">▶</span><span class="duration">${version.duration}</span></span><span class="card-details"><span class="card-step">0${version.id} / ${version.english}${version.id === 5 ? '<span class="new-tag">LATEST</span>' : ''}</span><span class="card-title">${version.title}</span><span class="card-description">${version.description}</span><span class="card-footer"><span>${version.audio}</span><span aria-hidden="true">↗</span></span></span></button><div class="card-changes"><p>${version.id === 1 ? '시작점' : '이번에 더한 것'}</p>${version.tags.map(tag => `<span>${tag}</span>`).join('')}</div>`;
  grid.append(article);
});
const features = ['기본 모션', '캐릭터 이미지', '효과음', '제작 과정 설명', '직접 녹음한 내레이션'];
document.querySelector('#comparison-body').innerHTML = features.map((label, index) => `<tr><th scope="row">${label}</th>${versions.map(version => `<td><span class="${version.features[index] ? 'has-feature' : 'no-feature'}" aria-hidden="true">${version.features[index] ? '✓' : '—'}</span><span class="sr-only">${version.features[index] ? '포함' : '미포함'}</span></td>`).join('')}</tr>`).join('');

const dialog = document.querySelector('#player-dialog');
const video = document.querySelector('#video-player');
const status = document.querySelector('#playback-status');
let selected = 0;
let generation = 0;
let opener;

function showVersion(id) {
  const version = versions.find(item => item.id === id);
  if (!version) return;
  const token = ++generation;
  selected = id;
  video.pause();
  status.textContent = '';
  document.querySelector('#player-version').textContent = `MOTION NOTES / V${id}`;
  document.querySelector('#player-index').textContent = `0${id} OF 05`;
  document.querySelector('#player-kicker').textContent = version.english;
  document.querySelector('#player-title').textContent = version.title;
  document.querySelector('#player-description').textContent = version.description;
  document.querySelector('#player-meta').innerHTML = `<span>${version.duration}</span><span>1080 × 1920</span><span>${version.audio}</span>`;
  document.querySelector('#player-changes').innerHTML = version.changes.map(change => `<li>${change}</li>`).join('');
  document.querySelector('#player-context').textContent = version.context;
  const path = `assets/videos/v${id}.mp4`;
  const download = document.querySelector('#download-video');
  download.href = path;
  download.download = `motion-notes-v${id}.mp4`;
  const captions = document.querySelector('#download-captions');
  captions.hidden = id < 4;
  if (id >= 4) { captions.href = `assets/captions/v${id}.srt`; captions.download = `motion-notes-v${id}.srt`; }
  else captions.removeAttribute('href');
  document.querySelector('#previous-video').disabled = id === 1;
  document.querySelector('#next-video').disabled = id === 5;
  video.setAttribute('aria-label', `V${id} ${version.title}`);
  video.poster = `assets/posters/v${id}.jpg`;
  video.src = path;
  video.load();
  if (!dialog.open) dialog.showModal();
  const play = video.play();
  if (play) play.catch(error => {
    if (token !== generation || !dialog.open || error.name === 'AbortError') return;
    status.textContent = error.name === 'NotAllowedError' ? '플레이어의 재생 버튼을 눌러 영상을 시작하세요.' : '영상을 불러오지 못했습니다. 연결을 확인하거나 MP4를 다운로드해 주세요.';
  });
}
document.querySelectorAll('[data-play]').forEach(button => button.addEventListener('click', () => {
  opener = button;
  showVersion(Number(button.dataset.play));
}));
document.querySelector('#previous-video').addEventListener('click', () => showVersion(selected - 1));
document.querySelector('#next-video').addEventListener('click', () => showVersion(selected + 1));
document.querySelector('#close-player').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  ++generation;
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (opener?.isConnected) opener.focus({ preventScroll: true });
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
video.addEventListener('playing', () => { status.textContent = ''; });
video.addEventListener('error', () => {
  if (dialog.open && video.hasAttribute('src')) status.textContent = '영상을 불러오지 못했습니다. MP4 다운로드 링크로 직접 열어보세요.';
});
