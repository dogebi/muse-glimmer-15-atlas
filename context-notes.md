# 작업 맥락

## 2026-12-21

- 참조 프로젝트는 근거와 추정치를 분리하는 단일 HTML 인터랙티브 아틀라스다. 새 사이트는 그 정보 구조를 참고하되 Muse의 dense 아키텍처에 맞춰 새로 구현한다.
- Hugging Face `unsloth/Muse-Glimmer-1.5-30B-GGUF` 카드와 API revision `3fd47b689ebdc2e160b537717cae869a85e1811a`를 사용했다.
- 모델 카드에 따르면 29.6B dense 언어 모델, 52개 레이어, 로컬 39개와 글로벌 13개, 2,048 토큰 슬라이딩 윈도, Q/KV 32/2, 텍스트·이미지·비디오 입력, 텍스트 출력이다.
- API의 23개 GGUF 파일은 본체 16개, projector 3개, drafter 4개다. 파일 바이트 수는 API 스냅샷이며 실제 상주시 메모리가 아니다.
- 카드의 벤치마크는 원본 모델 결과다. GGUF 양자화별 결과로 오해하지 않도록 분리한다.
- npm test 통과. Playwright Chromium에서 52개 레이어, 본체 16개·projector 3개 표시, global 레이어 선택, 모바일 가로 오버플로 없음, JavaScript 오류 없음 확인.
- dogebi/muse-glimmer-15-atlas 공개 저장소 생성 및 main 푸시. GitHub Pages main 루트 활성화. https://dogebi.github.io/muse-glimmer-15-atlas/ HTTP 200, Pages built, 배포된 페이지에서 본체 16개·DFlash 4개 및 JS 오류 없음 확인.

같은 계정의 deepseek-flash-1214-teardown 스타일과 테마를 재사용하고 한국어 본문에 맞춰 상단 링크를 구성했다.

사용자가 en/zh/ja 언어 버전을 요청했다. 별도 경로를 복제하지 않고 언어 선택으로 단일 앱 UI를 전환한다.
