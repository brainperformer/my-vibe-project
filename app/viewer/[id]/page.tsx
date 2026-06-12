"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Columns2, GitBranch } from "lucide-react";
import LandingPreview from "@/components/LandingPreview";
import { getVersion, VERSIONS_BY_DATE } from "@/lib/mockData";

/*
  S003 렌더링 뷰어 + 메모 — HTML을 실제로 렌더하고 그 자리에서 메모.
  두 번째 aha + 첫 결과물. [나란히 비교]→S005, [⎇ 연결]→S004 진입점.
*/
export default function ViewerScreen({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const version = getVersion(id);

  const [memo, setMemo] = useState(version?.memo ?? "");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  if (!version) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-base px-base text-center">
        <p className="text-body text-ink">
          이 파일은 열어볼 수 없었어요. 다른 버전을 골라볼까요?
        </p>
        <Link
          href="/list"
          className="inline-flex h-9 items-center gap-xs rounded-ghost border border-ink-strong/60 px-base text-chip font-light text-ink-strong transition-colors hover:bg-fill"
        >
          <ChevronLeft size={16} strokeWidth={1.5} aria-hidden />
          목록으로
        </Link>
      </div>
    );
  }

  function save() {
    setSavedAt("메모, 저장해뒀어요.");
    window.setTimeout(() => setSavedAt(null), 2400);
  }

  // 비교 진입: 가장 가까운 다른 버전을 상대로 잡아 S005로
  const other =
    VERSIONS_BY_DATE.find((v) => v.id !== version.id)?.id ?? version.id;

  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* Header */}
      <header className="flex items-center gap-base border-b border-hairline px-base py-md sm:px-xl">
        <Link
          href="/list"
          className="inline-flex items-center gap-xs text-chip text-muted transition-colors hover:text-ink"
        >
          <ChevronLeft size={16} strokeWidth={1.75} aria-hidden />
          목록
        </Link>
        <span className="text-body font-bold text-ink">{version.name}</span>

        <div className="ml-auto flex items-center gap-sm">
          <button
            type="button"
            onClick={() => router.push(`/compare?a=${version.id}&b=${other}`)}
            className="inline-flex h-9 items-center gap-xs rounded-ghost border border-hairline px-md text-chip text-ink transition-colors hover:bg-fill"
          >
            <Columns2 size={16} strokeWidth={1.75} aria-hidden />
            나란히 비교
          </button>
          <button
            type="button"
            onClick={() => router.push("/tree")}
            className="inline-flex h-9 items-center gap-xs rounded-ghost border border-hairline px-md text-chip text-ink transition-colors hover:bg-fill"
          >
            <GitBranch size={16} strokeWidth={1.75} aria-hidden />
            연결
          </button>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 md:grid-cols-[1fr_minmax(0,320px)]">
        {/* 좌: 실제 렌더 */}
        <div className="flex items-center justify-center bg-surface-2 p-lg">
          <div className="aspect-[16/10] w-full max-w-[820px] overflow-hidden rounded-card border border-hairline bg-canvas">
            <LandingPreview data={version.preview} />
          </div>
        </div>

        {/* 우: 메모 */}
        <div className="flex flex-col gap-md border-t border-hairline p-lg md:border-l md:border-t-0">
          <h2 className="text-body font-bold text-ink">이 버전의 변화</h2>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="이 버전에서 뭐가 달라졌는지 적어두세요"
            className="min-h-[160px] flex-1 resize-none rounded-row border border-hairline bg-canvas p-md text-body text-ink outline-none transition-colors focus:border-border-med placeholder:text-muted"
          />
          <div className="flex items-center justify-between">
            <span
              className="text-chip text-muted transition-opacity"
              aria-live="polite"
              style={{ opacity: savedAt ? 1 : 0 }}
            >
              {savedAt ?? "·"}
            </span>
            <button
              type="button"
              onClick={save}
              className="inline-flex h-9 items-center rounded-ghost bg-ink px-lg text-chip font-medium text-on-ink transition-colors hover:bg-ink-strong"
            >
              저장
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
