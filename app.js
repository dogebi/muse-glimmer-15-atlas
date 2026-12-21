// Muse Glimmer 모델 구조와 GGUF 스냅샷을 화면에 표시하는 정적 탐색기입니다.
const MODEL_PAGE = 'https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF';
const layerGrid = document.querySelector('#layer-grid');
const heroGrid = document.querySelector('#hero-grid');

function isGlobal(index) { return (index + 1) % 4 === 0; }

for (let index = 0; index < 52; index += 1) {
  const global = isGlobal(index);
  const block = document.createElement('i');
  if (global) block.className = 'global';
  heroGrid.append(block);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = `layer${global ? ' global' : ''}`;
  button.textContent = String(index + 1).padStart(2, '0');
  button.setAttribute('aria-label', `${index + 1}번째 레이어, ${global ? 'global' : 'local'} attention`);
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => selectLayer(index));
  layerGrid.append(button);
}

function selectLayer(index) {
  const global = isGlobal(index);
  document.querySelectorAll('.layer').forEach((button, position) => {
    const active = position === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#layer-number').textContent = `LAYER ${String(index + 1).padStart(2, '0')}`;
  document.querySelector('#layer-title').textContent = global ? 'Global attention' : 'Local attention';
  document.querySelector('#layer-description').textContent = global
    ? '네 번째 레이어마다 전체 문맥을 참조하는 global attention이 배치됩니다. 52개 레이어 중 13개입니다.'
    : '2,048 토큰 슬라이딩 윈도 안에서 작동하는 local attention입니다. 52개 레이어 중 39개입니다.';
  document.querySelector('#layer-window').textContent = global ? 'Full context' : '2,048 tokens';
}
selectLayer(0);

const fileRows = document.querySelector('#file-rows');
const fileCount = document.querySelector('#file-count');
const revision = document.querySelector('#revision');
let snapshot;
let selectedKind = 'model';

function decimalGB(bytes) { return `${(bytes / 1e9).toFixed(2)} GB`; }
function fileLabel(name) { return name.replace('Muse-Glimmer-1.5-30B-', '').replace('.gguf', ''); }

function renderFiles() {
  fileRows.replaceChildren();
  const files = snapshot.files.filter(file => file.kind === selectedKind).sort((a, b) => a.bytes - b.bytes);
  const role = { model: 'MODEL', projector: 'VISION', drafter: 'DRAFT' }[selectedKind];
  for (const file of files) {
    const row = document.createElement('tr');
    const name = document.createElement('td');
    const size = document.createElement('td');
    const type = document.createElement('td');
    const linkCell = document.createElement('td');
    const link = document.createElement('a');
    name.textContent = fileLabel(file.name);
    name.title = file.name;
    size.textContent = decimalGB(file.bytes);
    type.textContent = role;
    link.href = `${MODEL_PAGE}/blob/${snapshot.revision}/${file.name.split('/').map(encodeURIComponent).join('/')}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '↗';
    link.setAttribute('aria-label', `${file.name} Hugging Face에서 보기`);
    linkCell.append(link);
    row.append(name, size, type, linkCell);
    fileRows.append(row);
  }
  fileCount.textContent = `${files.length} files / ${snapshot.files.length} total GGUF`;
  revision.textContent = `HF revision ${snapshot.revision.slice(0, 12)}`;
}

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    selectedKind = button.dataset.kind;
    document.querySelectorAll('.filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (snapshot) renderFiles();
  });
});

fetch('model-snapshot.json')
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => { snapshot = data; renderFiles(); })
  .catch(() => { fileCount.textContent = '파일 스냅샷을 불러오지 못했습니다. 웹 서버에서 다시 열어주세요.'; });

const memoryInput = document.querySelector('#memory-input');
function renderMemory() {
  const gb = Number(memoryInput.value);
  document.querySelector('#memory-value').textContent = `${gb} GB`;
  document.querySelector('#memory-result').textContent = gb < 17
    ? '4비트 짧은 대화 기준 추정치인 약 17 GB보다 작습니다. 더 작은 양자화 또는 추가 메모리를 검토하세요.'
    : '4비트 짧은 대화 기준 추정치인 약 17 GB 이상입니다. KV 캐시와 비전 projector를 위한 여유를 별도로 확인하세요.';
}
memoryInput.addEventListener('input', renderMemory);
renderMemory();

const navLinks = document.querySelectorAll('.topnav a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-20% 0px -70% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
