# 🌟 SafeK UX/UI & Demo Guide

본 문서는 **SafeK** 어플리케이션의 최종 시스템 점검과 함께 시나리오 데모 구성을 돕기 위한 UX 설명 및 최종 디자인 시안 자료입니다.
이 문서는 팀 내 발표 자료, 투자자 피칭, 프론트엔드 팀의 최종 아웃풋 정리에 활용할 수 있습니다.

---

## 1. 💫 Design Philosophy & System

SafeK는 극한의 <b>고대비(High-contrast)</b> 컬러셋과 <b>다크 모드(Dark Mode)</b>를 기반으로, 비가 오는 밤이나 시야가 극도로 제한된 재난 상황에서도 정보 전달이 명확하도록 설계되었습니다.

> [!IMPORTANT]
> **디자인 핵심 원칙**
> 1. **시인성 (Visibility):** 야간 강우 시 빛 번짐을 최소화하는 다크 테마 적용
> 2. **직관성 (Intuitive):** 긴급 상황에서도 오작동 없이 터치할 수 있는 큼직한 CTA 버튼
> 3. **국제화 (Globalization):** 외국인들을 위한 4개 국어(한국어, 영어, 일본어, 중국어) 다이내믹 렌더링

---

## 2. 📱 UX/UI 최종 디자인 시안 및 설명

````carousel
![SafeK 메인 대시보드](/C:/Users/winte/.gemini/antigravity/brain/fe9c5f4c-3870-4db4-abc4-a5158bd32bf3/safek_home_dashboard_1776256169276.png)
<!-- slide -->
![SafeK SOS 긴급 화면](/C:/Users/winte/.gemini/antigravity/brain/fe9c5f4c-3870-4db4-abc4-a5158bd32bf3/safek_sos_interface_1776256186488.png)
<!-- slide -->
![SafeK 안전 코스 맵](/C:/Users/winte/.gemini/antigravity/brain/fe9c5f4c-3870-4db4-abc4-a5158bd32bf3/safek_route_map_1776256206542.png)
````

### 📌 뷰 1. 홈 대시보드 (Home Dashboard)
- **UX 목적:** 현지 재난/기상 정보를 실시간으로 파악
- **동작 흐름:** 사용자 앱 진입 시 상단에 가장 위협이 되는 [호우 경보/주의보]가 **적색/황색** 스니펫으로 표시됩니다. 하단에는 현재 위치를 기반으로 한 안전 지대 및 AI가 권장하는 코스(Safe Zones)가 카드 형태로 제시되어 즉각적이고 수동적인 안전 조치가 가능해집니다.

### 📌 뷰 2. 긴급 구조 인터페이스 (Emergency SOS)
- **UX 목적:** 골든타임 내 가장 빠른 구조 요청 송신
- **동작 흐름:** 위기 상황 발생 시 여러 번 터치할 필요가 없도록 커다란 **Glow Red Button** 하나로 통합되어 있습니다. 
- **글로벌 UX:** 언어 장벽 해소를 위해 다국어 토글을 제공하며, 구조대에게 전달할 **현재 GPS 좌표** (위도, 경도) 값이 자동으로 스캐닝되어 중앙에 정확하고 크게 표시됩니다.

### 📌 뷰 3. AI 기반 안전 라우터 (Safe Route Navigator)
- **UX 목적:** 침수 지역 등을 우회하는 이동 경로 시각화
- **동작 흐름:** Prophet 예측 엔진과 기상 빅데이터가 연동되어 안전한 경로는 **Neon Blue**로 안도감을 주고, 위험하거나 통제된 도로는 붉은 점선으로 엄격히 Warning합니다. 예측 소요 시간과 현지 기온 위젯이 글래스모피즘(Glassmorphism) 형태로 지도 위에 떠 있어 맵 가시성을 방해하지 않습니다.

---

## 3. 🎯 데모 시나리오 준비 (Demo Execution Plan)

데모 피칭 시 참석자 및 심사위원에게 제안할 스크립트 구성입니다.

**Step 1: Introduction (문제 제기)**
*"여름 장마철, 한국에 방문한 외국인은 언어 장벽과 정보의 불투명성으로 인해 재난 대비에 가장 취약합니다..."*

**Step 2: Home & i18n Demo (솔루션 시연)**
로컬 호스트(`http://localhost:8080`)에 접속한 프론트엔드를 보여주며, 한국어에서 'English / 日本語 / 中文' 등으로 실시간 변환되는 국제화 메커니즘을 시연합니다.

**Step 3: Route Testing (AI 권장 모델 검증)**
특정 지역(예: 강남역, 침수 우려 지역) 검색 시 일반적인 길찾기로는 최단 거리가 나오지만, SafeK 맵에서는 해당 지역이 빨간색 경로로 차단되고 백엔드의 혼잡도 스코어 모델이 우회 정보를 출력함을 어필합니다.

**Step 4: SOS Action (안전성 증명)**
긴급 상황을 가정하고 SOS 버튼을 눌러 GPS 좌표 수집 및 UI의 직관성을 시연하며 마무리합니다.
