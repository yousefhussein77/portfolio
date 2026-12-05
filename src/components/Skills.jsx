import { usePortfolio } from '../context/PortfolioContext.jsx'
import SectionShell from './SectionShell.jsx'
import { SiFilament } from 'react-icons/si'
import { FaCode } from 'react-icons/fa6'
import { TbApi } from 'react-icons/tb'
import { LuShieldCheck } from 'react-icons/lu'

// Official multi-color Devicon SVGs in /public/skills/ (borderless, matching reference)
const skillLogos = {
  PHP: { src: '/skills/php.svg' },
  Laravel: { src: '/skills/laravel.svg' },
  Filament: { Icon: SiFilament, color: '#FDAE4B' },
  Python: { src: '/skills/python.svg' },
  Flask: { src: '/skills/flask.svg' },
  'C# (.NET)': { src: '/skills/csharp.svg' },
  'REST APIs': { Icon: TbApi, color: '#5EEAD4' },
  Flutter: { src: '/skills/flutter.svg' },
  React: { src: '/skills/react.svg' },
  JavaScript: { src: '/skills/javascript.svg' },
  HTML5: { src: '/skills/html5.svg' },
  CSS3: { src: '/skills/css3.svg' },
  'Tailwind CSS': { src: '/skills/tailwind.svg' },
  Blade: { Icon: FaCode, color: '#FF5733' },
  MySQL: { src: '/skills/mysql.svg' },
  PostgreSQL: { src: '/skills/postgresql.svg' },
  'SQL Server': { src: '/skills/sqlserver.svg' },
  SQLite: { src: '/skills/sqlite.svg' },
  Git: { src: '/skills/git.svg' },
  GitHub: { src: '/skills/github.svg' },
  Docker: { src: '/skills/docker.svg' },
  Cloudflare: { src: '/skills/cloudflare.svg' },
  'Web Security Headers': { Icon: LuShieldCheck, color: '#5EEAD4' },
  'Linux/cPanel': { src: '/skills/linux.svg', secondarySrc: '/skills/cpanel.svg' },
}

function SkillTile({ name }) {
  const asset = skillLogos[name] ?? { Icon: FaCode, color: '#5EEAD4' }

  return (
    <li className="group flex flex-col items-center text-center">
      <div
        dir="ltr"
        className="flex h-14 items-center justify-center transition-transform duration-200 group-hover:-translate-y-1 sm:h-16"
      >
        {asset.src && asset.secondarySrc ? (
          <div className="flex items-center gap-2">
            <img
              src={asset.src}
              alt=""
              width="52"
              height="52"
              decoding="async"
              className="h-11 w-11 object-contain sm:h-13 sm:w-13"
            />
            <img
              src={asset.secondarySrc}
              alt=""
              width="52"
              height="52"
              decoding="async"
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
          </div>
        ) : asset.src ? (
          <img
            src={asset.src}
            alt=""
            width="64"
            height="64"
            decoding="async"
            className="h-13 w-13 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] sm:h-16 sm:w-16"
          />
        ) : (
          <asset.Icon
            aria-hidden="true"
            className="h-12 w-12 sm:h-14 sm:w-14"
            style={{ color: asset.color }}
          />
        )}
      </div>
      <span
        dir="ltr"
        className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-heading sm:mt-4 sm:text-xs sm:tracking-[0.16em]"
      >
        {name}
      </span>
    </li>
  )
}

export default function Skills() {
  const { t } = usePortfolio()

  return (
    <SectionShell id="skills" elevated showOrnament={false}>
      <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
        {t.skills.groups.map((group) => (
          <div key={group.id}>
            <h3 className="text-start text-sm font-extrabold uppercase tracking-[0.22em] text-heading sm:text-base">
              {group.title}:
            </h3>
            <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8 sm:mt-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-12">
              {group.items.map((item) => (
                <SkillTile key={item} name={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
