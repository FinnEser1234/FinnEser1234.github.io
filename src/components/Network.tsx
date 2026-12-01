import { useEffect, useRef } from 'react'

// Illustrative system landscape: positions are 0..1 of the canvas.
const NODES = [
  { id: 'Web UI', x: 0.18, y: 0.2 },
  { id: 'REST API', x: 0.5, y: 0.32 },
  { id: 'Auth', x: 0.82, y: 0.16 },
  { id: 'SQL DB', x: 0.36, y: 0.66 },
  { id: 'ERP', x: 0.86, y: 0.5 },
  { id: 'MES', x: 0.7, y: 0.84 },
  { id: 'Queue', x: 0.12, y: 0.86 },
  { id: 'Monitoring', x: 0.58, y: 0.6 },
]
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [3, 6], [6, 0], [1, 7], [7, 5], [7, 4], [3, 7],
]

type Packet = { edge: number; t: number; speed: number; dir: 1 | -1 }

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    let mouse = { x: -1e4, y: -1e4 }
    const packets: Packet[] = []
    const start = performance.now()

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const pos = (i: number, time: number) => {
      const n = NODES[i]
      const drift = reduced ? 0 : 6
      return {
        x: n.x * w + Math.sin(time / 1700 + i * 1.3) * drift,
        y: n.y * h + Math.cos(time / 2100 + i * 0.7) * drift,
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      const P = NODES.map((_, i) => pos(i, time))

      // hovered node = nearest within 70px
      let hover = -1, best = 70
      P.forEach((p, i) => {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (d < best) { best = d; hover = i }
      })
      const active = (e: [number, number]) => hover !== -1 && (e[0] === hover || e[1] === hover)

      // edges
      EDGES.forEach((e) => {
        const a = P[e[0]], b = P[e[1]]
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = active(e) ? 'rgba(200,255,46,.55)' : 'rgba(237,237,234,.10)'
        ctx.lineWidth = active(e) ? 1.4 : 1
        ctx.setLineDash(active(e) ? [] : [3, 5])
        ctx.stroke()
      })
      ctx.setLineDash([])

      // packets travelling along edges
      packets.forEach((p) => {
        const e = EDGES[p.edge]
        const a = P[p.dir === 1 ? e[0] : e[1]], b = P[p.dir === 1 ? e[1] : e[0]]
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fillStyle = '#c8ff2e'
        ctx.shadowColor = '#c8ff2e'
        ctx.shadowBlur = 10
        ctx.fill()
        ctx.shadowBlur = 0
      })

      // nodes + labels
      ctx.font = '500 11px "Geist Mono Variable", ui-monospace, monospace'
      ctx.textBaseline = 'middle'
      P.forEach((p, i) => {
        const on = i === hover || (hover !== -1 && EDGES.some((e) => active(e) && (e[0] === i || e[1] === i)))
        const label = NODES[i].id
        const tw = ctx.measureText(label).width
        const bw = tw + 26, bh = 26
        ctx.beginPath()
        ctx.roundRect(p.x - bw / 2, p.y - bh / 2, bw, bh, 7)
        ctx.fillStyle = on ? '#16170f' : '#0f0f11'
        ctx.fill()
        ctx.strokeStyle = on ? 'rgba(200,255,46,.8)' : 'rgba(237,237,234,.16)'
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(p.x - bw / 2 + 10, p.y, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = on ? '#c8ff2e' : 'rgba(237,237,234,.35)'
        ctx.fill()
        ctx.fillStyle = on ? '#ededea' : 'rgba(237,237,234,.6)'
        ctx.fillText(label, p.x - bw / 2 + 18, p.y + 0.5)
      })
    }

    let last = start
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      if (packets.length < 9 && Math.random() < 0.05) {
        packets.push({ edge: Math.floor(Math.random() * EDGES.length), t: 0, speed: 0.00035 + Math.random() * 0.0004, dir: Math.random() < 0.5 ? 1 : -1 })
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        packets[i].t += packets[i].speed * dt
        if (packets[i].t >= 1) packets.splice(i, 1)
      }
      draw(now - start)
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top }
      if (reduced) draw(0)
    }
    const onLeave = () => { mouse = { x: -1e4, y: -1e4 } }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    // pause the loop while off-screen
    const io = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf)
      if (en.isIntersecting && !reduced) { last = performance.now(); raf = requestAnimationFrame(tick) }
    })
    io.observe(canvas)
    document.fonts.ready.then(resize)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="w-full h-full block cursor-crosshair" aria-hidden />
}
