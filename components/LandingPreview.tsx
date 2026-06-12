import type { LandingPreview as LandingPreviewData } from "@/lib/mockData";

/*
  더미 "HTML 렌더" — 실제 임의 HTML 렌더(iframe sandbox)는 비범위라,
  버전마다 다르게 보이는 가짜 랜딩페이지를 그려 비교 뷰가 의미를 갖게 한다.
  여기서만 색을 쓴다(사용자 콘텐츠가 색을 지님 — DESIGN.md 원칙 5).
*/
export default function LandingPreview({
  data,
  compact = false,
}: {
  data: LandingPreviewData;
  compact?: boolean;
}) {
  const { hue, hueSoft, headline, sub, ctaText, ctaPosition, layout } = data;

  const cta = (
    <span
      className="inline-flex items-center justify-center rounded-md font-semibold text-white"
      style={{
        background: hue,
        padding: compact ? "6px 12px" : "12px 22px",
        fontSize: compact ? 11 : 15,
      }}
    >
      {ctaText}
    </span>
  );

  const justify =
    ctaPosition === "top"
      ? "flex-start"
      : ctaPosition === "bottom"
        ? "flex-end"
        : "center";

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      {/* 가짜 사이트 상단바 */}
      <div
        className="flex items-center justify-between"
        style={{
          background: hue,
          padding: compact ? "6px 10px" : "10px 18px",
        }}
      >
        <span
          className="font-bold text-white"
          style={{ fontSize: compact ? 10 : 14 }}
        >
          Acme
        </span>
        <span
          className="hidden gap-3 sm:flex"
          style={{ color: "rgba(255,255,255,0.85)", fontSize: compact ? 8 : 12 }}
        >
          <span>제품</span>
          <span>가격</span>
          <span>문의</span>
        </span>
        {ctaPosition === "top" && <span>{cta}</span>}
      </div>

      {/* hero */}
      <div
        className="flex flex-1"
        style={{ background: hueSoft }}
      >
        {layout === "split" ? (
          <div className="flex w-full items-stretch">
            <div
              className="flex flex-1 flex-col"
              style={{
                justifyContent: justify,
                padding: compact ? "14px" : "32px",
                gap: compact ? 6 : 14,
              }}
            >
              <h2
                className="font-bold"
                style={{ color: hue, fontSize: compact ? 15 : 30, lineHeight: 1.2 }}
              >
                {headline}
              </h2>
              {sub && (
                <p style={{ color: "#444", fontSize: compact ? 9 : 15 }}>{sub}</p>
              )}
              {ctaPosition !== "top" && <div>{cta}</div>}
            </div>
            <div
              className="flex-1"
              style={{
                background: hue,
                opacity: 0.18,
                margin: compact ? 10 : 24,
                borderRadius: compact ? 8 : 16,
              }}
            />
          </div>
        ) : (
          <div
            className="flex w-full flex-col items-center text-center"
            style={{
              justifyContent: justify,
              padding: compact ? "14px" : "40px",
              gap: compact ? 6 : 16,
            }}
          >
            <h2
              className="font-bold"
              style={{ color: hue, fontSize: compact ? 16 : 34, lineHeight: 1.2 }}
            >
              {headline}
            </h2>
            {sub && (
              <p style={{ color: "#444", fontSize: compact ? 9 : 16 }}>{sub}</p>
            )}
            {ctaPosition !== "top" && <div>{cta}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
