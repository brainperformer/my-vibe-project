import Link from "next/link";
import { ChevronLeft, Folder } from "lucide-react";

/*
  S002 목록 뷰 placeholder.
  S001 시작 화면의 [폴더 연결하기] 흐름이 끊기지 않도록 둔 최소 진입점이다.
  실제 목록 뷰는 이후 mockup-build S002에서 구현한다.
*/
export default function ListPlaceholder() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="flex items-center gap-md border-b border-hairline px-base py-base sm:px-xl">
        <span className="text-[20px] font-bold tracking-tight text-ink">
          Protree
        </span>
        <span className="inline-flex items-center gap-xs text-chip text-muted">
          <Folder size={16} strokeWidth={1.5} aria-hidden />
          ~/proto/landing
        </span>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-base pb-xxl text-center">
        <p className="text-body text-ink">
          폴더를 연결했어요. 목록 뷰는 곧 이어집니다.
        </p>
        <p className="mt-sm text-chip text-muted">
          (S002 목록 뷰 — 다음 단계에서 만들어요)
        </p>
        <Link
          href="/"
          className="mt-lg inline-flex h-9 items-center gap-xs rounded-ghost border border-ink-strong/60 px-base text-chip font-light text-ink-strong transition-colors hover:bg-fill"
        >
          <ChevronLeft size={16} strokeWidth={1.5} aria-hidden />
          시작 화면으로
        </Link>
      </main>
    </div>
  );
}
