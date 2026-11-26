import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()

  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={['Let’s make', <>something <span className="text-accent">good</span></>]} />
          <Reveal delay={0.2} className="flex flex-col items-start gap-4 lg:pb-3">
            <Magnetic>
              <a
                href={site.email ? `mailto:${site.email}` : site.socials[0]?.href ?? '#contact'}
                className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
              >
                {site.email || 'Find me on GitHub'}
                <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
            <p className="text-[14px] text-muted">
              {site.available ? 'Open to full-time roles and internships' : 'Fully booked at the moment'}
            </p>
            <p className="max-w-xs text-[14px] text-muted">
              Final-year B.Tech computer science, {site.location}. The fastest way to reach me is email.
            </p>
          </Reveal>
        </div>

        <div className={`mt-24 grid gap-8 border-t border-line pt-8 text-[14px] ${site.location ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          {site.location && (
            <p className="text-faint sm:text-center">
              {site.location}, {time}
            </p>
          )}
          <p className="text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
