import React, { useState } from 'react'
import { UserX, Key, Power, ChevronDown, AlertTriangle } from 'lucide-react'

const clients = ['Acme Corp', 'TechFlow Inc', 'NovaSoft', 'DataBridge', 'Vertex AI Labs']

export default function QuickActions() {
  const [selectedClient, setSelectedClient] = useState('Acme Corp')
  const [showDropdown, setShowDropdown] = useState(false)
  const [killConfirm, setKillConfirm] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2500)
  }

  return (
    <div className="neu-card-dark fade-in" style={{ padding: '24px', position: 'relative' }}>
      {toast && (
        <div style={{
          position: 'absolute', top: '12px', right: '12px', left: '12px',
          background: toast.type === 'danger' ? '#dc2626' : '#F4C84A',
          color: toast.type === 'danger' ? '#fff' : '#1A1A1A',
          padding: '10px 14px', borderRadius: '10px',
          fontSize: '12px', fontWeight: 600, zIndex: 10,
          animation: 'fadeIn 0.3s ease',
        }}>
          {toast.msg}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.02em' }}>Quick Actions</div>
          <div style={{ fontSize: '12px', color: '#9A9A9A', marginTop: '2px' }}>Admin controls</div>
        </div>
        <div style={{ width: 34, height: 34, borderRadius: '11px', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Power size={15} color="#92600A" strokeWidth={2} />
        </div>
      </div>

      {/* Client selector */}
      <div style={{ marginBottom: '16px', position: 'relative' }}>
        <div style={{ fontSize: '11px', color: '#9A9A9A', marginBottom: '6px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Target Client</div>
        <button onClick={() => setShowDropdown(!showDropdown)} style={{
          width: '100%', padding: '10px 14px', borderRadius: '10px',
          background: '#3A3A3A', border: '1px solid #4A4A4A',
          color: '#FFFFFF', fontSize: '13px', fontWeight: 500,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
        }}>
          {selectedClient}
          <ChevronDown size={14} color="#9A9A9A" strokeWidth={2} />
        </button>
        {showDropdown && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20,
            background: '#3A3A3A', border: '1px solid #4A4A4A', borderRadius: '10px',
            marginTop: '4px', overflow: 'hidden',
          }}>
            {clients.map(c => (
              <div key={c} onClick={() => { setSelectedClient(c); setShowDropdown(false) }}
                style={{
                  padding: '10px 14px', fontSize: '13px',
                  color: c === selectedClient ? '#F4C84A' : '#CCCCCC',
                  cursor: 'pointer', fontWeight: c === selectedClient ? 600 : 400,
                  background: c === selectedClient ? '#2F2F2F' : 'transparent',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#444'}
                onMouseLeave={e => e.currentTarget.style.background = c === selectedClient ? '#2F2F2F' : 'transparent'}
              >
                {c}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        {[
          { icon: UserX, iconBg: '#FEF2F2', iconColor: '#dc2626', label: 'Disable Client',  sub: 'Suspend access immediately', action: () => showToast(`Client "${selectedClient}" disabled`) },
          { icon: Key,   iconBg: '#FEF9E7', iconColor: '#92600A', label: 'Reset API Key',   sub: 'Generate new credentials',   action: () => showToast(`API key reset for "${selectedClient}"`) },
        ].map((btn, i) => {
          const Icon = btn.icon
          return (
            <button key={i} onClick={btn.action} style={{
              width: '100%', padding: '12px', borderRadius: '12px',
              background: '#3A3A3A', border: '1px solid #4A4A4A',
              color: '#FFFFFF', fontSize: '13px', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '10px',
              cursor: 'pointer', transition: 'background 0.18s', fontFamily: 'Inter, sans-serif',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#444'}
              onMouseLeave={e => e.currentTarget.style.background = '#3A3A3A'}
            >
              <div style={{ width: 26, height: 26, borderRadius: '8px', background: btn.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={13} color={btn.iconColor} strokeWidth={2} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '13px', fontWeight: 600 }}>{btn.label}</div>
                <div style={{ fontSize: '10px', color: '#9A9A9A', marginTop: '1px' }}>{btn.sub}</div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Kill switch */}
      <div style={{ borderTop: '1px solid #3A3A3A', paddingTop: '16px' }}>
        <div style={{ fontSize: '11px', color: '#9A9A9A', marginBottom: '8px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '5px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          <AlertTriangle size={11} color="#dc2626" strokeWidth={2} />
          Emergency Stop
        </div>
        {!killConfirm ? (
          <button className="btn-danger" style={{ width: '100%', padding: '12px', fontSize: '13px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            onClick={() => setKillConfirm(true)}>
            <Power size={14} strokeWidth={2} /> Kill Switch — Stop All
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ flex: 1, padding: '10px', borderRadius: '10px', background: '#dc2626', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
              onClick={() => { setKillConfirm(false); showToast('⚠ Emergency stop activated!', 'danger') }}>
              Confirm
            </button>
            <button style={{ flex: 1, padding: '10px', borderRadius: '10px', background: '#3A3A3A', color: '#CCC', border: '1px solid #4A4A4A', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
              onClick={() => setKillConfirm(false)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
