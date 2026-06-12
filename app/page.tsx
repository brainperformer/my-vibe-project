"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Folder, FolderTree, Loader2, Lock } from "lucide-react";

export default function StartScreen() {
  const router = useRouter();
  const [connecting, setConnecting] = useState(false);

  // Mockup: real folder picking (File System Access API) is out of scope.
  // We mimic the OS-dialog → short transition → list view (S002) flow.
  function handleConnect() {
    if (connecting) return;
    setConnecting(true);
    window.setTimeout(() => {
      router.push("/list");
    }, 900);
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* Header — folder not connected yet, so wordmark only (no path / toggle) */}
      <header className="flex items-center px-base py-lg sm:px-xl">
        <span className="text-[20px] font-bold tracking-tight text-ink">
          Protree
        </span>
      </header>

      {/* Hero — single centered value + one action */}
      <main className="flex flex-1 flex-col items-center justify-center px-base pb-[18vh]">
        <div className="flex w-full max-w-[34rem] flex-col items-center text-center">
          <FolderTree
            className="text-ink"
            size={48}
            strokeWidth={1.5}
            aria-hidden
          />

          <h1 className="mt-lg text-display font-bold text-ink-strong">
            Protree
          </h1>

          <p className="mt-md text-body text-ink">
            내 폴더 속 HTML 버전들을, 트리로.
          </p>

          <button
            type="button"
            onClick={handleConnect}
            disabled={connecting}
            aria-busy={connecting}
            className="mt-xl inline-flex h-12 items-center justify-center gap-sm rounded-ghost bg-ink px-lg text-body font-medium text-on-ink transition-colors hover:bg-ink-strong disabled:cursor-default disabled:bg-muted"
          >
            {connecting ? (
              <>
                <Loader2 size={18} strokeWidth={2} className="animate-spin" />
                폴더를 살펴보는 중이에요
              </>
            ) : (
              <>
                <Folder size={18} strokeWidth={2} />
                폴더 연결하기
              </>
            )}
          </button>

          <p className="mt-lg inline-flex items-center gap-xs text-chip text-muted">
            <Lock size={16} strokeWidth={1.5} aria-hidden />
            로컬에서 바로 — 업로드·로그인 없음
          </p>
        </div>
      </main>
    </div>
  );
}
