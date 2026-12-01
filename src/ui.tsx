import { createContext, useContext, useRef, type ReactNode } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'motion/react'
import { content, type Content, type Lang } from './content'

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'de', setLang: () => {} })
export const useLang = () => useContext(LangContext)
export const useT = (): Content => content[useLang().lang]

export function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'de' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

export const ease = [0.16, 1, 0.3, 1] as const

/** Fades + lifts children in once they scroll into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Each word slides up from behind a mask. `key` it by text so it replays on language switch.
 *  inView: wait until the whole phrase is on screen (observed on the wrapper, since the words themselves start clipped). */
export function SplitWords({ text, className = '', delay = 0, inView = false }: { text: string; className?: string; delay?: number; inView?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const show = !inView || seen
  const words = text.split(' ')
  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pt-[0.14em] -mt-[0.14em] pb-[0.1em] -mb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={{ y: show ? '0%' : '115%' }}
            transition={{ duration: 1, ease, delay: delay + i * 0.04 }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00a0'}
        </span>
      ))}
    </span>
  )
}

/** Pulls its child slightly towards the cursor (mouse only). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[12px] text-fg border border-line-2 px-2 py-0.5 whitespace-nowrap">{children}</span>
}

/** Drafting-sheet style header: numbered rule line, then a big condensed title. */
export function SectionHead({ num, title, meta, bare }: { num: string; title: string; meta: string; bare?: boolean }) {
  return (
    <div className="mb-14">
      <Reveal>
        <div className="flex items-center justify-between gap-4 border-t-2 border-fg pt-3 font-mono text-[12px] uppercase tracking-[0.08em]">
          <span>§ {num}</span>
          <span className="text-muted">{meta}</span>
        </div>
      </Reveal>
      {bare ? (
        <h2 className="sr-only">{title}</h2>
      ) : (
        <h2 className="display mt-6 text-[clamp(56px,10vw,150px)]">
          <SplitWords key={title} text={title} inView />
        </h2>
      )}
    </div>
  )
}
