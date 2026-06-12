# 벤치마크 리서치 — Protree

> Vibe UX · benchmark-research 산출물
> 조사일: 2026-06-12
> 기반: docs/idea.md

## 한 줄 요약
"버전을 만드는 도구"와 "버전을 보는 뷰어"는 많지만, **로컬 HTML 파일 더미를 손수 이어 계보(트리)로 보고 + 메모하고 + 좌우 비교까지 한 화면에서** 다루는 미니멀 도구는 비어 있다 — 여기가 Protree의 자리다.

## 경쟁·참고 서비스 한눈에 보기

### 직접 경쟁 (Direct)
| # | 서비스 | URL | 한 줄 포지셔닝 | 타깃 | 가격 |
|---|--------|-----|--------------|------|------|
| 1 | Magic Patterns | https://www.magicpatterns.com/ | AI로 UI 변형을 여러 개 만들어 캔버스에서 나란히 비교 | 제품팀·디자이너·창업자 | Free / Starter $20 / Business $100(시트·월) / Enterprise |
| 2 | Justinmind | https://www.justinmind.com/ | 웹·모바일 프로토타이핑 + 자체 버전 관리, HTML 내보내기 | UX/프로토타이퍼 | 별도 확인 필요 |
| 3 | Axure RP | https://docs.axure.com/ | 고충실 프로토타입 제작·공유(HTML 퍼블리시) | UX 전문가 | 별도 확인 필요 |

> 메모: 셋 다 "프로토타입을 **만드는**" 통합 툴이라, "이미 로컬에 쌓인 raw HTML 파일을 **불러와** 관리"하는 Protree와는 진입 지점이 다르다. 가장 가까운 건 Magic Patterns(변형 비교)지만 자기 생태계 안에서 만든 산출물만 다룬다.

### 간접 경쟁·대체재 / 참고 레퍼런스
| # | 서비스 | URL | 왜 참고하는가 | 겹치는 지점 |
|---|--------|-----|--------------|------------|
| 1 | GitKraken (Commit Graph) | https://www.gitkraken.com/features/commit-graph | 분기·머지를 색상 트리로 시각화하는 UX의 정석 | 브랜치 계보 플로우차트 |
| 2 | Sourcetree | (Atlassian Git 클라이언트) | 무료 git GUI, 드래그로 브랜치 다루는 그래프 뷰 | 브랜치 그래프 시각화 |
| 3 | Figma Branching / 버전 히스토리 | https://help.figma.com/ | "브랜치=대안 현실"로 디자인 분기를 시각적으로 탐색 | 분기 탐색·버전 비교 |
| 4 | Abstract | (디자인 버전관리) | 디자인 파일에 git式 브랜치/머지 적용(학습곡선 높음) | 분기·계보 관리 |
| 5 | 로컬 폴더 + 더블클릭 (현재 방식) | — | 사용자가 **지금 실제로 쓰는** 방법 = 진짜 대체재 | 파일 목록·열람 |

## 핵심 기능 비교
우리 idea.md의 핵심 기능을 기준으로, 각 서비스가 그걸 어떻게(혹은 안) 다루는지.

| 기능/측면 | Protree(우리) | Magic Patterns | git GUI(GitKraken 등) | Figma 브랜칭 | 로컬 폴더(현재) |
|----------|----------------|----------------|------------------------|--------------|------------------|
| 로컬 raw HTML 불러오기 | ✅ 핵심 | ❌ 자체 생성물만 | △ 파일은 보지만 렌더 X | ❌ | ✅ (그냥 파일) |
| 렌더링 미리보기 | ✅ | ✅ | ❌ (코드 diff만) | ✅ | ✅ 더블클릭 |
| 버전별 메모 | ✅ 핵심 | △ 코멘트 | △ 커밋 메시지 | △ 코멘트 | ❌ |
| 분기 관계 **수동** 연결 | ✅ 핵심 차별 | ❌ 자동 트리 | ❌ git 이력 기반 | ❌ 브랜치 기반 | ❌ |
| 계보 플로우차트 시각화 | ✅ | △ 캔버스 배치 | ✅ 커밋 그래프 | △ | ❌ |
| 좌우 나란히 비교 | ✅ | ✅ 캔버스 | △ diff | ✅ | ❌ 수동 |
| 진입 장벽 | 낮음(미니멀) | 중간 | 높음(git 지식) | 중간 | 매우 낮음 |

## 관찰 — 잘하는 점 / 아쉬운 점
- **Magic Patterns**: 한 아이디어의 변형을 캔버스에 펼쳐 나란히 비교하는 경험이 강점. 다만 **자기 툴 안에서 생성한 결과만** 다루고, 외부 로컬 HTML 더미를 가져와 관리하지는 않음. (참고: 공식 메인 카피는 "Discover your next breakout feature", 비교/버전 기능은 메인에 명시 안 됨 — 별도 확인 필요)
- **GitKraken / Sourcetree**: 분기·머지를 한눈에 보여주는 **트리 시각화의 교과서**. 하지만 git 저장소·커밋 개념이 전제라 "파일명 v154"로 막 쌓는 사용자에겐 과하고, HTML을 렌더링해 보여주지 않음.
- **Figma 브랜칭 / Abstract**: 분기를 "대안 현실"로 다루는 멘탈모델이 우리와 닮음. 그러나 디자인 파일 전용이고, **분기 관계를 사용자가 손수 잇는** 게 아니라 시스템이 브랜치를 관리.
- **로컬 폴더 + 더블클릭(현재)**: 가장 가볍고 누구나 씀 = 우리가 이겨야 할 진짜 기준선. 개수가 많아지면 무너지고, 메모·계보·비교가 전무.

## 우리의 차별 프레이밍  ← 이 리서치의 결론
경쟁들은 둘 중 하나다. (1) **만드는** 통합 프로토타이핑 툴(Magic Patterns·Justinmind·Axure)이거나, (2) **git 이력 기반**의 무거운 버전 시각화(GitKraken·Figma·Abstract). 어느 쪽도 "이미 로컬에 쌓인 수백 개 raw HTML을, 사용자가 직접 계보를 이어 가벼운 트리로 보는" 경험을 주지 않는다.

- **빈틈/기회:** 자동 git 이력도, 폐쇄형 생성 툴도 아닌 — **사용자가 직접 손으로 분기를 잇는, 렌더링되는 로컬 HTML 버전 뷰어**가 없다.
- **우리의 자리(포지셔닝):** "내 폴더 속 v1~v200 HTML을, 트리로 잇고 메모하고 나란히 비교하는 미니멀 버전 뷰어."
- **차별 포인트:**
  1. **수동 브랜치 연결** — 시스템이 정한 게 아니라 사용자가 "v154 → a/b/c안"을 직접 이어 의도를 담음.
  2. **렌더링 + 계보 + 메모 + 비교가 한 화면** — git GUI(렌더 없음)와 폴더(계보 없음)의 빈틈을 동시에 메움. git 지식 없이도 쓰는 낮은 진입 장벽.

## 출처
- [Magic Patterns 공식](https://www.magicpatterns.com/)
- [Justinmind — 프로토타이핑 툴](https://www.justinmind.com/)
- [Axure RP — 프로토타입 공유 문서](https://docs.axure.com/axure-rp/reference/viewing-sharing-prototypes/)
- [GitKraken Commit Graph](https://www.gitkraken.com/features/commit-graph)
- [Best Git GUI Clients 2025 (Sourcetree 등 비교)](https://dev.to/_d7eb1c1703182e3ce1782/best-git-gui-clients-in-2025-gitkraken-sourcetree-fork-and-more-compared-4gjd)
- [Figma Branching 가이드](https://help.figma.com/hc/en-us/articles/360063144053-Guide-to-branching)
- [v0 Alternatives — Magic Patterns 캔버스 비교 언급 (Builder.io)](https://www.builder.io/blog/v0-alternatives)
- [Komposo — design variations 비교](https://www.komposo.ai/blog/best-v0-alternatives-2026)
