import React, { useState } from 'react'
import Navbar from './components/Navbar'
import KPICards from './components/KPICards'
import LiveActivityGraph from './components/LiveActivityGraph'
import AssistantPerformance from './components/AssistantPerformance'
import LiveInteractions from './components/LiveInteractions'
import KnowledgePipeline from './components/KnowledgePipeline'
import ScrapingApproval from './components/ScrapingApproval'
import ErrorsAlerts from './components/ErrorsAlerts'
import UsageCost from './components/UsageCost'
import SecurityMonitoring from './components/SecurityMonitoring'
import QuickActions from './components/QuickActions'

function PlaceholderPage({ name }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: '12px' }}>
      <div style={{ fontSize: '48px' }}>🚧</div>
      <div style={{ fontSize: '20px', fontWeight: 700, color: '#1A1A1A' }}>{name}</div>
      <div style={{ fontSize: '14px', color: '#9A9A9A' }}>This section is coming soon</div>
    </div>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Overview')

  const renderContent = () => {
    if (activeTab !== 'Overview') return <PlaceholderPage name={activeTab} />

    return (
      <div style={{ padding: '32px 32px 48px', display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1440px', margin: '0 auto' }}>

        {/* ── Header ─────────────────────────────────────────── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '34px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.04em', lineHeight: 1 }}>
              Welcome, Admin
            </h1>
            <p style={{ fontSize: '13px', color: '#9A9A9A', marginTop: '6px', fontWeight: 400 }}>
              Friday, April 17, 2026 &nbsp;·&nbsp; All systems operational
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[
              { dot: 'status-dot-green',  label: 'API Gateway', color: '#16a34a' },
              { dot: 'status-dot-green',  label: 'STT / TTS',   color: '#16a34a' },
              { dot: 'status-dot-yellow', label: 'EU-West',     color: '#6B6B6B' },
            ].map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: '#FFFFFF', border: '1px solid #E5E5E0',
                padding: '6px 14px', borderRadius: '99px',
              }}>
                <span className={`${s.dot} pulse`} />
                <span style={{ fontSize: '12px', fontWeight: 500, color: s.color }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── KPI Row ────────────────────────────────────────── */}
        <KPICards />

        {/* ── Row 1: Activity Graph (wide) + Quick Actions ───── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: '20px', alignItems: 'start' }}>
          <LiveActivityGraph />
          <QuickActions />
        </div>

        {/* ── Row 2: Assistant Perf + Live Interactions ──────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px', alignItems: 'start' }}>
          <AssistantPerformance />
          <LiveInteractions />
        </div>

        {/* ── Row 3: Knowledge Pipeline + Scraping + Errors ──── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', alignItems: 'start' }}>
          <KnowledgePipeline />
          <ScrapingApproval />
          <ErrorsAlerts />
        </div>

        {/* ── Row 4: Usage & Cost + Security ─────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'start' }}>
          <UsageCost />
          <SecurityMonitoring />
        </div>

      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F7F7F5', fontFamily: "'Inter', sans-serif" }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>{renderContent()}</main>
    </div>
  )
}
