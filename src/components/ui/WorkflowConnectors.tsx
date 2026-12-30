import { useId, useEffect, useState, type RefObject } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'

type Point = { x: number; y: number; width: number; height: number }
type Geometry = { width: number; height: number; paths: string[]; loop: string }

function ProgressPath({ d, progress, index, reduced }: { d: string; progress: MotionValue<number>; index: number; reduced: boolean }) {
  const length = useTransform(progress, [index / 7, (index + 1) / 7], [0, 1])
  return <motion.path d={d} className="method-connector-progress" style={{ pathLength: reduced ? 1 : length }}/>
}

export function WorkflowConnectors({ host, progress, reduced, rtl }: {
  host: RefObject<HTMLDivElement | null>; progress: MotionValue<number>; reduced: boolean; rtl: boolean
}) {
  const uid = useId()
  const [geometry, setGeometry] = useState<Geometry | null>(null)
  useEffect(() => {
    const grid = host.current
    if (!grid) return
    let frame = 0
    function measure() {
      frame = 0
      if (!grid) return
      const bounds = grid.getBoundingClientRect()
      const points: Point[] = Array.from(grid.querySelectorAll<HTMLElement>('[role="tab"]')).map(node => {
        // Layout coordinates stay stable while Motion translates a hovered node.
        return { x: node.offsetLeft, y: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight }
      })
      if (points.length !== 8) return
      const paths = points.slice(0, -1).map((a, i) => {
        const b = points[i + 1]
        if (Math.abs(a.y - b.y) < 2) {
          const right = b.x > a.x
          return `M ${a.x + (right ? a.width : 0)} ${a.y + a.height / 2} H ${b.x + (right ? 0 : b.width)}`
        }
        return `M ${a.x + a.width / 2} ${a.y + a.height} V ${b.y}`
      })
      const first = points[0], last = points[7]
      const edge = rtl ? bounds.width - 5 : 5
      const startX = last.x + (rtl ? last.width : 0)
      const endX = first.x + (rtl ? first.width : 0)
      const startY = last.y + last.height / 2, endY = first.y + first.height / 2
      const loop = `M ${startX} ${startY} H ${edge} V ${endY} H ${endX}`
      setGeometry({ width: bounds.width, height: bounds.height, paths, loop })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    const observer = new ResizeObserver(schedule)
    observer.observe(grid)
    grid.querySelectorAll('[role="tab"]').forEach(node => observer.observe(node))
    schedule()
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [host, rtl])
  if (!geometry) return null
  return <svg className="method-connectors" viewBox={`0 0 ${geometry.width} ${geometry.height}`} aria-hidden focusable="false">
    <defs><marker id={`${uid}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M1 1 L6 4 L1 7" fill="none" stroke="var(--blue)" strokeWidth="1.2"/>
    </marker></defs>
    {geometry.paths.map((d, index) => <g key={index}>
      <path d={d} className="method-connector-base" markerEnd={`url(#${uid}-arrow)`}/>
      <ProgressPath d={d} progress={progress} index={index} reduced={reduced}/>
    </g>)}
    <path d={geometry.loop} className="method-connector-loop" markerEnd={`url(#${uid}-arrow)`}/>
  </svg>
}
