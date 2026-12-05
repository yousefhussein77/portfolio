import { usePortfolio } from '../context/PortfolioContext.jsx'
import SectionShell from './SectionShell.jsx'
import { BriefcaseIcon, CapIcon } from './Icons.jsx'

export default function Experience() {
  const { t } = usePortfolio()
  const { items, workLabel, educationLabel } = t.experience

  return (
    <SectionShell id="experience">
      <ol className="mx-auto grid max-w-4xl gap-5 sm:gap-6">
        {items.map((item) => {
          const isEdu = item.type === 'education'
          const Icon = isEdu ? CapIcon : BriefcaseIcon
          const meta = [item.org, item.location].filter(Boolean).join(' · ')

          return (
            <li
              key={`${item.role}-${item.period}`}
              className="rounded-xl border border-line bg-surface p-5 text-start transition-colors hover:border-accent/60 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-accent/15 text-accent sm:h-11 sm:w-11">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <time className="font-mono text-xs font-extrabold uppercase tracking-wider text-accent sm:text-sm">
                    {item.period}
                  </time>
                </div>
                <span className="rounded border border-line bg-bg px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-secondary sm:text-xs">
                  {isEdu ? educationLabel : workLabel}
                </span>
              </div>

              <h3 className="mt-3.5 text-base font-extrabold text-heading sm:text-xl">
                {item.role}
              </h3>
              {meta && (
                <p className="mt-1 text-xs font-semibold text-secondary sm:text-sm">{meta}</p>
              )}
              <p className="mt-2.5 text-xs leading-relaxed text-body sm:text-sm">
                {item.description}
              </p>
            </li>
          )
        })}
      </ol>
    </SectionShell>
  )
}
