// Muse Glimmer 아틀라스의 정적 데이터와 필수 화면 구성을 검증합니다.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const snapshot = JSON.parse(fs.readFileSync(path.join(root, 'model-snapshot.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

assert.equal(snapshot.model, 'unsloth/Muse-Glimmer-1.5-30B-GGUF');
assert.match(snapshot.revision, /^[a-f0-9]{40}$/);
assert.equal(snapshot.files.length, 23);
for (const [kind, count] of [['model', 16], ['projector', 3], ['drafter', 4]]) {
  assert.equal(snapshot.files.filter(file => file.kind === kind).length, count);
}
assert.equal(snapshot.files.find(file => file.name.endsWith('UD-Q4_K_XL.gguf')).bytes, 15686273120);
assert(snapshot.files.every(file => file.bytes > 0 && file.name.endsWith('.gguf')));
for (const id of ['overview', 'architecture', 'files', 'benchmarks', 'sources']) {
  assert(html.includes(`id="${id}"`), `Missing ${id} section`);
}
assert(html.includes('원본 모델'), 'Benchmark provenance note is missing');
console.log('Static atlas checks passed: 23 files, 5 sections, source labels.');
