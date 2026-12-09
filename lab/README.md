# Motion Notes

HTML·CSS·JavaScript로 만든 16가지 모션 컬렉션입니다. 외부 라이브러리와 빌드 과정 없이 실행됩니다.

## 실행

`index.html`을 브라우저에서 열거나, 저장소 루트에서 실행하세요.

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

## 모션 목록

| 범주 | 모션 | 주요 속성 |
| --- | --- | --- |
| 등장 | Fade in · 페이드 인 | opacity |
| 등장 | Slide up · 슬라이드 업 | translateY, opacity |
| 등장 | Slide in · 슬라이드 인 | translateX, opacity |
| 등장 | Zoom in · 줌 인 | scale, opacity |
| 강조 | Bounce · 바운스 | translateY, scale |
| 강조 | Pulse · 펄스 | scale |
| 강조 | Shake · 셰이크 | translateX |
| 강조 | Swing · 스윙 | rotate, transform-origin |
| 변형 | Rotate · 로테이트 | rotate |
| 변형 | Flip · 플립 | rotateY, perspective |
| 변형 | Morph · 모프 | border-radius, rotate |
| 변형 | Stretch · 스트레치 | scaleX, scaleY |
| 로딩 | Spinner · 스피너 | border, rotate |
| 로딩 | Wave dots · 웨이브 도트 | translateY, stagger |
| 로딩 | Ripple · 리플 | scale, opacity |
| 로딩 | Equalizer · 이퀄라이저 | scaleY, stagger |

카테고리 필터, 전체 재생/일시정지, 0.5–2배속, 개별 다시 재생, HTML/CSS/JS 코드 보기와 복사를 지원합니다. 코드 창의 세 탭을 함께 사용하면 독립적인 예제를 만들 수 있습니다. 갤러리의 카드별 색상은 미리보기용이며, 복사한 코드는 공통 녹색으로 표시됩니다.

OS의 `prefers-reduced-motion` 설정이 켜져 있으면 자동 재생을 멈춥니다. 사용자가 전체 재생이나 개별 재생을 선택하면 움직임을 볼 수 있습니다. 일시정지 상태의 개별 재생은 한 번만 실행합니다. Escape로 코드 창을 닫고, 방향키로 코드 탭을 바꿀 수 있습니다.

파일 구성: `index.html`(구조), `styles.css`(레이아웃·스타일), `app.js`(모션 정의·Web Animations API·인터랙션).
