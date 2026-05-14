# 지역상생AX협회 · Korea Association for Regional AX Cooperation

> **AX 전환의 혜택을, 전국 지역과 소상공인에게.**

사단법인 지역상생AX협회의 공식 홈페이지 소스 코드입니다. 정적 HTML/CSS/JS로 작성되었으며 GitHub Pages에 그대로 배포됩니다.

회장: **김덕진** (IT커뮤니케이션연구소 소장 / AI 2024·2025·2026 저자)

---

## 협회 소개

지역상생AX협회는 AX(AI 전환)의 혜택이 수도권과 대기업을 넘어 **전국의 지역 기업과 소상공인에게 닿도록**, 액티브 시니어 전문가와 산업 현장을 연결하는 가교 역할을 수행합니다.

- **미션**: 지역과 현장의 가교
- **비전**: 2030년, 한국의 모든 지역에서 AX 컨설팅이 닿는 거리에 있는 사회
- **핵심가치**: 상생 · 현장 · 단계 · 연결

### 3대 사업
1. 지역 AX 컨설팅 — 중소·중견기업 단계적 AX 전환
2. 소상공인 현장형 AX 지원 — 1:1 방문 컨설팅
3. 대기업 ESG 상생 연계 — 회원사와 지역 SMB 매칭

### 4개 교육 프로그램
1. AX 컨설턴트 양성 과정 (메인)
2. 임원·경영자 AX 리더십 과정
3. 소상공인 1Day AX 부트캠프
4. 지역 거점 순회 교육

---

## 사이트 구조

```
/
├── index.html          # 홈
├── about.html          # 협회 소개
├── business.html       # 사업 영역
├── education.html      # 교육 프로그램
├── chairman.html       # 회장 인사말·약력
├── contact.html        # 문의·회원 가입
├── assets/
│   ├── css/main.css
│   └── js/main.js
├── .nojekyll
└── README.md
```

---

## 기술 스택

- 순수 HTML5 + CSS3 + Vanilla JavaScript
- 빌드 도구 없음 — 정적 파일만으로 동작
- 폰트: Pretendard (jsDelivr CDN)
- 디자인 토큰: CSS Variables
- 접근성: 시맨틱 마크업, ARIA, `prefers-reduced-motion` 지원
- 반응형: Container Query 친화 그리드 + 모바일 네비

### 디자인 토큰
- Primary `#0B4D8C` (신뢰의 청색)
- Primary Light `#3E7CB1`
- Accent `#F2A900` (액티브 시니어 황금)
- Neutral scale (100~900)

---

## 로컬 미리보기

저장소를 클론한 뒤 정적 서버를 띄우시면 됩니다.

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# 또는 그냥 index.html을 브라우저에서 열어도 됩니다
```

브라우저에서 `http://localhost:8000` 접속.

---

## GitHub Pages 배포

이 저장소는 GitHub Pages 배포를 위해 다음 설정이 포함되어 있습니다:
- 루트 평면 구조 (HTML 파일이 루트)
- `.nojekyll` (Jekyll 비활성)
- 외부 의존성 최소화

GitHub Pages 활성화:
1. Repository → Settings → Pages
2. Source: `Deploy from a branch`
3. Branch: `main` / `(root)`
4. Save

배포 후 URL: `https://{username}.github.io/jax-association/`

---

## 콘텐츠 데이터 출처

홈페이지에 인용된 통계는 다음 출처를 기반으로 합니다:

- 한국 중소기업 AI 미도입률 94.7% — 중소기업중앙회 「중소기업 인공지능 활용의향 실태조사」 (2024)
- 수도권 vs 비수도권 AI 활용률 — 대한상공회의소·산업연구원 (2024)
- 2차 베이비부머 954만 명 — 한국은행 BOK이슈노트 2024-17호
- 수도권 연구원 집중도 66.9% — 과학기술정보통신부·KISTEP
- AI 도입 비용 장벽 44.2% — 중소기업중앙회 (2025)
- 글로벌 AI 프로젝트 실패율 80.3% — RAND Corporation (2025)
- SCORE 시니어 멘토링 효과 — SCORE Annual Impact Report (2024)
- 싱가포르 IMDA SMEs Go Digital — IMDA (2024)
- 글로벌 ESG 운용자산 USD 35.48조 — Bloomberg Intelligence
- 인구감소·소멸위험 지역 60.2% — 행정안전부 (2026.03)

---

## 라이선스

© 2026 사단법인 지역상생AX협회. All rights reserved.

> 본 사이트는 협회 정식 출범 준비 단계의 공식 안내 페이지입니다. 사무국 주소·연락처는 정식 출범 시 공개됩니다.
