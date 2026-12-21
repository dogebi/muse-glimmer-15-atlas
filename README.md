# Muse Glimmer 1.5 Model Atlas

`unsloth/Muse-Glimmer-1.5-30B-GGUF`의 아키텍처와 파일 인벤토리를 탐색하는 정적 사이트입니다. 로컬 참조 프로젝트 `D:\dev\dsv41-flash-1017-atlas`의 근거 중심 구성을 참조해 만들었습니다.

## 분석 요약

| 항목 | 확인 내용 |
| --- | --- |
| 모델 | Meta Muse Glimmer 1.5, 약 29.6B dense 파라미터. 비전 인코더 포함. |
| 구조 | 52개 transformer 레이어. `Local, Local, Local, Global` 13회 반복. Local 윈도 2,048 토큰. Query/KV head 32/2. |
| 입출력 | 텍스트·이미지·비디오 입력, 텍스트 출력. 비전 인코더 약 1.8B ViT-G/14. |
| 문맥 | 최대 1,048,576 토큰으로 발표. 전체 길이는 짧은 대화보다 메모리가 많이 듭니다. |
| 배포 | GGUF 본체 16종, vision projector 3종, DFlash drafter 4종. `model-snapshot.json`은 Hugging Face API revision `3fd47b689ebdc2e160b537717cae869a85e1811a`의 파일 크기입니다. |
| 대표 파일 | `UD-Q4_K_XL` 15.69 GB, `NVFP4` 16.36 GB, `Q8_0` 29.61 GB, `BF16` 55.73 GB. 파일 크기는 RAM/VRAM 요구량과 같지 않습니다. |
| 메모리 | Unsloth가 제시한 짧은 대화 기준 4비트 RAM+VRAM 약 17 GB. KV 캐시, projector, 런타임 여유가 별도 필요합니다. |
| 평가 | DeepSWE v1.1 74.1, Terminal-Bench 4.1 34.9, MMMU Pro 80. 원본 모델 카드의 수치이며 GGUF 파일별 재평가 결과가 아닙니다. |
| 라이선스 | 모델 카드 표기 Apache 2.0. 이 사이트는 모델 가중치를 포함하지 않습니다. |

## 출처와 해석 범위

- [Unsloth GGUF 모델 카드](https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF). 구조, 사용법, 메모리 추정치와 벤치마크 요약.
- [Meta 원본 모델 카드](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B). 원본 모델의 사양과 평가 조건.
- [GGUF 파일 목록](https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF/tree/main). 파일명과 크기. 사이트의 스냅샷은 Hugging Face 모델 API의 `siblings[].size`를 사용합니다.

파일 크기와 메모리 추정치는 용도가 다릅니다. 아키텍처 도식은 모델 카드의 반복 패턴을 표현하며 실제 텐서 배치나 추론 실행을 재현하지 않습니다. 모델 카드의 성능 값은 발표 기관이 보고한 값으로, 독립적으로 검증한 결과가 아닙니다.

## 실행과 확인

```powershell
cd D:\dev\muse-glimmer-15-atlas
python -m http.server 8780
```

브라우저에서 `http://localhost:8780`을 엽니다. 사이트는 정적 HTML, CSS, JavaScript와 JSON만 사용합니다. 검사 명령은 `npm test`입니다.
