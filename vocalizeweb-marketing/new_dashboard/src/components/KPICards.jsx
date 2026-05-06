import React from 'react'
import { Users, Bot, Zap, AlertTriangle, Clock } from 'lucide-react'

const kpis = [
  { label: 'Total Clients',      value: '1,284', change: '+12%', icon: Users,         iconBg: '#FEF3C7',  iconColor: '#92600A', changeBg: '#dcfce7', changeColor: '#16a34a' },
  { label: 'Active Assistants',  value: '347',   change: '+8%',  icon: Bot,           iconBg: '#F1F1EC',  iconColor: '#2F2F2F', changeBg: '#dcfce7', changeColor: '#16a34a' },
  { label: 'Requests / Min',     value: '2,941', change: '+23%', icon: Zap,           iconBg: '#FEF3C7',  iconColor: '#92600A', changeBg: '#dcfce7', changeColor: '#16a34a' },
  { label: 'Error Rate',         value: '0.42%', change: '−0.1%',icon: AlertTriangle, iconBg: '#FEF2F2',  iconColor: '#dc2626', changeBg: '#dcfce7', changeColor: '#16a34a' },
  { label: 'Avg Response Time',  value: '184ms', change: '−12ms',icon: Clock,         iconBg: '#ECFDF5',  iconColor: '#16a34a', changeBg: '#dcfce7', changeColor: '#16a34a' },
]

export default function KPICards() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px' }}>
      {kpis.map((k, i) => {
        const Icon = k.icon
        return (
          <div
            key={i}
            className="fade-in"
            style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid #E5E5E0',
              padding: '22px 20px',
              animationDelay: `${i * 0.06}s`,
              transition: 'background 0.18s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#FAFAF8'}
            onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '12px',
                background: k.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={16} color={k.iconColor} strokeWidth={1.8} />
              </div>
              <span style={{
                fontSize: '11px', fontWeight: 600,
                color: k.changeColor, background: k.changeBg,
                padding: '3px 9px', borderRadius: '99px',
              }}>
                {k.change}
              </span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.03em', lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: '#9A9A9A', marginTop: '5px' }}>{k.label}</div>
          </div>
        )
      })}
    </div>
  )
}
