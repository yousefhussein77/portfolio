import { usePortfolio } from '../context/PortfolioContext.jsx'
import { AtSignIcon, DownloadIcon, GithubIcon, LinkedinIcon, MonogramLogo } from './Icons.jsx'

export default function Hero() {
  const { t } = usePortfolio()
  const { hero } = t

  const emailLink = t.socials.find((s) => s.id === 'email')
  const githubLink = t.socials.find((s) => s.id === 'github')
  const linkedinLink = t.socials.find((s) => s.id === 'linkedin')

  const heroSocials = [
    { id: 'email', label: emailLink.label, href: emailLink.href, Icon: AtSignIcon, ext: false },
    { id: 'github', label: githubLink.label, href: githubLink.href, Icon: GithubIcon, ext: true },
    { id: 'linkedin', label: linkedinLink.label, href: linkedinLink.href, Icon: LinkedinIcon, ext: true },
  ]

  return (
    <section id="home" className="relative isolate overflow-hidden bg-bg">
      {/* Desktop Diagonal Surface Split (Figma 1:3 — #0D2026 surface vs #071318 abyss) */}
      <div
        aria-hidden="true"
        className="hero-diagonal-surface pointer-events-none absolute inset-0 hidden bg-surface lg:block"
      />

      {/* Subtle Oceanic Teal ambient glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 end-[6%] h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      {/* ───────── MOBILE HERO (Matches Figma Frame 43:44: Full Portrait + Slanted Dark Overlay) ───────── */}
      <div className="relative lg:hidden">
        <div className="relative flex min-h-[540px] flex-col justify-end overflow-hidden bg-bg pt-16 sm:min-h-[600px]">
          <img
            src={t.photo.cutout}
            alt={t.photo.alt}
            width="619"
            height="960"
            fetchPriority="high"
            decoding="async"
            className="mx-auto h-[420px] w-auto select-none object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.75)] sm:h-[480px]"
          />

          {/* Slanted overlay over lower portrait (Figma 45:7) */}
          <div className="mobile-hero-wedge relative z-20 -mt-28 border-t border-accent/25 bg-surface/95 px-5 pt-11 pb-7 backdrop-blur-md">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0 text-start">
                <p className="text-xs font-bold text-secondary sm:text-sm">{hero.greeting}</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
                  {t.name}
                </h1>
                <p className="mt-1.5 text-xs font-bold text-accent sm:text-sm">{t.title}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={t.cv.url}
                    download={t.cv.fileName}
                    className="inline-flex items-center gap-1.5 rounded bg-accent px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-accent-contrast transition hover:brightness-110"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    {hero.ctaSecondary}
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center border-x-2 border-heading px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-heading transition hover:border-accent hover:text-accent"
                  >
                    {hero.ctaPrimary}
                  </a>
                </div>
              </div>

              {/* Vertical stack of compact social icons (Figma 43:33–36) */}
              <ul className="flex shrink-0 flex-col gap-2.5">
                {heroSocials.map(({ id, label, href, Icon, ext }) => (
                  <li key={id}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex h-8 w-8 items-center justify-center rounded border border-line bg-bg text-heading transition hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── DESKTOP DIAGONAL SPLIT HERO (Matches Figma 1:3 in Deep Oceanic Teal) ───────── */}
      <div className="relative z-10 mx-auto hidden min-h-[650px] max-w-6xl grid-cols-12 items-center px-6 pt-20 lg:grid xl:min-h-[710px]">
        <div className="col-span-5 pe-6 text-start">
          <p className="text-xl font-bold text-secondary xl:text-2xl">{hero.greeting}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-heading xl:text-[3.1rem] xl:leading-[1.12]">
            {t.name}
          </h1>
          <p className="mt-3 text-base font-bold text-accent xl:text-lg">{t.title}</p>

          {/* 3 Iconic Square Raised Tiles (@, GitHub, LinkedIn) */}
          <ul className="mt-11 flex items-center gap-4">
            {heroSocials.map(({ id, label, href, Icon, ext }) => (
              <li key={id}>
                <a
                  href={href}
                  aria-label={label}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex h-12 w-12 items-center justify-center rounded border border-line bg-bg text-heading shadow-[0_6px_16px_rgba(0,0,0,0.35)] transition duration-200 hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>

          {/* Language-aware Download CV + View Projects */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={t.cv.url}
              download={t.cv.fileName}
              className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-accent-contrast shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <DownloadIcon className="h-4 w-4" />
              {hero.ctaSecondary}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center border-x-[3px] border-heading px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-heading transition hover:border-accent hover:text-accent"
            >
              {hero.ctaPrimary}
            </a>
          </div>
        </div>

        <div className="col-span-7 flex h-full items-end justify-center self-end pt-6 ps-10">
          <img
            src={t.photo.cutout}
            alt={t.photo.alt}
            width="619"
            height="960"
            fetchPriority="high"
            decoding="async"
            className="max-h-[555px] w-auto select-none object-contain object-bottom drop-shadow-[0_24px_42px_rgba(0,0,0,0.7)] xl:max-h-[610px]"
          />
        </div>
      </div>

      {/* ───────── EXECUTIVE SUMMARY BAND (Matches Figma 1:30 ITberries Strip + Tilted Monogram Watermark) ───────── */}
      <div className="relative z-20 overflow-hidden border-y border-line bg-bg-elevated px-4 py-9 sm:px-6 sm:py-12">
        {/* Giant rotated watermark monogram on the end edge (Figma 1:38) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -end-12 rotate-[-16deg] text-accent/[0.06] sm:-bottom-12 sm:-end-8"
        >
          <MonogramLogo decorative className="h-36 w-auto sm:h-48" />
        </div>

        <div className="relative mx-auto max-w-6xl text-start">
          <h2 className="ltr:font-mono text-sm font-extrabold uppercase tracking-[0.22em] text-heading sm:text-lg">
            {hero.bandTitle}
          </h2>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-body sm:text-sm">
            {t.valueProp}
          </p>
          <a
            href="#about"
            className="mt-5 inline-block border-x-[3px] border-accent px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-heading transition hover:bg-accent hover:text-accent-contrast sm:text-xs"
          >
            {hero.readMore}
          </a>
        </div>
      </div>
    </section>
  )
}
