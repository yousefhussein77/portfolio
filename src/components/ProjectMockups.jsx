import { LockIcon, ShieldIcon } from './Icons.jsx'

function BrowserFrame({ url, badge, viewportClass = 'h-[220px] sm:h-[270px]', children }) {
  return (
    <div className="group/frame overflow-hidden rounded-lg border border-abyss-border bg-[#071318] shadow-xl shadow-black/35 transition-colors hover:border-accent/60">
      <div className="flex items-center gap-2.5 border-b border-abyss-border bg-[#0D2026] px-3 py-2 sm:gap-3 sm:px-3.5 sm:py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-secondary/40 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-secondary/40 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-accent/80 sm:h-2.5 sm:w-2.5" />
        </div>
        <div
          dir="ltr"
          className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded border border-abyss-border bg-[#071318] px-2.5 py-0.5 font-mono text-[10px] text-abyss-body sm:px-3 sm:py-1 sm:text-[11px]"
        >
          <LockIcon width={11} height={11} className="shrink-0 text-accent" />
          <span className="truncate">{url}</span>
        </div>
        {badge && (
          <span
            dir="ltr"
            className="hidden shrink-0 items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent sm:inline-flex"
          >
            <ShieldIcon width={11} height={11} />
            {badge}
          </span>
        )}
      </div>
      <div className={`relative w-full overflow-hidden bg-[#0D2026] ${viewportClass}`}>
        {children}
      </div>
    </div>
  )
}

function ScrollablePagePreview({ meta, title, labels }) {
  return (
    <BrowserFrame
      url={meta.url}
      badge={meta.badge}
      viewportClass="h-[220px] [--frame-h:220px] sm:h-[270px] sm:[--frame-h:270px]"
    >
      <img
        src={meta.image}
        alt={`${title} — ${meta.domain}`}
        width={meta.imageWidth ?? 1152}
        height={meta.imageHeight ?? 4000}
        loading="lazy"
        decoding="async"
        style={{ '--scroll-duration': meta.scrollDuration ?? '26s' }}
        className="project-scroll-img block h-auto w-full select-none object-top"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#071318]/65 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#183640] bg-[#071318]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F0F9FA] shadow-md backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4] motion-safe:animate-pulse group-hover/frame:animate-none group-hover/frame:bg-[#7FA6AD]" />
        <span className="group-hover/frame:hidden">{labels?.liveScroll ?? 'Live Scroll Preview'}</span>
        <span className="hidden text-[#94B0B7] group-hover/frame:inline">
          {labels?.pausedOnHover ?? 'Paused'}
        </span>
      </div>
    </BrowserFrame>
  )
}

function AlmorisiEnterpriseCard({ meta, title }) {
  const modules = meta.modules ?? ['HR', 'ERP', 'E-Commerce', 'Delivery']

  return (
    <BrowserFrame
      url="enterprise.almorisi.internal"
      badge="Private Ecosystem"
      viewportClass="h-[220px] sm:h-[270px]"
    >
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-white p-3.5 sm:p-5">
        {/* Top status bar */}
        <div className="relative flex items-center justify-between gap-2" dir="ltr">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#183640]/20 bg-[#071318] px-2.5 py-1 font-mono text-[10px] text-[#F0F9FA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
            Multi-Company Core
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#0F766E]">
            Web · API · Mobile
          </span>
        </div>

        {/* Wide Official Almorisi Exchange Banner on pure white background */}
        <div className="relative my-auto flex items-center justify-center px-2 py-2 sm:px-4">
          <img
            src={meta.logo}
            alt={`${title} — Almorisi Group logo`}
            width="1024"
            height="361"
            decoding="async"
            className="max-h-[105px] w-full max-w-[360px] object-contain sm:max-h-[125px]"
          />
        </div>

        {/* Bottom system module tags */}
        <ul dir="ltr" className="relative grid grid-cols-4 gap-1.5 sm:gap-2">
          {modules.map((mod) => (
            <li
              key={mod}
              className="flex items-center justify-center rounded-lg border border-[#183640] bg-[#071318] px-1.5 py-1 text-center font-mono text-[9px] font-semibold text-[#5EEAD4] sm:px-2 sm:py-1.5 sm:text-[11px]"
            >
              {mod}
            </li>
          ))}
        </ul>
      </div>
    </BrowserFrame>
  )
}

export function ProjectVisual({ meta, title, labels }) {
  if (meta.id === 'almorisi') {
    return <AlmorisiEnterpriseCard meta={meta} title={title} />
  }
  return <ScrollablePagePreview meta={meta} title={title} labels={labels} />
}
