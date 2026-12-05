import { usePortfolio } from '../context/PortfolioContext.jsx'
import { OrnamentalDivider } from './Icons.jsx'

export default function SectionShell({
  id,
  children,
  elevated = false,
  showOrnament = true,
  noContainer = false,
}) {
  const { t } = usePortfolio()
  const { title } = t[id]

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative isolate border-t border-line py-14 sm:py-24 ${
        elevated ? 'bg-bg-elevated' : 'bg-bg'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 id={`${id}-title`} className="section-box-title text-lg sm:text-2xl">
          {title}
        </h2>
        {showOrnament && <OrnamentalDivider className="mt-6 sm:mt-8" />}
      </div>

      {noContainer ? (
        <div className="mt-8 sm:mt-14">{children}</div>
      ) : (
        <div className="mx-auto mt-8 max-w-5xl px-4 sm:mt-14 sm:px-6">{children}</div>
      )}
    </section>
  )
}
