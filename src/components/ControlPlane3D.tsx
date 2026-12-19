'use client'

import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'

interface NodeSpec {
  id: string
  label: string
  role: string
  color: string
  x: number
  y: number
  z: number
  detail: string
  cmd: string
}

const NODES: NodeSpec[] = [
  {
    id: 'mcpml',
    label: 'MCP-ML Model',
    role: '01 · DISCOVER',
    color: '#00d4ff',
    x: -1.4,
    y: 0.65,
    z: 0.5,
    detail: 'Mirrors MCP 2026-07-28 servers, RFC 8707 OAuth audiences, and CUI resource tags in SysML v2.',
    cmd: 'did:khepra · sha256:provenance',
  },
  {
    id: 'gate',
    label: 'Fail-Closed Gate',
    role: '02 · CONTROL',
    color: '#ef4444',
    x: 0.0,
    y: 1.05,
    z: -0.7,
    detail: 'Destructive or CUI-touching MCP tool calls lower to @gate(human) ratification before execution.',
    cmd: 'CheckToolAccess() -> @gate(human)',
  },
  {
    id: 'apdl',
    label: 'APDL -> OSCAL 1.2.3',
    role: '03 · EVALUATE',
    color: '#d4a934',
    x: 1.4,
    y: 0.55,
    z: 0.5,
    detail: 'Compiles controls across 19,943 DISA STIG/CCI/NIST mappings and deterministic OSCAL 1.2.3 JSON.',
    cmd: 'maps: NIST.AC-3 · DISA CCI · OSCAL',
  },
  {
    id: 'dag',
    label: 'ML-DSA-87 DAG',
    role: '04 · ATTEST',
    color: '#10b981',
    x: 0.0,
    y: -0.95,
    z: 0.8,
    detail: 'Seals every ruling and remediation in a SHA-256 hash-chained DAG verifiable 100% offline.',
    cmd: 'adinkra.Sign(ML-DSA-87) -> offline verify',
  },
  {
    id: 'lmgate',
    label: 'lmgate + SEKHEM',
    role: '05 · CONTAIN',
    color: '#a855f7',
    x: -1.1,
    y: -0.65,
    z: -0.8,
    detail: 'L7 prompt-injection WAF + inference proxy containment with mid-stream agent revocation.',
    cmd: 'lmgate_contain · sekhem_waf',
  },
  {
    id: 'airgap',
    label: 'Air-Gap CKLB',
    role: '06 · DELIVER',
    color: '#f59e0b',
    x: 1.1,
    y: -0.65,
    z: -0.8,
    detail: 'Signed OpenControls CKLB + JSON-LD transfer envelopes with snapshot IDs for disconnected enclaves.',
    cmd: 'adinkhepra opencontrols pull-bundle',
  },
]

const EDGES: [number, number, string][] = [
  [0, 1, 'JSON-RPC'], [1, 2, 'gaterules/v1'], [2, 3, 'OSCAL + Hash'],
  [0, 4, 'WAF Inspect'], [4, 1, 'Containment'], [2, 5, 'CKLB + JSON-LD'],
  [5, 3, 'Sign Envelope'], [4, 3, 'Audit Receipt'],
]

export function ControlPlane3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [selected, setSelected] = useState<NodeSpec>(NODES[0])
  const rotRef = useRef({ rx: 0.25, ry: 0.4, dragging: false, lastX: 0, lastY: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let pulse = 0
    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr
        canvas.height = h * dpr
      }
      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, w, h)

      // Subtle radial backdrop
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.65)
      grad.addColorStop(0, 'rgba(0, 212, 255, 0.08)')
      grad.addColorStop(0.55, 'rgba(212, 169, 52, 0.04)')
      grad.addColorStop(1, 'rgba(8, 12, 20, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      if (!rotRef.current.dragging) {
        rotRef.current.ry += 0.0045
      }
      pulse = (pulse + 0.012) % 1

      const { rx, ry } = rotRef.current
      const cosX = Math.cos(rx), sinX = Math.sin(rx)
      const cosY = Math.cos(ry), sinY = Math.sin(ry)
      const scale = Math.min(w, h) * 0.24

      const projected = NODES.map((n) => {
        const x1 = n.x * cosY - n.z * sinY
        const z1 = n.x * sinY + n.z * cosY
        const y2 = n.y * cosX - z1 * sinX
        const z2 = n.y * sinX + z1 * cosX
        const fov = 4.2 / (4.2 + z2)
        return {
          node: n,
          sx: w * 0.5 + x1 * scale * fov,
          sy: h * 0.5 - y2 * scale * fov,
          z: z2,
          fov,
        }
      })

      // Draw edges + directional arrows + relationship labels + animated data packets
      EDGES.forEach(([a, b, rel], idx) => {
        const p1 = projected[a]
        const p2 = projected[b]
        ctx.beginPath()
        ctx.moveTo(p1.sx, p1.sy)
        ctx.lineTo(p2.sx, p2.sy)
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)'
        ctx.lineWidth = 1.3
        ctx.stroke()

        const ang = Math.atan2(p2.sy - p1.sy, p2.sx - p1.sx)
        const ax = p2.sx - Math.cos(ang) * 16
        const ay = p2.sy - Math.sin(ang) * 16
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(ax - Math.cos(ang - 0.45) * 7, ay - Math.sin(ang - 0.45) * 7)
        ctx.lineTo(ax - Math.cos(ang + 0.45) * 7, ay - Math.sin(ang + 0.45) * 7)
        ctx.closePath()
        ctx.fillStyle = p2.node.color
        ctx.fill()

        ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace'
        ctx.fillStyle = 'rgba(148, 163, 184, 0.85)'
        ctx.textAlign = 'center'
        ctx.fillText(rel, (p1.sx + p2.sx) * 0.5, (p1.sy + p2.sy) * 0.5 - 3)

        const k = (pulse + idx * 0.17) % 1
        ctx.beginPath()
        ctx.arc(p1.sx + (p2.sx - p1.sx) * k, p1.sy + (p2.sy - p1.sy) * k, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = p2.node.color
        ctx.fill()
      })

      // Sort back-to-front
      const sorted = [...projected].sort((a, b) => b.z - a.z)
      for (const p of sorted) {
        const isSel = p.node.id === selected.id
        const r = (isSel ? 13 : 9) * p.fov

        ctx.beginPath()
        ctx.arc(p.sx, p.sy, r + 6, 0, Math.PI * 2)
        ctx.fillStyle = `${p.node.color}22`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
        ctx.fillStyle = p.node.color
        ctx.fill()
        if (isSel) {
          ctx.lineWidth = 2
          ctx.strokeStyle = '#ffffff'
          ctx.stroke()
        }

        ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace'
        ctx.fillStyle = isSel ? '#ffffff' : '#cbd5e1'
        ctx.textAlign = 'center'
        ctx.fillText(p.node.label, p.sx, p.sy - r - 8)
      }

      const legendItems: [string, string][] = [
        ['#00d4ff', 'Wire/ID'],
        ['#ef4444', '@gate'],
        ['#d4a934', 'APDL/OSCAL'],
        ['#10b981', 'ML-DSA-87 DAG'],
        ['#a855f7', 'lmgate/WAF'],
      ]
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace'
      ctx.textAlign = 'left'
      let lx = 14
      const ly = h - 14
      legendItems.forEach(([c, txt]) => {
        ctx.beginPath()
        ctx.arc(lx + 4, ly - 3, 4, 0, Math.PI * 2)
        ctx.fillStyle = c
        ctx.fill()
        ctx.fillStyle = '#94a3b8'
        ctx.fillText(txt, lx + 12, ly)
        lx += ctx.measureText(txt).width + 26
      })

      ctx.restore()
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animId)
  }, [selected])

  return (
    <div className="mt-10 rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-2xl">
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-8 relative bg-[#080c14]">
          <canvas
            ref={canvasRef}
            className="w-full h-[380px] cursor-grab active:cursor-grabbing block"
            onMouseDown={(e) => {
              rotRef.current.dragging = true
              rotRef.current.lastX = e.clientX
              rotRef.current.lastY = e.clientY
            }}
            onMouseMove={(e) => {
              if (!rotRef.current.dragging) return
              const dx = e.clientX - rotRef.current.lastX
              const dy = e.clientY - rotRef.current.lastY
              rotRef.current.ry += dx * 0.008
              rotRef.current.rx += dy * 0.008
              rotRef.current.lastX = e.clientX
              rotRef.current.lastY = e.clientY
            }}
            onMouseUp={() => { rotRef.current.dragging = false }}
            onMouseLeave={() => { rotRef.current.dragging = false }}
          />
          <div className="absolute top-3 left-3 rounded-full border border-[#23304a] bg-[#0f1420]/90 px-3 py-1 font-mono text-[10.5px] text-[#00d4ff]">
            LIVE 3D TOPOLOGY · DRAG TO ORBIT · CLICK NODES ON RIGHT
          </div>
        </div>

        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#23304a] p-5 flex flex-col justify-between bg-[#0f1420]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#d4a934]">
              Control Plane Inspector
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {NODES.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelected(n)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors ${
                    selected.id === n.id
                      ? 'border-[#d4a934] bg-[#d4a934]/15 text-white'
                      : 'border-[#23304a] bg-[#080c14] text-[#94a3b8] hover:text-white'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <div className="font-mono text-[11px]" style={{ color: selected.color }}>
                {selected.role}
              </div>
              <h3 className="mt-1 text-lg font-bold text-white">{selected.label}</h3>
              <p className="mt-2 text-xs text-[#94a3b8] leading-relaxed">{selected.detail}</p>
              <div className="mt-3 rounded border border-[#23304a] bg-[#080c14] px-3 py-2 font-mono text-[11px] text-[#10b981]">
                {selected.cmd}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#23304a] flex items-center justify-between text-[11px] font-mono">
            <a href="https://mcpml.dev" className="text-[#00d4ff] hover:underline">
              Explore MCP-ML Spec -&gt;
            </a>
            <a
              href="https://my.spline.design/untitled-4NNoJRuZ2weT4oKFpEkQmuDT/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94a3b8] hover:text-white inline-flex items-center gap-1"
            >
              Spline 3D <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
