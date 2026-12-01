import { createContext, useContext, useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { content, type Content, type Lang } from './content'

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'de', setLang: () => {} })
export const useT = (): Content => content[useContext(LangContext).lang]

export function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'de' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

const ease = [0.16, 1, 0.3, 1] as const

/** Fades + lifts children in once they scroll into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Each word slides up from behind a mask. `key` it by text so it replays on language switch. */
export function SplitWords({ text, className = '', delay = 0, inView = false }: { text: string; className?: string; delay?: number; inView?: boolean }) {
  const anim = { y: '0%' }
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            {...(inView ? { whileInView: anim, viewport: { once: true, margin: '-10% 0px' } } : { animate: anim })}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.045 }}
          >
            {w}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Pulls its child slightly towards the cursor. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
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
  return <span className="font-mono text-xs text-mute border border-line rounded-full px-2.5 py-1 whitespace-nowrap">{children}</span>
}

export function SectionHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="grid md:grid-cols-[140px_1fr] gap-3 md:gap-6 items-baseline mb-14">
      <Reveal>
        <span className="font-mono text-[13px] text-acid">{num} /</span>
      </Reveal>
      <h2 className="font-serif text-[clamp(44px,6.5vw,84px)] leading-none tracking-[-0.02em]">
        <SplitWords key={title} text={title} inView />
      </h2>
    </div>
  )
}
