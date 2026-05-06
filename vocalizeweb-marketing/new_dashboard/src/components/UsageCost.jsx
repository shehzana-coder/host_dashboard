import React from 'react'
import { DollarSign, Mic, Cpu, TrendingUp } from 'lucide-react'

const clients = [
  { name: 'Acme Corp',    cost: 312.40, pct: 88 },
  { name: 'TechFlow Inc', cost: 208.20, pct: 62 },
  { name: 'NovaSoft',     cost: 141.60, pct: 44 },
  { name: 'DataBridge',   cost: 89.30,  pct: 28 },
]

const tokenData = [30,45,38,52,48,61,55,70,65,82,78,91]
const months    = ['J','F','M','A','M','J','J','A','S','O','N','D']

function BarChart({ data, labels }) {
  const max = Math.max(...data)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '64px' }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
          <div style={{
            width: '100%', borderRadius: '3px 3px 0 0',
            height: `${(v / max) * 54}px`,
            background: i === data.length - 1 ? '#F4C84A' : i === data.length - 2 ? '#FEF3C7' : '#E5E5E0',
            minHeight: '3px',
          }} />
          <span style={{ fontSize: '8px', color: '#9A9A9A' }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}

export default function UsageCost() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Usage & Cost</div>
          <div className="text-sub">Token & voice processing</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#ECFDF5', padding: '4px 10px', borderRadius: '99px', border: '1px solid #bbf7d0' }}>
          <TrendingUp size={11} color="#16a34a" strokeWidth={2} />
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#16a34a' }}>+18% MoM</span>
        </div>
      </div>

      {/* 3 summary tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '20px' }}>
        {[
          { icon: Cpu,        label: 'Tokens',      value: '10.1M',   iconBg: '#FEF9E7', iconColor: '#92600A' },
          { icon: Mic,        label: 'Voice Hours', value: '2,020h',  iconBg: '#F1F1EC', iconColor: '#2F2F2F' },
          { icon: DollarSign, label: 'Total Cost',  value: '$751',    iconBg: '#ECFDF5', iconColor: '#16a34a' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} style={{ background: '#F7F7F5', borderRadius: '12px', border: '1px solid #E5E5E0', padding: '12px', textAlign: 'center' }}>
              <div style={{ width: 28, height: 28, borderRadius: '8px', background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                <Icon size={13} color={s.iconColor} strokeWidth={2} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: '#9A9A9A', marginTop: '1px' }}>{s.label}</div>
            </div>
          )
        })}
      </div>

      {/* Bar chart */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: '#6B6B6B', marginBottom: '8px' }}>Token Usage (M) — 2025</div>
        <BarChart data={tokenData} labels={months} />
      </div>

      {/* Cost per client — compact */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 500, color: '#9A9A9A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Cost per Client</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {clients.map((c, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A' }}>{c.name}</span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#1A1A1A' }}>${c.cost.toFixed(0)}</span>
              </div>
              <div className="progress-bar-track" style={{ height: '5px' }}>
                <div className="progress-bar-fill-yellow" style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
