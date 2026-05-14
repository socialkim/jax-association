---
name: jax-orchestrator
description: 지역상생AX협회 홈페이지를 5명의 전문 에이전트 팀으로 제작하는 오케스트레이터 스킬. 국내 리서치, 글로벌 리서치, 콘텐츠 전략, 웹 개발, QA 검증을 4-phase 워크플로우로 조율한다. 협회 홈페이지 제작 요청 시 사용.
---

# 지역상생AX협회 홈페이지 제작 오케스트레이터

## 목적
지역상생AX협회(JAX, Jiyeok-sangsaeng AX) 홈페이지를 멀티페이지 정적 사이트로 제작한다.
GitHub Pages 즉시 배포 가능한 형태로 출력한다.

## 입력
- 협회 비전·맥락 자료 (예: `녹취록.txt`)
- 회장 정보 (김덕진)
- 사이트 구성 (멀티페이지: 홈/소개/사업/교육/회장/문의)

## 출력
- 루트에 정적 HTML/CSS/JS 파일들
- 중간 산출물 `_workspace/`에 보존
- GitHub Pages 배포 가능 구조 (`.nojekyll` 포함)

## 4-Phase 워크플로우

### Phase 1: 병렬 리서치 (researcher-domestic + researcher-global)
두 에이전트를 **동시에 백그라운드 실행**.

- `researcher-domestic` → `_workspace/01_research_domestic.md`
- `researcher-global` → `_workspace/02_research_global.md`

각 에이전트는 신뢰 가능한 출처에서 통계를 수집하고 URL을 함께 기록한다.

### Phase 2: 콘텐츠 전략 (content-strategist)
Phase 1의 두 결과를 입력으로 받아 페이지별 콘텐츠를 작성:
- `_workspace/03_content_draft.md` — 6개 페이지 카피
- `_workspace/03_chairman_bio.md` — 회장 약력 (사실 나열, 직접 평가 톤 금지)

**규칙**:
- 녹취록의 정부 예산·협회 절차·면세 메커니즘 등은 제외
- 회장 적합성은 약력으로만 드러냄
- 협회 미션·비전·핵심가치 명문화

### Phase 3: 웹 구현 (web-developer)
콘텐츠 초안을 받아 HTML 6페이지 + CSS + JS 생성:
- 루트 평면 구조 (index.html, about.html, business.html, education.html, chairman.html, contact.html)
- assets/css/main.css, assets/js/main.js
- .nojekyll, README.md

### Phase 4: QA 검증 (qa-reviewer)
- 톤 검증 (직접 평가 톤 부재)
- 금지 내용 점검 (정부 예산·절차 등)
- 통계 출처 검증
- 페이지 간 일관성
- 결과: `_workspace/04_qa_report.md`
- HIGH 이슈는 즉시 수정 후 재검증

## 실행 모드
**서브 에이전트 모드** — 각 에이전트는 Agent 도구로 호출, `general-purpose` 타입에 에이전트 정의 파일을 prompt에 인용. 모든 호출에 `model: "opus"` 명시.

병렬 가능 구간 (Phase 1)은 한 메시지에서 두 Agent 호출을 동시 발사.

## 데이터 전달 프로토콜
- 파일 기반: `_workspace/{phase}_{agent}_{artifact}.md`
- 각 에이전트는 이전 단계 산출물 경로를 prompt로 받아 읽음

## 에러 핸들링
- 리서치 단계에서 특정 카테고리 데이터 부족 시 "데이터 부족" 명시 후 진행
- QA에서 HIGH 이슈 발견 시 web-developer 또는 content-strategist에 1회 재수정 요청
- 2회 재수정 후에도 미해결이면 사용자에게 보고

## 배포 (별도 단계)
1. git init / 기존 .git 활용
2. gh repo create
3. push
4. GitHub Pages 활성화 (gh api repos/.../pages)
5. 라이브 URL 반환

## 테스트 시나리오
**정상**: 녹취록 + 회장 정보 → 5명 팀 순차/병렬 실행 → 6페이지 사이트 + QA PASS → 배포 URL

**에러**: 리서치 데이터 부족 → "데이터 부족" 마크 후 진행 → QA가 HIGH로 표시하면 회수, LOW면 통과
