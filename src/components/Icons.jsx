import {
  FaAt,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
  FaWhatsapp,
} from 'react-icons/fa6'
import {
  LuArrowUpRight,
  LuBriefcase,
  LuChevronsUp,
  LuDownload,
  LuGlobe,
  LuGraduationCap,
  LuLock,
  LuMenu,
  LuServer,
  LuShieldCheck,
  LuSmartphone,
  LuX,
} from 'react-icons/lu'

const wrap = (Icon, defaults = {}) => (props) => (
  <Icon aria-hidden="true" focusable="false" {...defaults} {...props} />
)

export const MenuIcon = wrap(LuMenu, { size: 20 })
export const CloseIcon = wrap(LuX, { size: 20 })
export const DownloadIcon = wrap(LuDownload, { size: 18 })
export const GlobeIcon = wrap(LuGlobe, { size: 16 })
export const ArrowUpRightIcon = wrap(LuArrowUpRight, { size: 18 })
export const LockIcon = wrap(LuLock, { size: 16 })
export const BriefcaseIcon = wrap(LuBriefcase, { size: 20 })
export const CapIcon = wrap(LuGraduationCap, { size: 20 })
export const ServerIcon = wrap(LuServer, { size: 20 })
export const PhoneIcon = wrap(LuSmartphone, { size: 20 })
export const ShieldIcon = wrap(LuShieldCheck, { size: 20 })
export const ChevronUpIcon = wrap(LuChevronsUp, { size: 18 })

// Official Social & Contact Brand Icons
export const GithubIcon = wrap(FaGithub, { size: 20 })
export const LinkedinIcon = wrap(FaLinkedinIn, { size: 20 })
export const MailIcon = wrap(FaEnvelope, { size: 18 })
export const AtSignIcon = wrap(FaAt, { size: 20 })
export const ChatIcon = wrap(FaWhatsapp, { size: 20 })
export const CallIcon = wrap(FaPhone, { size: 17 })

export const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
  whatsapp: ChatIcon,
  phone: CallIcon,
}

export const externalSocials = ['github', 'linkedin', 'whatsapp']

// Custom </YH} Brand Monogram SVG (exact proportions + sweeping H negative space)
export const MonogramLogo = ({ className = 'h-9 w-auto', decorative = false, ...p }) => (
  <svg
    viewBox="0 0 212 84"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className={className}
    {...p}
  >
    {/* </ */}
    <path
      fill={decorative ? 'currentColor' : 'var(--accent)'}
      d="M22 30 L22 37 L11 46 L22 55 L22 62 L4 48 L4 44 Z"
    />
    <path
      fill={decorative ? 'currentColor' : 'var(--accent)'}
      d="M40 22 L46 22 L33 71 L27 71 Z"
    />
    {/* Y */}
    <path
      fill={decorative ? 'currentColor' : 'var(--heading)'}
      d="M50 4 L65 4 L81.5 33 L98 4 L112 4 L88 45 L88 79 L74 79 L74 45 Z"
    />
    {/* H top-left stub */}
    <path
      fill={decorative ? 'currentColor' : 'var(--heading)'}
      d="M120 4 L124 4 L124 25 Q118 29 112 42 L112 18 Z"
    />
    {/* H continuous flowing S-ribbon */}
    <path
      fill={decorative ? 'currentColor' : 'var(--heading)'}
      d="M112 79 L112 55 C112 41 120 34 133 34 L144 34 C151 34 154 31 154 24 L154 4 L167 4 L167 29 C167 42 159 49 146 49 L135 49 C128 49 124 52 124 59 L124 79 Z"
    />
    {/* H bottom-right stub */}
    <path
      fill={decorative ? 'currentColor' : 'var(--heading)'}
      d="M154 57 Q162 53 167 41 L167 79 L154 79 Z"
    />
    {/* } */}
    <path
      fill={decorative ? 'currentColor' : 'var(--accent)'}
      d="M183 14 L189 14 C195 14 198 17 198 23 L198 37 C198 41 200 43 206 44 L206 49 C200 50 198 52 198 56 L198 70 C198 76 195 79 189 79 L183 79 L183 72 L187 72 C189.5 72 190 71 190 68 L190 55 C190 50 192 48 196 46.5 C192 45 190 43 190 38 L190 25 C190 22 189.5 21 187 21 L183 21 Z"
    />
  </svg>
)

export const OrnamentalDivider = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-3 text-accent ${className}`}>
    <span className="h-[2px] w-14 bg-line sm:w-20" />
    <span className="font-mono text-xs font-bold tracking-[0.25em]">///\\\</span>
    <span className="h-[2px] w-14 bg-line sm:w-20" />
  </div>
)
