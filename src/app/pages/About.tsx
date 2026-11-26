import { ArrowUpRight } from 'lucide-react'

import { experience, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

const toolkit = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'Python', 'FastAPI', 'MongoDB', 'S3', 'Tailwind CSS', 'C#']

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Full-stack developer,', 'final-year CS student']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>I build web applications end to end: the interface people use, the API behind it, and the storage and analysis services underneath.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              Most of what I know came from building CloudGuard, a secure storage platform that checks every upload for malware before it is saved. It is live at cloudguard.site, which is a different kind of education. It taught me more about file systems, streaming and where to draw a service boundary than any course has.
            </p>
            <p>
              The rest of my work follows the same thread from different angles: RelayLess streams files between browsers without a server in the middle, CopyPaste rebuilds a PHP app on Node, and a small ASP.NET Core API compares caching strategies. Everything is on GitHub, including the experiments that did not become case studies.
            </p>
            <p>
              I am in the fourth and final year of a B.Tech in computer science, graduating in 2027, still early enough in this to be curious about everything. I care about small feedback loops, readable code and interfaces that stay calm while the system underneath does something difficult.
            </p>
            <p>
              Right now I am looking for a full-time role or internship on a team that ships real software, where I can keep working across the stack.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.18} className="mt-16">
            <h2 className="text-[14px] text-muted">Education</h2>
            <div className="mt-4 border-y border-line py-5">
              <p className="text-[16px] font-medium">B.Tech in Computer Science</p>
              <p className="mt-1 text-[14.5px] text-muted">Fourth and final year · Graduating 2027 · Ghaziabad</p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-16">
            <h2 className="text-[14px] text-muted">Toolkit</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {toolkit.map((tool) => (
                <li key={tool} className="rounded-[10px] border border-line px-3 py-1.5 text-[13.5px] text-muted">
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
