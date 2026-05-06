import React, { useEffect, useState } from 'react'
import { Activity, Mic, Cpu } from 'lucide-react'

function generatePoints(count = 24, base = 60, variance = 30) {
  return Array.from({ length: count }, (_, i) => ({
    x: i, y: base + Math.sin(i * 0.5) * variance + Math.random() * 20,
  }))
}
function toSvgPath(points, w, h, maxY = 120) {
  const xStep = w / (points.length - 1)
  return points.map((p, i) => {
    const x = i * xStep
    const y = h - (p.y / maxY) * h
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')
}
function toAreaPath(points, w, h, maxY = 120) {
  return `${toSvgPath(points, w, h, maxY)} L ${w.toFixed(1)} ${h} L 0 ${h} Z`
}

const timeLabels = ['00:00','02:00','04:00','06:00','08:00','10:00','12:00','14:00','16:00','18:00','20:00','22:00']

export default function LiveActivityGraph() {
  const [points, setPoints] = useState(() => generatePoints(24, 65, 28))
  const [sessions, setSessions] = useState(142)

  useEffect(() => {
    const iv = setInterval(() => {
      setPoints(prev => [...prev.slice(1), { x: prev.length, y: 40 + Math.random() * 70 }])
      setSessions(s => Math.max(80, s + Math.floor(Math.random() * 5) - 2))
    }, 2000)
    return () => clearInterval(iv)
  }, [])

  const W = 520, H = 110
  const linePath = toSvgPath(points, W, H, 120)
  const areaPath = toAreaPath(points, W, H, 120)

  return (
    <div className="neu-card-yellow hover-lift fade-in" style={{ padding: '24px', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Live System Activity</div>
          <div className="text-sub">Requests over time (last 24h)</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#F1F1EC', padding: '6px 14px', borderRadius: '99px', border: '1px solid #E5E5E0' }}>
          <span className="status-dot-green pulse" />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#16a34a' }}>Healthy</span>
        </div>
      </div>

      <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#F7F7F5', padding: '8px 0 0' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block', height: '110px' }}>
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4C84A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F4C84A" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#areaGrad)" />
          <path d={linePath} fill="none" stroke="#F4C84A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="chart-line" />
        </svg>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
        {timeLabels.map(l => (
          <span key={l} style={{ fontSize: '10px', color: '#9A9A9A', fontWeight: 500 }}>{l}</span>
        ))}
      </div>

      {/* Bottom stat tiles */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
        {[
          { icon: Mic,      iconBg: '#FEF3C7', iconColor: '#92600A', value: sessions, label: 'Active Sessions' },
          { icon: Activity, iconBg: '#F1F1EC', iconColor: '#2F2F2F', value: '2,941',  label: 'Req / Min' },
          { icon: Cpu,      iconBg: '#ECFDF5', iconColor: '#16a34a', value: '98.7%',  label: 'Uptime' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="neu-inset" style={{ flex: 1, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '10px', background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={14} color={s.iconColor} strokeWidth={2} />
              </div>
              <div>
                <div className="text-value-sm">{s.value}</div>
                <div className="text-tiny" style={{ marginTop: '2px' }}>{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
