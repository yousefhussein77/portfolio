import { usePortfolio } from '../context/PortfolioContext.jsx'
import { ChevronUpIcon } from './Icons.jsx'

export default function Footer() {
  const { t } = usePortfolio()

  return (
    <footer className="border-t border-line bg-bg-elevated py-8 text-center text-body sm:py-11">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6">
        <a
          href="#home"
          className="group inline-flex flex-col items-center gap-1 text-xs font-extrabold uppercase tracking-[0.22em] text-heading transition hover:text-accent"
        >
          <ChevronUpIcon className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-1" />
          <span>{t.footer.backToTop}</span>
        </a>

        <p className="mt-5 text-xs text-body sm:mt-6">
          <strong className="font-bold text-heading">@{new Date().getFullYear()} {t.name}</strong>{' '}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
