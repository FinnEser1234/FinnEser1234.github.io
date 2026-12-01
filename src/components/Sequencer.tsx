import { useEffect, useRef, useState } from 'react'
import { useT } from '../ui'

const STEPS = 16
const BPM = 112
const ROWS = ['Kick', 'Snare', 'Hat', 'Synth'] as const
const START = [
  '1000001010000000',
  '0000100000001000',
  '1010101010101011',
  '1001000100100000',
].map((r) => r.split('').map((c) => c === '1'))
const NOTES = [220, 261.63, 293.66, 329.63, 392] // A minor pentatonic

let noiseBuf: AudioBuffer | null = null
function noise(ctx: AudioContext) {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const s = ctx.createBufferSource()
  s.buffer = noiseBuf
  return s
}

function trigger(ctx: AudioContext, out: AudioNode, row: number, step: number, t: number) {
  const g = ctx.createGain()
  g.connect(out)
  if (row === 0) {
    const o = ctx.createOscillator()
    o.frequency.setValueAtTime(150, t)
    o.frequency.exponentialRampToValueAtTime(40, t + 0.15)
    g.gain.setValueAtTime(1, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
    o.connect(g)
    o.start(t)
    o.stop(t + 0.4)
  } else if (row === 1 || row === 2) {
    const n = noise(ctx)
    const f = ctx.createBiquadFilter()
    f.type = 'highpass'
    f.frequency.value = row === 1 ? 1200 : 7000
    const len = row === 1 ? 0.18 : 0.05
    g.gain.setValueAtTime(row === 1 ? 0.5 : 0.25, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + len)
    n.connect(f).connect(g)
    n.start(t)
    n.stop(t + len)
  } else {
    const o = ctx.createOscillator()
    o.type = 'triangle'
    o.frequency.value = NOTES[(step * 3) % NOTES.length]
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
    o.connect(g)
    o.start(t)
    o.stop(t + 0.32)
  }
}

export default function Sequencer() {
  const t = useT().projects.beatpulse
  const [grid, setGrid] = useState(START)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(-1)
  const gridRef = useRef(grid)
  gridRef.current = grid
  const ctxRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    if (!playing) return
    const ctx = (ctxRef.current ??= new AudioContext())
    ctx.resume()
    const master = ctx.createGain()
    master.gain.value = 0.6
    master.connect(ctx.destination)
    let s = 0
    const id = setInterval(() => {
      const now = ctx.currentTime + 0.02
      gridRef.current.forEach((row, r) => row[s] && trigger(ctx, master, r, s, now))
      setStep(s)
      s = (s + 1) % STEPS
    }, 60000 / BPM / 4)
    return () => {
      clearInterval(id)
      master.disconnect()
      setStep(-1)
    }
  }, [playing])

  useEffect(() => () => void ctxRef.current?.close(), [])

  const toggle = (r: number, c: number) => setGrid((g) => g.map((row, i) => (i === r ? row.map((v, j) => (j === c ? !v : v)) : row)))

  return (
    <div className="rounded-2xl border border-line bg-ink p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="font-mono text-[11px] text-mute uppercase tracking-wider">{t.try}</span>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="shrink-0 font-mono text-xs flex items-center gap-2 rounded-full px-4 py-2 bg-acid text-ink hover:bg-paper transition-colors"
          aria-pressed={playing}
        >
          <span aria-hidden>{playing ? '■' : '▶'}</span>
          {playing ? t.stop : t.play}
          <span className="opacity-60">{BPM} BPM</span>
        </button>
      </div>
      <div className="grid gap-1.5" role="grid">
        {grid.map((row, r) => (
          <div key={r} className="grid grid-cols-[44px_repeat(16,1fr)] gap-1 items-center" role="row">
            <span className="font-mono text-[10px] text-mute">{ROWS[r]}</span>
            {row.map((on, c) => (
              <button
                key={c}
                role="gridcell"
                aria-label={`${ROWS[r]} ${c + 1}`}
                aria-pressed={on}
                onClick={() => toggle(r, c)}
                className={[
                  'aspect-square rounded-[4px] transition-all duration-100',
                  c % 4 === 0 ? 'ring-1 ring-inset ring-line-2' : '',
                  on ? (step === c ? 'bg-paper scale-110' : 'bg-acid') : step === c ? 'bg-line-2' : 'bg-line hover:bg-line-2',
                ].join(' ')}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
