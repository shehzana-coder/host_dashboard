import React from 'react'
import { Settings, Bell, User, Mic } from 'lucide-react'

const tabs = ['Overview','Clients','Assistants','Live Interactions','Knowledge Pipeline','Scraping Control','Errors & Alerts','Usage & Cost','Security','Settings']

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav style={{
      background: '#FFFFFF',
      borderBottom: '1px solid #E5E5E0',
      padding: '0 28px',
      display: 'flex',
      alignItems: 'center',
      height: '62px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '28px', flexShrink: 0 }}>
        <div style={{
          width: 32, height: 32, borderRadius: '11px',
          background: '#2F2F2F',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Mic size={15} color="#F4C84A" strokeWidth={2} />
        </div>
        <span style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.03em' }}>Vocalize</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={activeTab === tab ? 'pill-active' : 'pill-nav'}
            style={{ border: 'none', flexShrink: 0 }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Right icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '16px', flexShrink: 0 }}>
        {[Settings, Bell, User].map((Icon, i) => (
          <button
            key={i}
            style={{
              width: 36, height: 36, borderRadius: '10px',
              background: '#F7F7F5',
              border: '1px solid #E5E5E0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'background 0.18s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#F4C84A'; e.currentTarget.style.borderColor = '#F4C84A' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#F7F7F5'; e.currentTarget.style.borderColor = '#E5E5E0' }}
          >
            <Icon size={16} color="#6B6B6B" strokeWidth={1.8} />
          </button>
        ))}
        <div style={{
          width: 36, height: 36, borderRadius: '10px',
          background: '#2F2F2F',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', marginLeft: '4px',
          fontSize: '13px', fontWeight: 700, color: '#F4C84A',
        }}>
          A
        </div>
      </div>
    </nav>
  )
}
