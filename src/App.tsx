import { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ReactLenis } from 'lenis/react'
import { EMAIL, GITHUB, type Lang } from './content'
import { LangContext, Magnetic, Reveal, SectionHead, SplitWords, Tag, initialLang, useT } from './ui'
import Network from './components/Network'
import Sequencer from './components/Sequencer'

const useLang = () => useContext(LangContext)
const STACK = ['TypeScript', 'React', 'Next.js', 'SQL', 'Java', 'Node.js', 'WebSockets', 'Tailwind', 'Adobe Suite']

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
      <main className="px-[clamp(20px,5vw,64px)] max-w-[1320px] mx-auto">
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
  return <motion.div className="fixed top-0 left-0 right-0 h-px bg-acid origin-left z-[60]" style={{ scaleX }} />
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
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[clamp(20px,5vw,64px)] py-4 backdrop-blur-xl bg-ink/60 border-b transition-colors duration-300 ${scrolled ? 'border-line' : 'border-transparent'}`}
    >
      <a href="#top" className="font-mono text-sm tracking-wide">
        finn<span className="text-acid">.</span>eser
      </a>
      <div className="hidden lg:flex gap-8 font-mono text-[13px] text-mute">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="relative hover:text-paper transition-colors group">
            {label}
            <span className="absolute -bottom-1 left-0 right-0 h-px bg-acid scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          </a>
        ))}
      </div>
      <div className="flex items-center gap-5">
        <span className="hidden sm:block font-mono text-xs text-mute tabular-nums">LNZ {time}</span>
        <LangToggle />
      </div>
    </motion.nav>
  )
}

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Language" className="relative flex border border-line rounded-full p-[3px] font-mono text-xs">
      {(['de', 'en'] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`relative px-3 py-1 rounded-full transition-colors ${lang === l ? 'text-ink' : 'text-mute hover:text-paper'}`}>
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-paper" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          <span className="relative">{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

function Hero() {
  const t = useT()
  const { lang } = useLang()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="top" className="relative min-h-svh pt-32 pb-16 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
      <div className="grid-bg absolute inset-0 -z-10 opacity-50 -mx-[50vw]" />
      <motion.div style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2.5 font-mono text-[13px] text-mute border border-line rounded-full pl-3 pr-4 py-1.5 bg-ink-2"
        >
          <span className="size-2 rounded-full bg-acid animate-ring" />
          {t.status} · Linz, AT
        </motion.div>

        <h1 className="mt-8 font-serif text-[clamp(76px,12vw,188px)] leading-[0.86] tracking-[-0.035em]">
          <SplitWords text="Finn" delay={0.35} />
          <br />
          <span className="italic text-acid">
            <SplitWords text="Eser" delay={0.5} />
          </span>
        </h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-acid">{t.role}</p>
          <p key={lang} className="mt-3 max-w-[540px] text-[clamp(18px,1.8vw,21px)] leading-relaxed text-mute">
            {t.heroLead}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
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
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        className="relative rounded-3xl border border-line bg-ink-2/70 backdrop-blur overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-line font-mono text-[11px] text-mute">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-2" />
            <span className="size-2.5 rounded-full bg-line-2" />
            <span className="size-2.5 rounded-full bg-line-2" />
          </span>
          <span>interfaces.tsx</span>
          <span className="flex items-center gap-1.5 text-acid">
            <span className="size-1.5 rounded-full bg-acid animate-ring" />
            live
          </span>
        </div>
        <div className="h-[clamp(320px,42vw,500px)]">
          <Network />
        </div>
        <p className="px-5 py-3 border-t border-line font-mono text-[11px] text-mute">{t.networkHint}</p>
      </motion.div>
    </section>
  )
}

function Button({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 border ${
        primary ? 'bg-acid text-ink border-acid hover:bg-paper hover:border-paper' : 'border-line hover:border-mute'
      }`}
    >
      {children}
    </a>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4" aria-hidden>
    <path d="M3 13 13 3M5 3h8v8" />
  </svg>
)

function Marquee() {
  return (
    <div aria-hidden className="-mx-[clamp(20px,5vw,64px)] border-y border-line py-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee font-serif text-[clamp(24px,3vw,36px)] text-mute">
        {[...STACK, ...STACK].map((s, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8">{s}</span>
            <span className="text-acid text-[0.55em]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  const t = useT().about
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [4, -2])

  return (
    <section id="about" className="pt-[clamp(96px,13vw,170px)]">
      <div ref={ref} className="grid md:grid-cols-[140px_1fr] lg:grid-cols-[140px_1fr_300px] gap-8 lg:gap-12 items-start">
        <Reveal>
          <span className="font-mono text-[13px] text-acid">01 / {t.label}</span>
        </Reveal>
        <div>
          <p className="font-serif text-[clamp(28px,3.4vw,46px)] leading-[1.18]">
            {t.text.map((line, i) => (
              <SplitWords key={line} text={line} inView delay={i * 0.15} className={i === 2 ? 'text-acid italic' : i === 1 ? 'text-mute' : ''} />
            ))}
          </p>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 border-t border-line">
            {t.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className="pt-6 pr-4">
                <b className="block font-serif font-normal text-[clamp(40px,5vw,64px)] leading-none">{f.value}</b>
                <small className="font-mono text-[11px] uppercase tracking-wider text-mute">{f.label}</small>
              </Reveal>
            ))}
          </div>
        </div>
        <motion.figure style={{ rotate }} className="relative hidden lg:block aspect-[4/5] rounded-3xl overflow-hidden border border-line group">
          <motion.img style={{ y: imgY, scale: 1.18 }} src="/finn.jpg" alt="Finn Eser" className="w-full h-full object-cover grayscale contrast-105 group-hover:grayscale-0 transition-[filter] duration-700" />
          <figcaption className="absolute left-3 bottom-3 font-mono text-[11px] bg-ink/75 backdrop-blur px-2.5 py-1 rounded-md">Linz, Austria</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

function Experience() {
  const t = useT().experience
  return (
    <section id="experience" className="pt-[clamp(96px,13vw,170px)]">
      <SectionHead num="02" title={t.label} />
      <div className="border-t border-line">
        {t.items.map((it, i) => (
          <Reveal key={it.company} delay={i * 0.06}>
            <div className="group relative grid md:grid-cols-[140px_1fr_1.2fr_220px] gap-2 md:gap-6 py-8 border-b border-line">
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-acid/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="font-mono text-[13px] text-mute pt-1.5">{it.date}</span>
              <div>
                <div className="font-serif text-[30px] leading-tight group-hover:translate-x-2 transition-transform duration-500 ease-out-expo">{it.role}</div>
                <div className="font-mono text-sm text-acid mt-1">{it.company}</div>
              </div>
              <p className="text-mute">{it.text}</p>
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
    <section id="projects" className="pt-[clamp(96px,13vw,170px)]">
      <SectionHead num="03" title={t.label} />
      <div className="grid gap-6">
        <StackCard index={0}>
          <Card kind={t.tabletap.kind} badge={t.inProgress} title="TableTap" tagline={t.tabletap.tagline}>
            <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
              <div className="grid gap-5">
                <p className="text-mute">{t.tabletap.text}</p>
                <ul className="grid gap-2 text-[15px] text-mute">
                  {t.tabletap.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="font-mono text-acid">→</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Tags items={['Next.js', 'React', 'TypeScript', 'Tailwind', 'Express', 'MySQL', 'WebSockets']} />
              </div>
              <Flow phone={t.tabletap.phone} />
            </div>
          </Card>
        </StackCard>
        <StackCard index={1}>
          <Card kind={t.beatpulse.kind} badge={t.inProgress} title="BeatPulse Studio" tagline={t.beatpulse.tagline}>
            <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 items-center">
              <div className="grid gap-5">
                <p className="text-mute">{t.beatpulse.text}</p>
                <Tags items={['Next.js', 'Tone.js', 'Socket.io', 'Prisma', 'TypeScript']} />
              </div>
              <Sequencer />
            </div>
          </Card>
        </StackCard>
        <StackCard index={2}>
          <Card kind={t.voest.kind} badge="2026" title={t.voest.title}>
            <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-end">
              <p className="text-mute">{t.voest.text}</p>
              <div className="grid gap-4 lg:justify-items-end">
                <Tags items={['React', 'TypeScript', 'SQL']} />
                <a href="#top" className="font-mono text-xs text-mute hover:text-acid transition-colors">
                  ↑ {t.voest.note}
                </a>
              </div>
            </div>
          </Card>
        </StackCard>
      </div>
    </section>
  )
}

/** Cards pin while scrolling and the previous one shrinks back slightly, giving a stacked deck. */
function StackCard({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const filter = useTransform(scrollYProgress, [0, 1], ['brightness(1)', 'brightness(0.55)'])
  return (
    <div ref={ref} className="lg:sticky" style={{ top: 96 + index * 28 }}>
      <motion.div style={{ scale, filter }} className="origin-top">
        <Reveal>{children}</Reveal>
      </motion.div>
    </div>
  )
}

function Card({ kind, badge, title, tagline, children }: { kind: string; badge: string; title: string; tagline?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  return (
    <article
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-ink-2 p-[clamp(24px,3.5vw,48px)] hover:border-line-2 transition-colors duration-500"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 [background:radial-gradient(600px_circle_at_var(--mx)_var(--my),rgb(200_255_46/0.07),transparent_45%)]" />
      <div className="relative flex justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-mute">
        <span>{kind}</span>
        <span className="text-acid flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-acid" />
          {badge}
        </span>
      </div>
      <h3 className="relative mt-6 font-serif text-[clamp(40px,5vw,68px)] leading-none tracking-[-0.015em]">{title}</h3>
      {tagline && <p className="relative mt-2 font-serif italic text-[22px] text-mute">{tagline}</p>}
      <div className="relative mt-8">{children}</div>
    </article>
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
  const steps = [phone, 'Next.js', 'Express API', 'MySQL']
  return (
    <div className="rounded-2xl border border-dashed border-line p-6 font-mono text-xs">
      <div className="relative grid grid-cols-4 gap-3">
        <div className="absolute left-[12.5%] right-[12.5%] top-1/2 h-px bg-line" />
        <motion.span
          className="absolute top-1/2 -mt-[3px] size-1.5 rounded-full bg-acid shadow-[0_0_12px_#c8ff2e]"
          animate={{ left: ['12.5%', '87.5%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
        />
        {steps.map((s) => (
          <span key={s} className="relative text-center rounded-lg border border-line bg-ink px-2 py-2.5 text-paper">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-mute">
        <span className="text-acid">REST</span>
        <span>POST /orders → 201 Created</span>
        <span className="text-acid">WS</span>
        <span>order:new → kitchen display</span>
        <span className="text-acid">WS</span>
        <span>order:ready → service</span>
      </div>
    </div>
  )
}

function Skills() {
  const t = useT().skills
  return (
    <section id="skills" className="pt-[clamp(96px,13vw,170px)]">
      <SectionHead num="04" title={t.label} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
        {t.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.07} className="border-r border-b border-line p-7 hover:bg-ink-2 transition-colors duration-500">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-acid mb-5">{g.title}</h4>
            <ul className="grid gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="font-serif text-[25px] leading-tight">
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
    <section id="education" className="pt-[clamp(96px,13vw,170px)]">
      <SectionHead num="05" title={t.label} />
      <div className="grid md:grid-cols-2 gap-6">
        <Reveal>
          <Card kind={t.htl.date} badge={t.htl.badge} title="HTBLA Leonding">
            <p className="text-mute">{t.htl.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.htl.grades.map((g) => (
                <span key={g.s} className="flex items-center gap-2.5 rounded-full border border-line py-1.5 pl-1.5 pr-4 text-sm text-mute">
                  <b className="grid place-items-center size-7 rounded-full bg-acid text-ink font-mono text-[13px] font-medium">{g.g}</b>
                  {g.s}
                </span>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <Card kind="2019 – 2023" badge="BRG" title="BRG solarCity Linz">
            <p className="text-mute">{t.brg.text}</p>
            <p className="mt-6 text-mute">{t.brg.hobbies}</p>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const t = useT().contact
  const { lang } = useLang()
  return (
    <section id="contact" className="pt-[clamp(120px,16vw,220px)] pb-24 text-center">
      <Reveal>
        <span className="font-mono text-[13px] text-acid">06 / {t.label}</span>
      </Reveal>
      <a href={`mailto:${EMAIL}`} className="group block mt-8 font-serif text-[clamp(60px,11vw,170px)] leading-[0.95] tracking-[-0.03em]">
        <span className="relative inline-block">
          <SplitWords key={lang} text={t.title} inView />
          <span className="absolute left-0 right-0 bottom-[0.08em] h-[0.04em] bg-acid scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-out-expo" />
        </span>
      </a>
      <Reveal delay={0.2}>
        <p className="mt-8 mx-auto max-w-[520px] text-mute">{t.text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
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
  const t = useT().footer
  const time = useClock()
  return (
    <footer className="max-w-[1320px] mx-auto px-[clamp(20px,5vw,64px)] py-7 border-t border-line flex flex-wrap justify-between gap-3 font-mono text-xs text-mute">
      <span>© 2026 Finn Eser</span>
      <span className="tabular-nums">
        {t.local} {time}
      </span>
      <span>{t.built}</span>
    </footer>
  )
}
