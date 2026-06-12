"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Columns2, ExternalLink, Notebook } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { VERSIONS, type Version } from "@/lib/mockData";

/*
  S004 트리 뷰 — 계보 플로우차트 + 손으로 분기 잇기.
  · 미연결 노드(v201/v202)를 끌어 부모에 드롭하면 연결선이 생긴다.
  · 노드 1개 선택 → 열기(S003), 2개 선택 → 나란히 비교(S005).
  자식당 부모 1개(트리 고정), 순환·자기연결은 막는다.
*/

const COL_W = 190;
const ROW_H = 78;
const NODE_W = 150;
const NODE_H = 48;
const PAD_X = 32;
const PAD_Y = 28;

type Links = Record<string, string | null>;

export default function TreeView() {
  const router = useRouter();

  // 부모 관계 로컬 상태 (시드값에서 시작 — 영속 저장은 비범위)
  const [links, setLinks] = useState<Links>(() =>
    Object.fromEntries(VERSIONS.map((v) => [v.id, v.parentId])),
  );
  const [selected, setSelected] = useState<string[]>([]);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  function childrenOf(id: string, l: Links) {
    return VERSIONS.filter((v) => l[v.id] === id);
  }

  // 순환 방지: target이 dragId의 후손이면 안 됨
  function isDescendant(targetId: string, ofId: string, l: Links): boolean {
    let cur: string | null = targetId;
    const guard = new Set<string>();
    while (cur) {
      if (cur === ofId) return true;
      if (guard.has(cur)) break;
      guard.add(cur);
      cur = l[cur] ?? null;
    }
    return false;
  }

  function canConnect(childId: string, parentId: string): boolean {
    if (childId === parentId) return false; // 자기 자신
    if (links[childId]) return false; // 이미 부모 있음(자식당 부모 1개)
    if (isDescendant(parentId, childId, links)) return false; // 순환
    return true;
  }

  function flash(msg: string) {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }

  function connect(childId: string, parentId: string) {
    if (!canConnect(childId, parentId)) {
      flash("여긴 이을 수 없어요.");
      return;
    }
    setLinks((prev) => ({ ...prev, [childId]: parentId }));
    const count = childrenOf(parentId, links).length + 1;
    const parent = VERSIONS.find((v) => v.id === parentId);
    flash(`${parent?.id ?? "이 버전"}에서 분기 ${count}개, 이어졌어요.`);
  }

  function toggleSelect(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 2
          ? [prev[1], id]
          : [...prev, id],
    );
  }

  // 레이아웃: 연결된 트리(루트가 자식을 가짐) + 미연결 노드 분리
  const { positions, connected, unconnected, width, height } = useMemo(() => {
    const childMap = (id: string) => VERSIONS.filter((v) => links[v.id] === id);
    const inTree = (v: Version) =>
      links[v.id] !== null || childMap(v.id).length > 0;

    const roots = VERSIONS.filter((v) => links[v.id] === null && inTree(v));
    const pos: Record<string, { col: number; row: number }> = {};
    let cursor = 0;

    const place = (v: Version, depth: number) => {
      const kids = childMap(v.id);
      if (kids.length === 0) {
        pos[v.id] = { col: depth, row: cursor++ };
      } else {
        kids.forEach((k) => place(k, depth + 1));
        const rows = kids.map((k) => pos[k.id].row);
        pos[v.id] = {
          col: depth,
          row: (Math.min(...rows) + Math.max(...rows)) / 2,
        };
      }
    };
    roots.forEach((r) => place(r, 0));

    const connectedIds = Object.keys(pos);
    const maxCol = Math.max(0, ...connectedIds.map((id) => pos[id].col));
    const maxRow = Math.max(0, ...connectedIds.map((id) => pos[id].row));

    return {
      positions: pos,
      connected: connectedIds,
      unconnected: VERSIONS.filter((v) => !pos[v.id]),
      width: PAD_X * 2 + maxCol * COL_W + NODE_W,
      height: PAD_Y * 2 + maxRow * ROW_H + NODE_H,
    };
  }, [links]);

  const xy = (id: string) => {
    const p = positions[id];
    return { x: PAD_X + p.col * COL_W, y: PAD_Y + p.row * ROW_H };
  };

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader active="tree" />

      {/* 안내 / 액션 바 */}
      <div className="flex min-h-[44px] flex-wrap items-center gap-base border-b border-hairline px-base py-sm sm:px-xl">
        {selected.length === 0 && (
          <p className="text-chip text-muted">
            노드를 끌어 부모에 붙이면 이어져요 · 클릭으로 골라 열거나 비교해요
          </p>
        )}
        {selected.length === 1 && (
          <>
            <span className="text-chip text-ink">
              {selected[0]} 선택됨
            </span>
            <button
              type="button"
              onClick={() => router.push(`/viewer/${selected[0]}`)}
              className="inline-flex h-8 items-center gap-xs rounded-ghost border border-hairline px-md text-chip text-ink transition-colors hover:bg-fill"
            >
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden />
              열기
            </button>
            <span className="text-chip text-muted">하나 더 고르면 비교해요</span>
          </>
        )}
        {selected.length === 2 && (
          <>
            <span className="text-chip text-ink">
              {selected[0]} · {selected[1]}
            </span>
            <button
              type="button"
              onClick={() =>
                router.push(`/compare?a=${selected[0]}&b=${selected[1]}`)
              }
              className="inline-flex h-8 items-center gap-xs rounded-ghost bg-ink px-md text-chip font-medium text-on-ink transition-colors hover:bg-ink-strong"
            >
              <Columns2 size={14} strokeWidth={1.75} aria-hidden />
              나란히 비교
            </button>
          </>
        )}
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => setSelected([])}
            className="ml-auto text-chip text-muted transition-colors hover:text-ink"
          >
            선택 해제
          </button>
        )}
        <span
          className="text-chip text-accent transition-opacity"
          aria-live="polite"
          style={{ opacity: toast ? 1 : 0, marginLeft: "auto" }}
        >
          {toast ?? ""}
        </span>
      </div>

      {/* 캔버스 */}
      <div className="flex-1 overflow-auto bg-surface-2 p-lg">
        <div className="relative" style={{ width, height, minWidth: "100%" }}>
          {/* 연결선 */}
          <svg
            className="pointer-events-none absolute inset-0"
            width={width}
            height={height}
          >
            {connected.map((id) => {
              const parentId = links[id];
              if (!parentId || !positions[parentId]) return null;
              const p = xy(parentId);
              const c = xy(id);
              const x1 = p.x + NODE_W;
              const y1 = p.y + NODE_H / 2;
              const x2 = c.x;
              const y2 = c.y + NODE_H / 2;
              const mx = (x1 + x2) / 2;
              return (
                <path
                  key={id}
                  d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke="#d3d3d3"
                  strokeWidth={1.5}
                />
              );
            })}
          </svg>

          {/* 연결된 노드 */}
          {connected.map((id) => {
            const v = VERSIONS.find((x) => x.id === id)!;
            const { x, y } = xy(id);
            return (
              <Node
                key={id}
                version={v}
                style={{ left: x, top: y }}
                selected={selected.includes(id)}
                dropTarget={dropTarget === id}
                onClick={() => toggleSelect(id)}
                onDoubleClick={() => router.push(`/viewer/${id}`)}
                draggable
                onDragStart={() => setDragId(id)}
                onDragEnd={() => {
                  setDragId(null);
                  setDropTarget(null);
                }}
                onDragOver={(e) => {
                  if (dragId && canConnect(dragId, id)) {
                    e.preventDefault();
                    setDropTarget(id);
                  }
                }}
                onDragLeave={() =>
                  setDropTarget((t) => (t === id ? null : t))
                }
                onDrop={() => {
                  if (dragId) connect(dragId, id);
                  setDropTarget(null);
                  setDragId(null);
                }}
              />
            );
          })}
        </div>

        {/* 미연결 트레이 */}
        {unconnected.length > 0 && (
          <div className="mt-base rounded-card border border-dashed border-hairline bg-canvas p-base">
            <p className="mb-sm text-chip text-muted">
              아직 연결 안 됨 — 노드를 끌어 위 트리의 부모에 붙이세요
            </p>
            <div className="flex flex-wrap gap-base">
              {unconnected.map((v) => (
                <Node
                  key={v.id}
                  version={v}
                  inline
                  selected={selected.includes(v.id)}
                  dropTarget={false}
                  onClick={() => toggleSelect(v.id)}
                  onDoubleClick={() => router.push(`/viewer/${v.id}`)}
                  draggable
                  onDragStart={() => setDragId(v.id)}
                  onDragEnd={() => setDragId(null)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Node({
  version,
  style,
  inline = false,
  selected,
  dropTarget,
  ...handlers
}: {
  version: Version;
  style?: React.CSSProperties;
  inline?: boolean;
  selected: boolean;
  dropTarget: boolean;
} & React.HTMLAttributes<HTMLButtonElement> & { draggable?: boolean }) {
  return (
    <button
      type="button"
      style={{
        ...(inline ? {} : { position: "absolute", width: NODE_W, height: NODE_H }),
        ...style,
      }}
      className={`flex items-center gap-xs rounded-row border bg-canvas px-md text-left transition-colors ${
        inline ? "h-12" : ""
      } ${
        dropTarget
          ? "border-accent ring-1 ring-accent"
          : selected
            ? "border-ink ring-1 ring-ink"
            : "border-border-med hover:border-ink"
      }`}
      {...handlers}
    >
      <span
        className={`min-w-0 flex-1 truncate text-chip text-ink ${
          selected ? "font-bold" : "font-normal"
        }`}
      >
        {version.id}
      </span>
      {version.branchLabel && (
        <span className="shrink-0 rounded-chip bg-fill px-sm py-px text-[11px] text-muted">
          {version.branchLabel}
        </span>
      )}
      {version.memo && (
        <Notebook
          size={13}
          strokeWidth={1.75}
          className="shrink-0 text-muted"
          aria-label="메모 있음"
        />
      )}
    </button>
  );
}
