import React from 'react'
import { Bot, TrendingDown, Timer } from 'lucide-react'

// Show only top 4 — keeps card compact
const assistants = [
  { name: 'SalesBot Pro',  calls: 4821, latency: 142, failRate: 0.3, score: 98 },
  { name: 'SupportAI v2',  calls: 3204, latency: 178, failRate: 0.8, score: 94 },
  { name: 'OnboardingBot', calls: 2190, latency: 165, failRate: 1.2, score: 91 },
  { name: 'BillingAssist', calls: 1847, latency: 210, failRate: 2.1, score: 85 },
]

function CircleProgress({ value, size = 44, color = '#F4C84A' }) {
  const r = 17, circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <svg width={size} height={size} viewBox="0 0 44 44">
      <circle cx="22" cy="22" r={r} className="circle-track" />
      <circle cx="22" cy="22" r={r} className="circle-fill" stroke={color}
        style={{ strokeDasharray: circ, strokeDashoffset: offset }} />
      <text x="22" y="26" textAnchor="middle" fontSize="9" fontWeight="800"
        fill="#1A1A1A" fontFamily="Inter, sans-serif">{value}</text>
    </svg>
  )
}

export default function AssistantPerformance() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Assistants</div>
          <div className="text-sub">Performance overview</div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: '10px', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bot size={15} color="#92600A" strokeWidth={2} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {assistants.map((a, i) => {
          const scoreColor = a.score >= 90 ? '#F4C84A' : a.score >= 80 ? '#fb923c' : '#f87171'
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '10px 12px', borderRadius: '12px',
              background: i === 0 ? '#FFFBEB' : 'transparent',
              border: `1px solid ${i === 0 ? '#F4C84A' : 'transparent'}`,
            }}>
              <CircleProgress value={a.score} size={42} color={scoreColor} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#1A1A1A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
                  <span style={{ fontSize: '11px', color: '#9A9A9A', display: 'flex', alignItems: 'center', gap: '2px' }}>
                    <Timer size={9} strokeWidth={2} /> {a.latency}ms
                  </span>
                  {a.failRate > 1.5 && (
                    <span style={{ fontSize: '11px', color: '#f87171', display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <TrendingDown size={9} strokeWidth={2} color="#f87171" /> {a.failRate}%
                    </span>
                  )}
                </div>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A', flexShrink: 0 }}>
                {(a.calls / 1000).toFixed(1)}k
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #ECECE7', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#9A9A9A' }}>5 assistants total</span>
        <span style={{ fontSize: '11px', fontWeight: 600, color: '#F4C84A', cursor: 'pointer' }}>View all →</span>
      </div>
    </div>
  )
}
