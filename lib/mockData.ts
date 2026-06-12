/*
  Protree 목업용 더미 데이터 (single source of truth).

  실제 폴더 읽기·영속 저장은 비범위(docs/mockups/plan.md). 화면 전체 흐름을
  한눈에 보기 위해 계보(부모-자식)·메모·분기 라벨을 미리 시드해 둔다.
  렌더는 임의 HTML 대신 "더미 랜딩페이지"를 React로 그린다 — 사용자의 콘텐츠가
  색을 지니고(LandingPreview), 크롬은 그레이스케일로 남는다(DESIGN.md 원칙 5).
*/

export type CtaPosition = "top" | "center" | "bottom";

export interface LandingPreview {
  /** 콘텐츠가 지니는 색 (크롬 아님) */
  hue: string;
  hueSoft: string;
  headline: string;
  sub: string;
  ctaText: string;
  ctaPosition: CtaPosition;
  /** hero 레이아웃 변형 */
  layout: "split" | "centered";
}

export interface Version {
  id: string;
  /** 파일명 (vNN_hero.html) */
  name: string;
  /** 생성일 (ISO) */
  date: string;
  /** "이 버전의 변화" 메모 — 없으면 undefined */
  memo?: string;
  /** 부모 버전 id — 트리 루트면 null */
  parentId: string | null;
  /** 분기 라벨 (선택) */
  branchLabel?: string;
  preview: LandingPreview;
}

export const FOLDER_PATH = "~/proto/landing";
/** 실제 폴더엔 187개가 있다는 설정 — 대표 버전만 시드 */
export const TOTAL_COUNT = 187;

/*
  계보:
    v88 ─ v120 ─┬─ v153
                └─ v154 ─┬─ v160 (a안)
                         ├─ v168 (b안)
                         └─ v176 (c안)
    v201, v202 = 아직 미연결 (트리에서 손으로 잇기 전)
*/
export const VERSIONS: Version[] = [
  {
    id: "v88",
    name: "v88_hero.html",
    date: "2026-05-28",
    parentId: null,
    memo: "최초 히어로 — 큰 이미지 + 하단 CTA로 시작.",
    preview: {
      hue: "#2f6f6a",
      hueSoft: "#e6f1f0",
      headline: "더 빠르게 만드세요",
      sub: "프로토타입을 몇 분 만에.",
      ctaText: "무료로 시작",
      ctaPosition: "bottom",
      layout: "centered",
    },
  },
  {
    id: "v120",
    name: "v120_hero.html",
    date: "2026-06-02",
    parentId: "v88",
    memo: "헤드라인 카피를 짧게 줄이고 서브를 추가.",
    preview: {
      hue: "#2f6f6a",
      hueSoft: "#e6f1f0",
      headline: "몇 분이면 충분해요",
      sub: "아이디어를 바로 화면으로.",
      ctaText: "무료로 시작",
      ctaPosition: "bottom",
      layout: "centered",
    },
  },
  {
    id: "v153",
    name: "v153_hero.html",
    date: "2026-06-09",
    parentId: "v120",
    preview: {
      hue: "#3a5a98",
      hueSoft: "#e8edf6",
      headline: "몇 분이면 충분해요",
      sub: "팀과 함께, 더 매끄럽게.",
      ctaText: "데모 보기",
      ctaPosition: "center",
      layout: "split",
    },
  },
  {
    id: "v154",
    name: "v154_hero.html",
    date: "2026-06-09",
    parentId: "v120",
    memo: "여기서 본격 분기 시작 — 레이아웃을 좌우 split으로 전환.",
    preview: {
      hue: "#3a5a98",
      hueSoft: "#e8edf6",
      headline: "디자인을 코드처럼 다루세요",
      sub: "버전을 잃지 않고 빠르게.",
      ctaText: "데모 보기",
      ctaPosition: "center",
      layout: "split",
    },
  },
  {
    id: "v160",
    name: "v160_hero.html",
    date: "2026-06-10",
    parentId: "v154",
    branchLabel: "a안",
    memo: "CTA를 상단 고정, 카피 'A안'으로. 전환율 가설 검증용.",
    preview: {
      hue: "#7a3aa0",
      hueSoft: "#f0e9f6",
      headline: "디자인을 코드처럼",
      sub: "지금 바로, 설치 없이.",
      ctaText: "지금 시작",
      ctaPosition: "top",
      layout: "split",
    },
  },
  {
    id: "v168",
    name: "v168_hero.html",
    date: "2026-06-10",
    parentId: "v154",
    branchLabel: "b안",
    memo: "B안 — 중앙 큰 CTA, 서브카피 제거해 단순화.",
    preview: {
      hue: "#a85a2f",
      hueSoft: "#f6ece4",
      headline: "버전을 잃지 마세요",
      sub: "",
      ctaText: "무료 체험",
      ctaPosition: "center",
      layout: "centered",
    },
  },
  {
    id: "v176",
    name: "v176_hero.html",
    date: "2026-06-11",
    parentId: "v154",
    branchLabel: "c안",
    memo: "C안 — CTA 상단 고정 + 보조 링크. a안과 직접 비교 대상.",
    preview: {
      hue: "#b03a4a",
      hueSoft: "#f7e7e9",
      headline: "디자인을 코드처럼 다루세요",
      sub: "버전을 잃지 않고 빠르게.",
      ctaText: "지금 시작",
      ctaPosition: "top",
      layout: "split",
    },
  },
  {
    id: "v201",
    name: "v201_hero.html",
    date: "2026-06-12",
    parentId: null,
    preview: {
      hue: "#3a8f5a",
      hueSoft: "#e7f3ec",
      headline: "새로운 방향 탐색",
      sub: "아직 계보에 연결 안 됨.",
      ctaText: "둘러보기",
      ctaPosition: "bottom",
      layout: "centered",
    },
  },
  {
    id: "v202",
    name: "v202_hero.html",
    date: "2026-06-12",
    parentId: null,
    preview: {
      hue: "#3a8f5a",
      hueSoft: "#e7f3ec",
      headline: "새로운 방향 탐색 2",
      sub: "아직 계보에 연결 안 됨.",
      ctaText: "둘러보기",
      ctaPosition: "center",
      layout: "split",
    },
  },
];

/** 생성일 내림차순(최신 먼저) — 목록 기본 정렬 */
export const VERSIONS_BY_DATE = [...VERSIONS].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : a.name < b.name ? 1 : -1,
);

export function getVersion(id: string): Version | undefined {
  return VERSIONS.find((v) => v.id === id);
}

export function childrenOf(id: string): Version[] {
  return VERSIONS.filter((v) => v.parentId === id);
}

/** 날짜를 6/11 형태로 */
export function shortDate(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}`;
}
