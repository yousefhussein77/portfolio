import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import SectionShell from './SectionShell.jsx'
import { externalSocials, socialIcons } from './Icons.jsx'

export default function Contact() {
  const { t } = usePortfolio()
  const f = t.contact.form
  const email = t.socials.find((s) => s.id === 'email')
  const [data, setData] = useState({ name: '', email: '', phone: '', message: '' })

  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const phoneLine = data.phone ? ` | ${data.phone}` : ''
    const body = `${data.message}\n\n— ${data.name} (${data.email}${phoneLine})`
    const [base] = email.href.split('?')
    window.location.href = `${base}?subject=${encodeURIComponent(
      `${f.subject} ${data.name}`,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <SectionShell id="contact">
      <p className="-mt-2 mx-auto max-w-xl text-center text-xs leading-relaxed text-body sm:text-sm">
        {t.contact.text}
      </p>

      {/* Figma 1:153–165 4-Field Left+Bottom Bordered Form */}
      <form onSubmit={onSubmit} className="mx-auto mt-8 max-w-lg space-y-6 sm:mt-12 sm:space-y-8">
        <div>
          <label htmlFor="c-name" className="sr-only">
            {f.name}
          </label>
          <input
            id="c-name"
            name="name"
            required
            autoComplete="name"
            placeholder={f.name}
            value={data.name}
            onChange={set('name')}
            className="tg-input"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="sr-only">
            {f.email}
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={f.email}
            value={data.email}
            onChange={set('email')}
            className="tg-input"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="sr-only">
            {f.phone}
          </label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={f.phone}
            value={data.phone}
            onChange={set('phone')}
            className="tg-input"
          />
        </div>
        <div>
          <label htmlFor="c-msg" className="sr-only">
            {f.message}
          </label>
          <textarea
            id="c-msg"
            name="message"
            required
            rows={5}
            placeholder={f.message}
            value={data.message}
            onChange={set('message')}
            className="tg-input resize-y"
          />
        </div>

        <div className="pt-2 text-center">
          <button
            type="submit"
            className="inline-block cursor-pointer border-x-[3px] border-accent px-8 py-2.5 text-xs font-extrabold uppercase tracking-[0.26em] text-heading transition hover:bg-accent hover:text-accent-contrast sm:text-sm"
          >
            {f.send}
          </button>
          <p className="mt-3 text-[11px] text-secondary sm:text-xs">{f.hint}</p>
        </div>
      </form>

      {/* Direct Contact Cards (Email, WhatsApp, Phone, LinkedIn, GitHub) */}
      <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
        {t.socials.map(({ id, label, href, value }) => {
          const Icon = socialIcons[id]
          const ext = externalSocials.includes(id)
          return (
            <li key={id} className={id === 'email' ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <a
                href={href}
                {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 rounded-lg border border-line bg-surface p-3.5 text-start transition hover:-translate-y-0.5 hover:border-accent sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-accent/15 text-accent sm:h-10 sm:w-10">
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-secondary sm:text-[11px]">
                    {label}
                  </span>
                  <span
                    dir="ltr"
                    className="block truncate text-start text-xs font-extrabold text-heading sm:text-sm"
                  >
                    {value}
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
