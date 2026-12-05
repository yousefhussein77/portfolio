import { usePortfolio } from '../context/PortfolioContext.jsx'
import SectionShell from './SectionShell.jsx'
import { OrnamentalDivider, PhoneIcon, ServerIcon, ShieldIcon } from './Icons.jsx'

const serviceIcons = [ServerIcon, PhoneIcon, ShieldIcon]

export default function About() {
  const { t } = usePortfolio()
  const { services, exploreCta, facts, factsLabel } = t.about

  return (
    <SectionShell id="about" showOrnament={false}>
      <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-body sm:text-sm">
        {t.bio}
      </p>

      <div className="mt-7 flex justify-center sm:mt-9">
        <a
          href="#projects"
          className="inline-block border-x-[3px] border-accent px-6 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-heading transition hover:bg-accent hover:text-accent-contrast sm:text-sm"
        >
          {exploreCta}
        </a>
      </div>

      <OrnamentalDivider className="my-10 sm:my-14" />

      {/* Figma 1:894 3-Service Architecture (2 top, 1 centered below) */}
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        {services.map((srv, i) => {
          const Icon = serviceIcons[i] ?? ServerIcon
          const isThird = i === 2
          return (
            <div
              key={srv.title}
              className={`relative mx-auto max-w-md text-start ${isThird ? 'sm:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-line bg-surface text-accent sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-heading sm:text-base">
                  {srv.title}
                </h3>
              </div>
              <p className="mt-2.5 ps-12 text-xs leading-relaxed text-body sm:ps-14 sm:text-sm">
                {srv.text}
              </p>
            </div>
          )
        })}
      </div>

      <OrnamentalDivider className="my-10 sm:my-14" />

      <h3 className="sr-only">{factsLabel}</h3>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {facts.map(({ label, value }) => (
          <div key={label} className="rounded-lg border border-line bg-surface p-3 text-center sm:p-4">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-secondary sm:text-xs">
              {label}
            </dt>
            <dd className="mt-1 text-xs font-extrabold text-heading sm:text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  )
}
