# 🎨 SafeK Summer MVP Phase 1 통합 산출물 패키지

## 1. 디자인 정책 및 UI 컴포넌트 명세서 (Design System & Specs)

외국인이 한국의 낯선 환경과 여름철 악천후 속에서도 앱을 직관적으로 조작할 수 있도록 '고대비(High-Contrast)'와 '유니버설 디자인(Universal Design)'을 핵심 정책으로 삼습니다.

### 1-1. 디자인 정책 문서 (Design Foundation)

| 구분 | 정책 상세 | 비고 |
| :--- | :--- | :--- |
| **Color** | **Primary (Safety)**: `#005BFF` (Oasis Blue) - 신뢰와 안전 / **Secondary (Warning)**: `#FF3B30` (Heatwave Red) - 폭염/긴급, `#1C1C1E` (Monsoon Navy) - 호우 / **Gray Scale**: Text `#000000`, Sub Text `#8E8E93`, Background `#FFFFFF`, `#F2F2F7` | 야외 가독성을 위해 배경과 텍스트의 대비를 4.5:1 이상 유지 (WCAG AA 표준) |
| **Typo** | **English**: Inter (Sans-serif, 구글 폰트) / **Korean**: Pretendard (Inter와 자간 매칭 우수) / **Scale**: Title 28pt(Bold), Subtitle 20pt(Semibold), Body 16pt(Regular), Caption 12pt | 한국어 미숙자를 위해 영어 폰트를 최우선 노출, 글자 크기는 큼직하게 유지 |
| **Icon** | **Style**: Outline (기본), Filled (활성화 상태) / **Library**: SF Symbols (iOS), Material Icons (Android) 기반 유니버설 아이콘 사용 | 텍스트 없이도 의미가 전달되어야 함 (예: 십자가 = 약국, 방패 = SOS) |
| **UI Rule** | **Touch Target**: 모든 버튼은 최소 $44 \times 44$ pt 영역 확보 / **Radius**: 카드 및 버튼은 $12$ pt 라운딩 적용 (부드럽고 친근한 이미지) | 여름철 손에 땀이 나거나 이동 중에도 오작동을 방지 |

### 1-2. Figma용 UI 컴포넌트 상세 명세 (HOME Screen)

| 컴포넌트 ID | 컴포넌트명 | 기능 및 데이터 연동 정의 (Functional Specs) |
| :--- | :--- | :--- |
| `C-HOME-01` | **Dynamic Weather Header** | **기능**: 현재 날씨 상태(텍스트/아이콘) 및 기온 표출. **데이터**: 기상청 단기예보 API (nx, ny 변환 데이터). **UX**: 폭염/호우 특보 발효 시 배경색이 Red/Navy로 변경되며 경고 메시지 팝업. |
| `C-HOME-02` | **Taste Tag Filter** | **기능**: 사용자가 선호하는 여행 태그(K-Food, NightView 등) 선택/해제. **데이터**: 사용자 프로필 세팅 데이터. **UX**: 선택된 태그는 Oasis Blue 색상으로 활성화. AI 추천 모델의 입력값으로 사용됨. |
| `C-HOME-03` | **Course Recommendation Card** | **기능**: AI 모델이 산출한 상위 10개 코스 중 하나를 카드 형태로 노출. **요소**: 이미지, 장소명(En/Ko 병기), 총점(Scoring), 추천 사유("Cool indoor space"), 거리(m). **데이터**: `api/v1/recommendations/courses` 응답값. |
