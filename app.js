// Muse Glimmer 1.5 층 구조, 파일 원장과 인스펙터 상호작용을 관리합니다.
const MODEL_PAGE='https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF';
const stack=document.querySelector('#stack'),rail=document.querySelector('#rail-layers');
let selected=1,view='overview',tab='inspect',mode='all',snapshot,language=localStorage.getItem('muse-language')||'ko';
const words={ko:{nav:['구조','GGUF 파일','벤치마크','출처'],filters:['전체','로컬','글로벌'],inspect:'인스펙터',guide:'안내',bench:'벤치마크',sources:'출처',local:'로컬 attention',global:'글로벌 attention',localCopy:'52개 층 중 39개 층이 2,048 토큰 슬라이딩 윈도를 사용합니다.',globalCopy:'52개 층 중 13개 층에서 전체 문맥을 참조합니다.',guideTitle:'모델 개요',benchTitle:'모델 카드 평가',sourceTitle:'출처와 방법'},en:{nav:['Architecture','GGUF Files','Benchmarks','Sources'],filters:['ALL LAYERS','LOCAL','GLOBAL'],inspect:'Inspector',guide:'Guide',bench:'Benchmarks',sources:'Sources',local:'Local attention',global:'Global attention',localCopy:'39 of 52 layers use a 2,048-token sliding window.',globalCopy:'13 of 52 layers reference the full context.',guideTitle:'Model overview',benchTitle:'Model-card results',sourceTitle:'Sources and method'},zh:{nav:['架构','GGUF 文件','基准测试','来源'],filters:['全部层','局部','全局'],inspect:'检查器',guide:'指南',bench:'基准测试',sources:'来源',local:'局部注意力',global:'全局注意力',localCopy:'52 层中有 39 层使用 2,048 token 滑动窗口。',globalCopy:'52 层中有 13 层参考完整上下文。',guideTitle:'模型概览',benchTitle:'模型卡评测',sourceTitle:'来源与方法'},ja:{nav:['構造','GGUF ファイル','ベンチマーク','出典'],filters:['全レイヤー','ローカル','グローバル'],inspect:'インスペクター',guide:'ガイド',bench:'評価',sources:'出典',local:'ローカル attention',global:'グローバル attention',localCopy:'52 層中39層が2,048トークンのスライディングウィンドウを使います。',globalCopy:'52 層中13層が全文脈を参照します。',guideTitle:'モデル概要',benchTitle:'モデルカードの評価',sourceTitle:'出典と方法'}};
function translate(){const w=words[language];document.documentElement.lang=language;document.querySelectorAll('.view-tabs button').forEach((b,i)=>b.querySelector('span').textContent=w.nav[i]);document.querySelectorAll('[data-mode]').forEach((b,i)=>b.textContent=w.filters[i]);document.querySelectorAll('[data-tab]').forEach(b=>b.textContent=w[b.dataset.tab]);document.querySelectorAll('[data-language]').forEach(b=>{b.classList.toggle('active',b.dataset.language===language);b.setAttribute('aria-pressed',String(b.dataset.language===language))});document.querySelector('#scene-title').textContent=language==='ko'?'Muse Glimmer 1.5 아키텍처':language==='zh'?'Muse Glimmer 1.5 架构':language==='ja'?'Muse Glimmer 1.5 の構造':'Muse Glimmer 1.5 Architecture';selectLayer(selected)}
document.querySelectorAll('[data-language]').forEach(b=>b.onclick=()=>{language=b.dataset.language;localStorage.setItem('muse-language',language);translate()});
const isGlobal=n=>n%4===0;
for(let n=1;n<=52;n++){
 const layer=document.createElement('button');layer.className=`layer ${isGlobal(n)?'global':'local'}`;layer.textContent=String(n).padStart(2,'0');layer.setAttribute('aria-label',`Layer ${n} ${isGlobal(n)?'global':'local'} attention`);layer.onclick=()=>selectLayer(n);stack.append(layer);
 const node=document.createElement('button');node.className='rail-layer';node.innerHTML=`<span>${String(n).padStart(2,'0')}</span><i></i>`;node.onclick=()=>selectLayer(n);rail.append(node);
}
function selectLayer(n){selected=Math.max(1,Math.min(52,n));document.querySelectorAll('.layer').forEach((e,i)=>e.classList.toggle('selected',i+1===selected));document.querySelectorAll('.rail-layer').forEach((e,i)=>e.classList.toggle('selected',i+1===selected));document.querySelector('#timeline').value=selected;document.querySelector('#transport-label').textContent=`LAYER ${String(selected).padStart(2,'0')} / 52`;const g=isGlobal(selected);document.querySelector('#scene-label').textContent=`LAYER ${String(selected).padStart(2,'0')} / ${g?'GLOBAL':'LOCAL'} ATTENTION`;document.querySelector('#story-kicker').textContent=`MODEL MAP / LAYER ${String(selected).padStart(2,'0')}`;document.querySelector('#story-title').textContent=g?'Global attention':'Local attention';document.querySelector('#story-copy').textContent=g?words[language].globalCopy:words[language].localCopy;renderInspector()}
const inspectorLabels = {
  "ko": {
    "MODEL GUIDE": "모델 안내",
    "PUBLISHER REPORTED": "게시자 발표",
    "EVIDENCE / PROVENANCE": "근거 / 출처"
  },
  "en": {
    "MODEL GUIDE": "MODEL GUIDE",
    "PUBLISHER REPORTED": "PUBLISHER REPORTED",
    "EVIDENCE / PROVENANCE": "EVIDENCE / PROVENANCE"
  },
  "zh": {
    "MODEL GUIDE": "模型指南",
    "PUBLISHER REPORTED": "发布者报告",
    "EVIDENCE / PROVENANCE": "证据 / 来源"
  },
  "ja": {
    "MODEL GUIDE": "モデルガイド",
    "PUBLISHER REPORTED": "公開元の報告",
    "EVIDENCE / PROVENANCE": "根拠 / 出典"
  }
};
const inspectorCopy = {
  "ko": {
    "guideCopy": "약 296억 파라미터의 밀집 모델입니다. 텍스트, 이미지, 동영상을 입력받아 텍스트를 출력합니다.",
    "vision": "비전 인코더",
    "vocab": "어휘 크기",
    "visual": "최대 시각 토큰",
    "context": "문맥 길이",
    "tokens": "토큰",
    "perImage": "이미지당",
    "benchCopy": "Meta가 원본 모델을 xhigh 추론 설정으로 평가한 점수입니다.",
    "quantNote": "GGUF 양자화별 성능은 별도로 측정하지 않았습니다.",
    "sourceCopy": "모델 사양은 Meta와 Unsloth의 모델 카드에서, 파일 크기는 고정 리비전의 Hugging Face API에서 가져왔습니다.",
    "revision": "HF 리비전",
    "unsloth": "Unsloth GGUF 모델 카드",
    "meta": "Meta 원본 모델 카드",
    "memory": "파일 크기와 실행 메모리는 다릅니다. Unsloth는 4비트 모델로 짧게 대화하는 데 약 17 GB가 필요하다고 추정했습니다."
  },
  "en": {
    "guideCopy": "This dense model has about 29.6 billion parameters. It accepts text, images, and video and produces text.",
    "vision": "Vision encoder",
    "vocab": "Vocabulary size",
    "visual": "Maximum visual tokens",
    "context": "Context length",
    "tokens": "tokens",
    "perImage": "per image",
    "benchCopy": "Meta reported these scores for the original model using the xhigh reasoning setting.",
    "quantNote": "The GGUF quantizations were not evaluated separately.",
    "sourceCopy": "Specifications come from the Meta and Unsloth model cards. File sizes come from a pinned Hugging Face API revision.",
    "revision": "HF revision",
    "unsloth": "Unsloth GGUF model card",
    "meta": "Meta original model card",
    "memory": "File size differs from runtime memory. Unsloth estimates about 17 GB for short chats with 4-bit weights."
  },
  "zh": {
    "guideCopy": "这是一款约有 296 亿参数的稠密模型，支持文本、图像和视频输入，输出文本。",
    "vision": "视觉编码器",
    "vocab": "词表大小",
    "visual": "最大视觉词元数",
    "context": "上下文长度",
    "tokens": "词元",
    "perImage": "每张图像",
    "benchCopy": "这些分数来自 Meta 使用 xhigh 推理设置对原始模型的评测。",
    "quantNote": "各 GGUF 量化版本未单独评测。",
    "sourceCopy": "模型规格来自 Meta 和 Unsloth 的模型卡，文件大小来自固定修订版本的 Hugging Face API。",
    "revision": "HF 修订版本",
    "unsloth": "Unsloth GGUF 模型卡",
    "meta": "Meta 原始模型卡",
    "memory": "文件大小与运行内存不同。Unsloth 估计，使用 4 位权重进行短对话约需 17 GB。"
  },
  "ja": {
    "guideCopy": "約296億パラメータの密モデルです。テキスト、画像、動画を入力し、テキストを出力します。",
    "vision": "視覚エンコーダー",
    "vocab": "語彙サイズ",
    "visual": "最大視覚トークン数",
    "context": "コンテキスト長",
    "tokens": "トークン",
    "perImage": "画像1枚あたり",
    "benchCopy": "Metaが元のモデルをxhigh推論設定で評価したスコアです。",
    "quantNote": "GGUFの量子化形式ごとの評価は行っていません。",
    "sourceCopy": "モデル仕様はMetaとUnslothのモデルカード、ファイルサイズは固定リビジョンのHugging Face APIを参照しています。",
    "revision": "HFリビジョン",
    "unsloth": "Unsloth GGUFモデルカード",
    "meta": "Metaの元モデルのカード",
    "memory": "ファイルサイズと実行時メモリは異なります。Unslothは4ビットの重みで短い会話をする場合、約17 GBが必要と見積もっています。"
  }
};
function renderInspector(){const el=document.querySelector('#inspector');if(tab==='inspect'){el.innerHTML=`<div class="inspect-path">TRANSFORMER / ${String(selected).padStart(2,'0')}</div><h2>${isGlobal(selected)?words[language].global:words[language].local} attention</h2><p>${isGlobal(selected)?words[language].globalCopy:words[language].localCopy}</p><div class="fact"><span>ATTENTION WINDOW</span><b>${isGlobal(selected)?'Full context':'2,048 tokens'}</b></div><div class="fact"><span>QUERY / KV HEADS</span><b>32 / 2</b></div><div class="fact"><span>POSITION ENCODING</span><b>RoPE · θ 500,000</b></div><div class="fact"><span>REPEAT PATTERN</span><b>LLLG × 13</b></div><p class="note">층 배열은 모델 카드에 기술된 패턴을 시각화합니다. 실제 텐서 배치를 그린 그림은 아닙니다.</p>`;
    return;
  }
  const labels = inspectorLabels[language];
  const copy = inspectorCopy[language];
  const titles = words[language];
  const heading = (label, title) => '<div class="inspect-path">'+labels[label]+'</div><h2>'+title+'</h2>';
  const fact = (label, value) => '<div class="fact"><span>'+label+'</span><b>'+value+'</b></div>';
  if (tab === 'guide') {
    el.innerHTML = heading('MODEL GUIDE', titles.guideTitle) + '<p>'+copy.guideCopy+'</p>'
      + fact(copy.vision, 'ViT-G/14 / ~1.8B') + fact(copy.vocab, '202,048 '+copy.tokens)
      + fact(copy.visual, '4,096 / '+copy.perImage) + fact(copy.context, '1,048,576 '+copy.tokens);
  } else if (tab === 'bench') {
    el.innerHTML = heading('PUBLISHER REPORTED', titles.benchTitle) + '<p>'+copy.benchCopy+'</p>'
      + [['DeepSWE v1.1','74.1'],['Terminal-Bench 4.1','34.9'],['MMMU Pro','80'],['VideoMME v2','66.0']]
          .map(([name,score]) => '<div class="bench-row"><span>'+name+'</span><b>'+score+'</b></div>').join('')
      + '<p class="note">'+copy.quantNote+'</p>';
  } else {
    el.innerHTML = heading('EVIDENCE / PROVENANCE', titles.sourceTitle) + '<p>'+copy.sourceCopy+'</p>'
      + fact(copy.revision, snapshot?.revision.slice(0,12) ?? '...')
      + '<a class="source-link" href="'+MODEL_PAGE+'" target="_blank" rel="noopener">'+copy.unsloth+' &#8599;</a>'
      + '<a class="source-link" href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B" target="_blank" rel="noopener">'+copy.meta+' &#8599;</a>'
      + '<p class="note">'+copy.memory+'</p>';
  }
}

document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));function setView(v){view=v;document.querySelectorAll('.view-tabs button,.rail-special').forEach(b=>b.classList.toggle('active',b.dataset.view===v));document.querySelector('#stage').dataset.view=v;const names={overview:'Muse Glimmer 1.5 Architecture',files:'GGUF Checkpoint Ledger',bench:'Reported Benchmarks',sources:'Evidence and Sources',vision:'Vision Encoder'};document.querySelector('#scene-title').innerHTML=names[v]||names.overview;tab=v==='bench'?'bench':v==='sources'?'sources':v==='files'?'guide':'inspect';renderInspector()}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));renderInspector()});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.layer').forEach((x,i)=>x.classList.toggle('dim',mode!=='all'&&((mode==='global')!==isGlobal(i+1))))});
document.querySelector('#timeline').oninput=e=>selectLayer(Number(e.target.value));document.querySelector('#prev').onclick=document.querySelector('#layer-prev').onclick=()=>selectLayer(selected-1);document.querySelector('#next').onclick=document.querySelector('#layer-next').onclick=()=>selectLayer(selected+1);document.querySelector('#hide-panel').onclick=()=>document.querySelector('.inspector-dock').classList.toggle('hidden');document.querySelector('#theme').onclick=()=>document.documentElement.classList.toggle('light');document.querySelector('#reset-view').onclick=()=>{document.querySelector('#stack').style.transform='';selectLayer(1)};let timer;document.querySelector('#play').onclick=()=>{clearInterval(timer);let n=0;timer=setInterval(()=>{selectLayer(++n);if(n===52)clearInterval(timer)},230)};
fetch('model-snapshot.json').then(r=>r.json()).then(data=>{snapshot=data;renderInspector()});translate();
