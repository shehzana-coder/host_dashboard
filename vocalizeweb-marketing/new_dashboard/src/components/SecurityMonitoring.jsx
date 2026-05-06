import React from 'react'
import { Shield, AlertTriangle, Globe, Key } from 'lucide-react'

const alerts = [
  { type: 'Brute Force',     ip: '185.220.101.47', location: 'RU', attempts: 847, severity: 'critical' },
  { type: 'API Abuse',       ip: '103.21.244.0',   location: 'CN', attempts: 312, severity: 'warning'  },
  { type: 'Unusual Pattern', ip: '45.33.32.156',   location: 'US', attempts: 89,  severity: 'info'     },
]
const ipSummary = [
  { country: 'United States',  pct: 72, flag: '🇺🇸' },
  { country: 'Germany',        pct: 14, flag: '🇩🇪' },
  { country: 'United Kingdom', pct: 7,  flag: '🇬🇧' },
  { country: 'Other',          pct: 7,  flag: '🌍'  },
]
const sev = {
  critical: { border: '#fecaca', bg: '#FEF2F2', color: '#dc2626' },
  warning:  { border: '#F4C84A', bg: '#FFFBEB', color: '#92600A' },
  info:     { border: '#bfdbfe', bg: '#eff6ff', color: '#2563eb' },
}

export default function SecurityMonitoring() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Security</div>
          <div className="text-sub">Threats & access patterns</div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: '10px', background: '#F1F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield size={15} color="#2F2F2F" strokeWidth={2} />
        </div>
      </div>

      {/* Threats — 3 items */}
      <div style={{ fontSize: '11px', fontWeight: 500, color: '#9A9A9A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Active Threats</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
        {alerts.map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '9px 11px', borderRadius: '10px', background: sev[a.severity].bg, border: `1px solid ${sev[a.severity].border}` }}>
            <AlertTriangle size={13} color={sev[a.severity].color} strokeWidth={2} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#1A1A1A' }}>{a.type}</div>
              <div style={{ fontSize: '10px', color: '#9A9A9A', display: 'flex', gap: '4px', marginTop: '1px' }}>
                <Globe size={9} strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
                <span>{a.ip} · {a.location} · {a.attempts} attempts</span>
              </div>
            </div>
            <span className={`badge-${a.severity}`}>{a.severity}</span>
          </div>
        ))}
      </div>

      {/* API misuse — compact bars */}
      <div style={{ padding: '12px', borderRadius: '12px', background: '#F7F7F5', border: '1px solid #ECECE7', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
          <Key size={12} color="#92600A" strokeWidth={2} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#1A1A1A' }}>API Misuse</span>
        </div>
        {[
          { label: 'Invalid keys',      value: 234, max: 500, color: '#f87171' },
          { label: 'Rate violations',   value: 89,  max: 200, color: '#fb923c' },
          { label: 'Expired tokens',    value: 45,  max: 100, color: '#F4C84A' },
        ].map((m, i) => (
          <div key={i} style={{ marginBottom: i < 2 ? '8px' : 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <span style={{ fontSize: '11px', color: '#6B6B6B' }}>{m.label}</span>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#1A1A1A' }}>{m.value}</span>
            </div>
            <div className="progress-bar-track" style={{ height: '5px' }}>
              <div style={{ width: `${(m.value / m.max) * 100}%`, height: '100%', borderRadius: '99px', background: m.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* IP origin */}
      <div>
        <div style={{ fontSize: '11px', fontWeight: 500, color: '#9A9A9A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>IP Origins</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {ipSummary.map((ip, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', flexShrink: 0 }}>{ip.flag}</span>
              <span style={{ fontSize: '11px', color: '#1A1A1A', fontWeight: 500, width: '110px', flexShrink: 0 }}>{ip.country}</span>
              <div style={{ flex: 1 }}>
                <div className="progress-bar-track" style={{ height: '5px' }}>
                  <div className="progress-bar-fill-yellow" style={{ width: `${ip.pct}%` }} />
                </div>
              </div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#1A1A1A', width: '28px', textAlign: 'right' }}>{ip.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
