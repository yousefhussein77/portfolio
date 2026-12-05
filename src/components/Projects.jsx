import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { projectMeta } from '../data/portfolioData.js'
import { ProjectVisual } from './ProjectMockups.jsx'
import { ArrowUpRightIcon, LockIcon } from './Icons.jsx'

function ProjectCard({ project, meta, labels, featured, index }) {
  const headingId = `project-${meta.id}`

  return (
    <article
      aria-labelledby={headingId}
      className={`flex flex-col gap-5 rounded-xl border border-line bg-surface p-4 text-start transition-colors hover:border-accent/60 sm:gap-6 sm:p-7 ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-9' : ''
      }`}
    >
      <div className={`min-w-0 ${featured ? 'lg:col-span-7' : ''}`}>
        <ProjectVisual meta={meta} title={project.title} labels={labels} />
      </div>

      <div className={`flex min-w-0 flex-1 flex-col ${featured ? 'lg:col-span-5' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-extrabold tracking-[0.2em] text-accent sm:text-sm">
            0{index + 1}
          </span>
          {meta.domain ? (
            <a
              href={meta.url}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono text-xs text-secondary transition-colors hover:text-accent"
            >
              {meta.domain}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent">
              <LockIcon className="h-3 w-3" />
              {labels.enterprise}
            </span>
          )}
        </div>

        <h3
          id={headingId}
          className="mt-2.5 text-lg font-extrabold leading-snug text-heading sm:text-2xl"
        >
          {project.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-body sm:text-sm">{project.summary}</p>

        <dl className="mt-4 space-y-2.5 text-xs leading-relaxed sm:mt-5 sm:space-y-3 sm:text-sm">
          <div className="rounded-lg border border-line bg-bg/70 p-3 sm:p-3.5">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent sm:text-xs">
              {labels.challenge}
            </dt>
            <dd className="mt-1 text-body">{project.challenge}</dd>
          </div>
          <div className="rounded-lg border border-line bg-bg/70 p-3 sm:p-3.5">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent sm:text-xs">
              {labels.solution}
            </dt>
            <dd className="mt-1 text-body">{project.solution}</dd>
          </div>
        </dl>

        <div className="mt-4 sm:mt-5">
          <h4 className="sr-only">{labels.stack}</h4>
          <ul className="flex flex-wrap gap-1.5 sm:gap-2">
            {meta.stack.map((s) => (
              <li
                key={s}
                dir="ltr"
                className="rounded border border-line bg-bg px-2 py-0.5 font-mono text-[10px] font-semibold text-secondary sm:px-2.5 sm:py-1 sm:text-xs"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-5 sm:pt-6">
          {meta.url ? (
            <a
              href={meta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-x-[3px] border-accent px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading transition hover:bg-accent hover:text-accent-contrast"
            >
              <span>{labels.liveDemo}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 border-x-[3px] border-line px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">
              <LockIcon className="h-3.5 w-3.5" />
              {labels.enterprise}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = usePortfolio()
  const { title, intro, outro, items, filters, labels } = t.projects
  const [filter, setFilter] = useState('all')

  const visible = items
    .map((project, i) => ({ project, meta: projectMeta[i], index: i }))
    .filter(({ meta }) => filter === 'all' || meta.category === filter)

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-bg-elevated">
      {/* Figma 1:900 Portfolio Header Banner */}
      <div
        className="border-b border-line py-12 text-center sm:py-18"
        style={{
          background:
            'radial-gradient(36rem 14rem at 50% 50%, rgba(94, 234, 212, 0.14), transparent 75%), #071318',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="projects-title" className="section-box-title text-lg sm:text-2xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xs text-body sm:text-sm">{intro}</p>
        </div>
      </div>

      {/* Figma 1:901 Interactive Filterbar */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div role="tablist" aria-label={title} className="mx-auto flex max-w-lg justify-center border-b border-line">
          {filters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`flex-1 cursor-pointer border-b-2 px-3 py-3 text-[11px] font-extrabold uppercase tracking-wider transition-colors sm:text-xs ${
                  active
                    ? 'border-accent text-accent'
                    : 'border-transparent text-secondary hover:text-heading'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>

        {/* Projects Showcase */}
        <div className="mt-8 grid gap-6 pb-10 sm:mt-10 sm:pb-16 lg:grid-cols-2">
          {visible.map(({ project, meta, index }) => (
            <ProjectCard
              key={meta.id}
              project={project}
              meta={meta}
              labels={labels}
              featured={filter === 'all' && index === 0}
              index={index}
            />
          ))}
        </div>

        <p className="pb-12 text-center text-xs font-bold tracking-wide text-heading sm:pb-16 sm:text-sm">
          {outro}
        </p>
      </div>
    </section>
  )
}
