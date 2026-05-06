import React from 'react'
import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

// Show only 4 most recent — keeps card clean
const errors = [
  { id: 1, severity: 'critical', message: 'STT service timeout — SalesBot Pro',     time: '14:31:02', count: 47  },
  { id: 2, severity: 'critical', message: 'Vector DB connection pool exhausted',     time: '14:28:44', count: 12  },
  { id: 3, severity: 'warning',  message: 'Elevated latency EU-West (>300ms)',       time: '14:25:11', count: 203 },
  { id: 4, severity: 'warning',  message: 'Rate limit approaching — Client #1042',  time: '14:22:38', count: 8   },
]
const cfg = {
  critical: { icon: AlertTriangle, badgeClass: 'badge-critical', color: '#dc2626', bg: '#FEF2F2', border: '#fecaca' },
  warning:  { icon: AlertCircle,  badgeClass: 'badge-warning',  color: '#92600A', bg: '#FFFBEB', border: '#F4C84A' },
  info:     { icon: Info,         badgeClass: 'badge-info',     color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
}

// Tiny sparkline
function Spike() {
  const pts = [4,6,5,8,12,9,15,22,18,47]
  const max = 47, W = 64, H = 24
  const path = pts.map((v, i) => {
    const x = (i / (pts.length - 1)) * W
    const y = H - (v / max) * H
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
  return (
    <svg width={W} height={H}>
      <polyline points={path} fill="none" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ErrorsAlerts() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <div className="text-title">Errors & Alerts</div>
          <div className="text-sub">Last 30 minutes</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <span className="badge-critical">2 Critical</span>
          <span className="badge-warning">2 Warning</span>
        </div>
      </div>

      {/* Spike banner — compact */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: '10px', background: '#FEF2F2', border: '1px solid #fecaca', marginBottom: '14px' }}>
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#dc2626' }}>Spike detected</div>
          <div style={{ fontSize: '10px', color: '#9A9A9A', marginTop: '1px' }}>+312% in last 5 min</div>
        </div>
        <Spike />
      </div>

      {/* Error list — 4 items, no scroll */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {errors.map(e => {
          const c = cfg[e.severity]
          const Icon = c.icon
          return (
            <div key={e.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', padding: '9px 11px', borderRadius: '10px', background: c.bg, border: `1px solid ${c.border}` }}>
              <Icon size={13} color={c.color} strokeWidth={2} style={{ marginTop: '1px', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A', lineHeight: 1.4 }}>{e.message}</div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '2px' }}>
                  <span style={{ fontSize: '10px', color: '#9A9A9A' }}>{e.time}</span>
                  {e.count > 1 && <span style={{ fontSize: '10px', fontWeight: 700, color: c.color }}>×{e.count}</span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
