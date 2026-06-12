"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeftRight, ChevronLeft } from "lucide-react";
import LandingPreview from "@/components/LandingPreview";
import {
  getVersion,
  shortDate,
  VERSIONS_BY_DATE,
  type Version,
} from "@/lib/mockData";

/*
  S005 비교 뷰 — 두 버전을 좌우로 띄워 차이를 눈으로 + 각 메모 동시 노출.
  판단은 강요하지 않는다(winner 배지 없음). 동일 버전 선택은 막는다.
*/
export default function ComparePage() {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <CompareView />
    </Suspense>
  );
}

function CompareView() {
  const params = useSearchParams();
  const initA = params.get("a") ?? VERSIONS_BY_DATE[1].id;
  const initB = params.get("b") ?? VERSIONS_BY_DATE[0].id;

  const [aId, setAId] = useState(initA);
  const [bId, setBId] = useState(initB);

  const a = getVersion(aId);
  const b = getVersion(bId);
  const same = aId === bId;

  function swap() {
    setAId(bId);
    setBId(aId);
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* Header: 복귀 + 좌/우 드롭다운 + 교차 */}
      <header className="flex items-center gap-base border-b border-hairline px-base py-md sm:px-xl">
        <Link
          href="/tree"
          className="inline-flex items-center gap-xs text-chip text-muted transition-colors hover:text-ink"
        >
          <ChevronLeft size={16} strokeWidth={1.75} aria-hidden />
          트리
        </Link>

        <div className="ml-base flex flex-1 items-center justify-center gap-md">
          <VersionPicker value={aId} onChange={setAId} />
          <button
            type="button"
            onClick={swap}
            aria-label="좌우 교체"
            className="inline-flex h-9 w-9 items-center justify-center rounded-ghost border border-hairline text-ink transition-colors hover:bg-fill"
          >
            <ArrowLeftRight size={16} strokeWidth={1.75} aria-hidden />
          </button>
          <VersionPicker value={bId} onChange={setBId} />
        </div>
      </header>

      {/* 비교 톤 안내 */}
      <p className="border-b border-hairline px-base py-sm text-center text-chip text-muted sm:px-xl">
        두 버전을 나란히 놓았어요. 차이가 보이시나요?
      </p>

      {same ? (
        <div className="flex flex-1 items-center justify-center p-lg text-center">
          <p className="text-body text-ink">
            서로 다른 두 버전을 골라볼까요?
          </p>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
          <Panel version={a} side="left" />
          <Panel version={b} side="right" />
        </div>
      )}
    </div>
  );
}

function Panel({
  version,
  side,
}: {
  version: Version | undefined;
  side: "left" | "right";
}) {
  if (!version) {
    return (
      <div className="flex items-center justify-center bg-surface-2 p-lg text-center text-chip text-muted">
        이 파일은 열어볼 수 없었어요. 다른 버전을 골라볼까요?
      </div>
    );
  }
  return (
    <div
      className={`flex flex-col bg-surface-2 ${
        side === "left" ? "md:border-r md:border-hairline" : ""
      }`}
    >
      <div className="flex items-center justify-center p-lg">
        <div className="aspect-[16/10] w-full max-w-[560px] overflow-hidden rounded-card border border-hairline bg-canvas">
          <LandingPreview data={version.preview} />
        </div>
      </div>
      <div className="border-t border-hairline bg-canvas px-lg py-md">
        <p className="text-chip text-muted">
          {version.name} · {shortDate(version.date)}
        </p>
        <p className="mt-xs text-body text-ink">
          {version.memo ?? "메모가 아직 없어요."}
        </p>
      </div>
    </div>
  );
}

function VersionPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-ghost border border-hairline bg-canvas px-md py-xs text-chip font-bold text-ink outline-none transition-colors hover:border-border-med"
    >
      {VERSIONS_BY_DATE.map((v) => (
        <option key={v.id} value={v.id}>
          {v.name}
        </option>
      ))}
    </select>
  );
}
