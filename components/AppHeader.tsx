import Link from "next/link";
import { Folder, Search } from "lucide-react";
import { FOLDER_PATH } from "@/lib/mockData";

/*
  연결된 폴더 화면(S002 목록 · S004 트리)이 공유하는 상단 크롬.
  [목록]/[트리]는 같은 폴더의 두 관점 — 활성은 색이 아니라 weight + 밑줄로 표시
  (DESIGN.md 원칙 3: weight signals state).
*/
export default function AppHeader({ active }: { active: "list" | "tree" }) {
  return (
    <header className="flex items-center gap-base border-b border-hairline px-base py-md sm:px-xl">
      <Link href="/" className="text-[20px] font-bold tracking-tight text-ink">
        Protree
      </Link>

      <span className="inline-flex items-center gap-xs text-chip text-muted">
        <Folder size={16} strokeWidth={1.5} aria-hidden />
        {FOLDER_PATH}
      </span>

      <nav className="ml-base flex items-center gap-base">
        <Toggle href="/list" label="목록" active={active === "list"} />
        <Toggle href="/tree" label="트리" active={active === "tree"} />
      </nav>

      <button
        type="button"
        aria-label="검색"
        className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-ghost text-ink transition-colors hover:bg-fill"
      >
        <Search size={18} strokeWidth={1.75} aria-hidden />
      </button>
    </header>
  );
}

function Toggle({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`border-b-2 pb-xs text-body transition-colors ${
        active
          ? "border-ink font-bold text-ink"
          : "border-transparent font-normal text-ink hover:border-hairline"
      }`}
    >
      {label}
    </Link>
  );
}
