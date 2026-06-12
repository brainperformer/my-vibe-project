"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown, Notebook, Search } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import LandingPreview from "@/components/LandingPreview";
import {
  TOTAL_COUNT,
  VERSIONS_BY_DATE,
  shortDate,
  type Version,
} from "@/lib/mockData";

/*
  S002 목록 뷰 — 정렬된 HTML 리스트 + 우측 미리보기.
  첫 aha: 흩어진 파일이 생성일순으로 정렬되어 뜬다.
*/
export default function ListView() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(VERSIONS_BY_DATE[0].id);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VERSIONS_BY_DATE;
    return VERSIONS_BY_DATE.filter((v) => v.name.toLowerCase().includes(q));
  }, [query]);

  const selected = useMemo(
    () => VERSIONS_BY_DATE.find((v) => v.id === selectedId),
    [selectedId],
  );

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader active="list" />

      {/* Sub-header: 정렬 토글 + 검색 */}
      <div className="flex flex-wrap items-center gap-base border-b border-hairline px-base py-sm sm:px-xl">
        <button
          type="button"
          className="inline-flex items-center gap-xs rounded-chip bg-fill px-md py-xs text-chip text-ink"
        >
          <ArrowUpDown size={14} strokeWidth={1.75} aria-hidden />
          생성일순
        </button>

        <label className="ml-auto flex items-center gap-xs border-b border-border-med pb-px text-ink">
          <Search size={16} strokeWidth={1.75} className="text-muted" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="파일명으로 찾기"
            className="w-44 bg-transparent text-chip text-ink outline-none placeholder:text-muted"
          />
        </label>
      </div>

      <div className="grid flex-1 grid-cols-1 md:grid-cols-[minmax(0,340px)_1fr]">
        {/* 좌: 파일 리스트 */}
        <div className="flex flex-col border-b border-hairline md:border-b-0 md:border-r">
          <ul className="flex-1 overflow-y-auto p-sm">
            {rows.map((v) => (
              <li key={v.id}>
                <ListRow
                  version={v}
                  selected={v.id === selectedId}
                  onSelect={() => setSelectedId(v.id)}
                  onOpen={() => router.push(`/viewer/${v.id}`)}
                />
              </li>
            ))}
            {rows.length === 0 && (
              <li className="px-md py-xl text-center text-chip text-muted">
                “{query}”와 맞는 파일이 없어요.
              </li>
            )}
          </ul>
          <div className="border-t border-hairline px-md py-sm text-chip text-muted">
            총 {TOTAL_COUNT}개 · {rows.length}개 표시
          </div>
        </div>

        {/* 우: 선택 항목 미리보기 */}
        <div className="flex flex-col items-center justify-center gap-base bg-surface-2 p-lg">
          {selected ? (
            <>
              <button
                type="button"
                onClick={() => router.push(`/viewer/${selected.id}`)}
                className="aspect-[16/10] w-full max-w-[640px] overflow-hidden rounded-card border border-hairline bg-canvas text-left transition-colors hover:border-border-med"
                aria-label={`${selected.name} 열기`}
              >
                <LandingPreview data={selected.preview} compact />
              </button>
              <div className="text-center">
                <p className="text-body text-ink">{selected.name}</p>
                <p className="mt-xs text-chip text-muted">
                  {shortDate(selected.date)} · 클릭하면 전체로 열려요
                </p>
              </div>
            </>
          ) : (
            <p className="text-chip text-muted">
              왼쪽에서 버전을 골라 미리 봐요.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ListRow({
  version,
  selected,
  onSelect,
  onOpen,
}: {
  version: Version;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      aria-current={selected ? "true" : undefined}
      className={`flex w-full items-center gap-sm rounded-row px-md py-sm text-left transition-colors ${
        selected ? "bg-fill" : "hover:bg-surface-2"
      }`}
    >
      <span
        className={`min-w-0 flex-1 truncate text-body text-ink ${
          selected ? "font-bold" : "font-normal"
        }`}
      >
        {version.name}
      </span>
      {version.memo && (
        <Notebook
          size={15}
          strokeWidth={1.75}
          className="shrink-0 text-muted"
          aria-label="메모 있음"
        />
      )}
      <span className="shrink-0 text-chip tabular-nums text-muted">
        {shortDate(version.date)}
      </span>
    </button>
  );
}
