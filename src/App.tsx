import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ReactLenis } from 'lenis/react'
import { EMAIL, GITHUB, type Lang } from './content'
import { LangContext, Magnetic, Reveal, SectionHead, SplitWords, Tag, ease, initialLang, useLang, useT } from './ui'
import Network from './components/Network'
import Sequencer from './components/Sequencer'

// [name, Simple Icons slug]; Adobe has no Simple Icons logo, so it's left out of the band.
const STACK = [
  ['TypeScript', 'typescript'], ['React', 'react'], ['Next.js', 'nextdotjs'], ['MySQL', 'mysql'], ['Java', 'openjdk'],
  ['Node.js', 'nodedotjs'], ['Socket.io', 'socketdotio'], ['Tailwind CSS', 'tailwindcss'],
]

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
  }
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -72 } }} />
      <ScrollBar />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </LangContext.Provider>
  )
}

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[60]" style={{ scaleX }} />
}

function useClock() {
  const fmt = () => new Intl.DateTimeFormat('de-AT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Vienna' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 10_000)
    return () => clearInterval(id)
  }, [])
  return time
}

function Nav() {
  const t = useT()
  const time = useClock()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(scrollY > 20)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  const links = [
    ['about', t.nav.about],
    ['experience', t.nav.experience],
    ['projects', t.nav.projects],
    ['skills', t.nav.skills],
    ['contact', t.nav.contact],
  ]
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 bg-surface/85 backdrop-blur-md border-b transition-colors duration-300 ${scrolled ? 'border-line-2' : 'border-transparent'}`}
    >
      <div className="wrap flex items-center justify-between py-3.5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Finn Eser">
          <span className="grid place-items-center size-8 bg-fg text-surface display text-[17px] leading-none">FE</span>
          <span className="hidden sm:block font-mono text-[12px] uppercase tracking-[0.08em]">Finn Eser</span>
        </a>
        <div className="hidden lg:flex gap-7 font-mono text-[13px]">
          {links.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className="group relative">
              <span className="text-muted mr-1">0{i + 1}</span>
              {label}
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block font-mono text-[12px] text-muted tabular-nums">LNZ {time}</span>
          <LangToggle />
        </div>
      </div>
    </motion.nav>
  )
}

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Sprache / Language" className="flex border border-fg font-mono text-[12px]">
      {(['de', 'en'] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`relative px-3 py-1.5 transition-colors ${lang === l ? 'text-surface' : 'text-fg hover:bg-surface-2'}`}>
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 bg-fg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span className="relative">{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

function Hero() {
  const t = useT()
  const { lang } = useLang()
  return (
    <section id="top" className="relative pt-28 sm:pt-32">
      <div className="columns-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-fg pt-3 font-mono text-[12px] uppercase tracking-[0.08em]"
        >
          <span className="flex items-center gap-2.5">
            <span className="size-2.5 bg-accent animate-blink" />
            {t.status}
          </span>
          <span className="text-muted">48.31° N · 14.29° E · Linz</span>
        </motion.div>

        <h1 className="display mt-6 sm:mt-8 text-[clamp(104px,34vw,220px)] lg:text-[clamp(150px,17.5vw,300px)] leading-[0.8] tracking-[-0.02em]">
          <SplitWords text="Finn" delay={0.35} />
          <br className="lg:hidden" />
          <span className="hidden lg:inline">{'\u00a0'}</span>
          <span className="text-accent">
            <SplitWords text="Eser" delay={0.5} />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.85 }}
          className="mt-12 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-end"
        >
          <div>
            <p key={lang} className="max-w-[560px] text-[clamp(20px,2vw,26px)] leading-snug">
              {t.heroLead}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Button href={`mailto:${EMAIL}`} primary>
                  {t.ctaPrimary}
                  <Arrow />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="#projects">{t.ctaSecondary}</Button>
              </Magnetic>
            </div>
          </div>
          <DataSheet />
        </motion.div>

        <Figure />
      </div>
    </section>
  )
}

function DataSheet() {
  const t = useT().sheet
  return (
    <div className="border-2 border-fg bg-surface">
      <div className="flex justify-between bg-fg text-surface px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em]">
        <span>{t.title}</span>
        <span>FE-2026</span>
      </div>
      <dl className="divide-y divide-line-2">
        {t.rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[130px_1fr] sm:grid-cols-[150px_1fr] gap-3 px-4 py-2.5 text-[15px]">
            <dt className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted pt-0.5">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Figure() {
  const t = useT().figure
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease, delay: 1 }}
      className="mt-16 sm:mt-20 border-2 border-fg bg-surface"
    >
      <div className="flex items-center justify-between border-b border-line-2 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em]">
        <span>{t.label}</span>
        <span className="flex items-center gap-2 text-muted">
          <span className="size-2 bg-accent animate-blink" />
          live
        </span>
      </div>
      <div className="h-[clamp(340px,40vw,480px)]">
        <Network />
      </div>
      <figcaption className="border-t border-line-2 px-4 py-2.5 text-[14px] text-muted">{t.caption}</figcaption>
    </motion.figure>
  )
}

function Button({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={`inline-flex items-center gap-2.5 px-6 py-3.5 text-[15px] font-medium border-2 transition-colors duration-300 ${
        primary ? 'bg-fg text-surface border-fg hover:bg-accent hover:border-accent hover:text-white' : 'border-fg text-fg hover:bg-fg hover:text-surface'
      }`}
    >
      {children}
    </a>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden>
    <path d="M3 13 13 3M5 3h8v8" />
  </svg>
)

function Marquee() {
  return (
    <div aria-hidden className="invert-band mt-24 sm:mt-32 py-5 overflow-hidden">
      <div className="flex w-max animate-marquee display text-[clamp(32px,4.5vw,56px)] leading-none">
        {[...STACK, ...STACK].map(([name, slug], i) => (
          <span key={i} className="flex items-center">
            <span
              title={name}
              className="mx-7 block size-[1em] bg-current"
              style={{ mask: `url(https://cdn.simpleicons.org/${slug}) center / contain no-repeat` }}
            />
            <span className="size-3 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}

const sectionPad = 'pt-[clamp(96px,12vw,160px)]'

function About() {
  const t = useT().about
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" className={`wrap ${sectionPad}`}>
      <SectionHead num="01" title={t.label} meta={t.meta} />
      <div ref={ref} className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 items-start">
        <div>
          <p className="font-serif text-[clamp(30px,3.6vw,50px)] leading-[1.15]">
            {t.text.map((line, i) => (
              <span key={line}>
                <SplitWords text={line} inView delay={i * 0.12} className={i === 1 ? 'text-muted' : i === 2 ? 'italic' : ''} />{' '}
              </span>
            ))}
          </p>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6">
            {t.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.07} className="border-t-2 border-fg pt-3 pb-6">
                <b className="display block text-[clamp(56px,6vw,84px)]">{f.value}</b>
                <small className="mt-2 block font-mono text-[12px] uppercase tracking-[0.06em] text-muted">{f.label}</small>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <figure className="group">
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-fg">
              <motion.img style={{ y: imgY, scale: 1.14 }} src="/finn.jpg" alt="Finn Eser" className="w-full h-full object-cover grayscale contrast-[1.05] group-hover:grayscale-0 transition-[filter] duration-700" />
            </div>
            <figcaption className="mt-2 flex justify-between font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
              <span>Finn Eser</span>
              <span>Linz, AT</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

function Experience() {
  const t = useT().experience
  return (
    <section id="experience" className={`wrap ${sectionPad}`}>
      <SectionHead num="02" title={t.label} meta={t.meta} />
      <div>
        {t.items.map((it, i) => (
          <Reveal key={it.company} delay={i * 0.05}>
            <div className="group grid md:grid-cols-[150px_1fr_1.15fr_200px] gap-3 md:gap-8 py-8 border-t border-line-2 last:border-b">
              <span className="font-mono text-[13px] pt-1">{it.date}</span>
              <div>
                <div className="text-[22px] font-semibold leading-tight tracking-[-0.01em] group-hover:text-accent transition-colors duration-300">{it.role}</div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-[13px] text-muted">
                  <span className="size-2 bg-accent" />
                  {it.company}
                </div>
              </div>
              <p className="text-muted">{it.text}</p>
              <div className="flex flex-wrap gap-1.5 md:justify-end content-start">
                {it.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const t = useT().projects
  return (
    <section id="projects" className={`invert-band mt-[clamp(96px,12vw,160px)] pb-[clamp(80px,10vw,140px)] ${sectionPad}`}>
      <div className="wrap">
        <SectionHead num="03" title={t.label} meta={t.meta} />
        <div className="grid gap-20">
          <Project n="02" kind={t.tabletap.kind} badge={t.inProgress} title="TableTap" tagline={t.tabletap.tagline} visual={<Flow phone={t.tabletap.phone} />}>
            <p>{t.tabletap.text}</p>
            <ul className="grid gap-2 text-[16px]">
              {t.tabletap.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-[0.55em] size-1.5 shrink-0 bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <Tags items={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Express', 'MySQL', 'WebSockets']} />
          </Project>
          <Project n="03" kind={t.beatpulse.kind} badge={t.inProgress} title="BeatPulse Studio" tagline={t.beatpulse.tagline} visual={<Sequencer />}>
            <p>{t.beatpulse.text}</p>
            <Tags items={['Next.js', 'Tone.js', 'Socket.io', 'Prisma', 'TypeScript']} />
          </Project>
          <Project n="04" kind={t.voest.kind} badge="2026" title={t.voest.title} visual={<VoestNote note={t.voest.note} />}>
            <p>{t.voest.text}</p>
            <Tags items={['React', 'TypeScript', 'SQL']} />
          </Project>
        </div>
      </div>
    </section>
  )
}

function Project({ n, kind, badge, title, tagline, visual, children }: { n: string; kind: string; badge: string; title: string; tagline?: string; visual: ReactNode; children: ReactNode }) {
  const { lang } = useLang()
  return (
    <Reveal>
      <article className="border-t-2 border-fg pt-4">
        <div className="flex flex-wrap justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.08em]">
          <span>
            {lang === 'de' ? 'Abb.' : 'Fig.'} {n} · <span className="text-muted">{kind}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 bg-accent" />
            {badge}
          </span>
        </div>
        <h3 className="display mt-6 text-[clamp(52px,7vw,104px)]">{title}</h3>
        {tagline && <p className="mt-3 font-serif italic text-[clamp(22px,2.2vw,28px)] text-muted">{tagline}</p>}
        <div className="mt-10 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div className="grid gap-6 text-muted text-[17px] [&_p]:text-fg/85">{children}</div>
          <div>{visual}</div>
        </div>
      </article>
    </Reveal>
  )
}

const Tags = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((i) => (
      <Tag key={i}>{i}</Tag>
    ))}
  </div>
)

/** TableTap request flow with a looping "order" travelling through the stack. */
function Flow({ phone }: { phone: string }) {
  const steps = [phone, 'Next.js', 'Express', 'MySQL']
  return (
    <div className="border border-line-2 p-5 sm:p-6 font-mono text-[12px] sm:text-[13px]">
      <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
        <div className="absolute left-[12.5%] right-[12.5%] top-1/2 h-px bg-line-2" />
        <motion.span
          className="absolute top-1/2 -mt-1 size-2 bg-accent z-10"
          animate={{ left: ['12.5%', '87.5%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
        />
        {steps.map((s) => (
          <span key={s} className="relative text-center border border-fg bg-surface px-1 py-2.5">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <span className="text-accent">REST</span>
        <span className="text-muted">POST /orders → 201 Created</span>
        <span className="text-accent">WS</span>
        <span className="text-muted">order:new → kitchen display</span>
        <span className="text-accent">WS</span>
        <span className="text-muted">order:ready → service</span>
      </div>
    </div>
  )
}

function VoestNote({ note }: { note: string }) {
  const head = useLang().lang === 'de' ? ['Von', 'Nach', 'Typ'] : ['From', 'To', 'Type']
  const rows = [
    ['Web UI', 'REST API', 'HTTP'],
    ['REST API', 'SQL DB', 'SQL'],
    ['ERP', 'MES', 'Batch'],
  ]
  return (
    <div className="border border-line-2 font-mono text-[13px]">
      <div className="grid grid-cols-3 bg-surface-2 px-4 py-2 text-muted uppercase text-[12px] tracking-[0.06em]">
        {head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.join()} className="grid grid-cols-3 px-4 py-2.5 border-t border-line">
          {r.map((c, i) => (
            <span key={i} className={i === 2 ? 'text-accent' : ''}>
              {c}
            </span>
          ))}
        </div>
      ))}
      <a href="#top" className="block border-t border-line-2 px-4 py-2.5 text-muted hover:text-fg transition-colors">
        ↑ {note}
      </a>
    </div>
  )
}

function Skills() {
  const t = useT().skills
  return (
    <section id="skills" className={`wrap ${sectionPad}`}>
      <SectionHead num="04" title={t.label} meta={t.meta} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {t.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06} className="border-t-2 border-fg pt-3">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted mb-5">
              0{i + 1} · {g.title}
            </h3>
            <ul>
              {g.items.map((s) => (
                <li key={s} className="border-b border-line py-2 text-[19px] font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Education() {
  const t = useT().education
  return (
    <section id="education" className={`wrap ${sectionPad}`}>
      <SectionHead num="05" title={t.label} meta={t.meta} />
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
        <Reveal className="border-t-2 border-fg pt-3">
          <Meta left={t.htl.date} right={t.htl.badge} />
          <h3 className="display mt-5 text-[clamp(44px,5vw,72px)]">HTBLA Leonding</h3>
          <p className="mt-4 text-muted max-w-[46ch]">{t.htl.text}</p>
          <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">{t.htl.gradesLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.htl.grades.map((g) => (
              <span key={g.s} className="flex items-center border border-fg text-[15px]">
                <b className="grid place-items-center w-9 self-stretch bg-fg text-surface font-mono text-[14px]">{g.g}</b>
                <span className="px-3 py-1.5">{g.s}</span>
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="border-t-2 border-fg pt-3">
          <Meta left="2019 – 2023" right={t.brg.badge} />
          <h3 className="display mt-5 text-[clamp(44px,5vw,72px)]">BRG solarCity Linz</h3>
          <p className="mt-4 text-muted max-w-[46ch]">{t.brg.text}</p>
          <p className="mt-8 text-muted">{t.brg.hobbies}</p>
        </Reveal>
      </div>
    </section>
  )
}

const Meta = ({ left, right }: { left: string; right: string }) => (
  <div className="flex justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.08em]">
    <span>{left}</span>
    <span className="flex items-center gap-2">
      <span className="size-2 bg-accent" />
      {right}
    </span>
  </div>
)

function Contact() {
  const t = useT().contact
  const { lang } = useLang()
  return (
    <section id="contact" className={`wrap ${sectionPad} pb-24`}>
      <SectionHead num="06" title={t.label} meta={t.label} bare />
      <a href={`mailto:${EMAIL}`} className="group block display text-[clamp(64px,12vw,190px)] leading-[0.85]">
        <SplitWords key={lang} text={t.title.slice(0, -1)} inView />
        <span className="text-accent">.</span>
        <span className="block h-[3px] mt-4 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-out-expo" />
      </a>
      <Reveal delay={0.15} className="mt-10 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
        <p className="max-w-[520px] text-[19px]">{t.text}</p>
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <Button href={`mailto:${EMAIL}`} primary>
              {EMAIL}
            </Button>
          </Magnetic>
          <Magnetic>
            <Button href={GITHUB}>
              GitHub <Arrow />
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  const { footer: t, imprint } = useT()
  const time = useClock()
  return (
    <footer className="invert-band">
      <div className="wrap py-6 flex flex-wrap justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.06em]">
        <span>© 2026 Finn Eser</span>
        <span className="tabular-nums text-muted">
          {t.local} {time}
        </span>
        <span className="text-muted">{t.built}</span>
      </div>
      <details className="wrap pb-6">
        <summary className="cursor-pointer w-fit font-mono text-[12px] uppercase tracking-[0.06em] text-muted hover:text-current">
          {imprint.label}
        </summary>
        <dl className="mt-4 max-w-[640px] divide-y divide-current/15 text-[14px]">
          {imprint.rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[130px_1fr] gap-3 py-2">
              <dt className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted pt-0.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
    </footer>
  )
}
