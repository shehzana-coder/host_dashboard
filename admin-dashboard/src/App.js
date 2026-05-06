import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building,
  Activity,
  CreditCard,
  Package,
  MessageSquare,
  Settings,
  FileText,
  Server,
  Shield,
  Bell,
  Search,
  Command,
  ChevronLeft,
  ChevronRight,
  Mic,
} from 'lucide-react';

// Import all the components
import Platform_Overview from './Platform_Overview';
import Organization_Management from './Organization_Management';
import Organization_Details from './Organization_Details';
import System_Health_Monitor from './System_Health_Monitor';
import Subscription_Management from './Subscription_Management';
import Revenue_Analytics from './Revenue_Analytics';
import Plugin_Distribution from './Plugin_Distribution';
import Support_Ticket_System from './Support_Ticket_System';
import Platform_Configuration from './Platform_Configuration';
import Audit_Logs from './Audit_Logs';
import Admin_User_Management from './Admin_User_Management';
import Resource_Allocation from './Resource_Allocation';

const SK = {
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  navy: '#0c1a2e', navyMid: '#0e2240', deepNavy: '#081526',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
};

const App = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [currentParams, setCurrentParams] = useState({});
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleNavigate = (viewId, params = {}) => {
    setCurrentView(viewId);
    setCurrentParams(params);
  };

  const menuItems = [
    { id: 'overview',  label: 'Overview',      icon: LayoutDashboard, component: Platform_Overview },
    { id: 'orgs',      label: 'Organizations', icon: Building,        component: Organization_Management },
    { id: 'health',    label: 'System Health', icon: Activity,        component: System_Health_Monitor },
    { id: 'revenue',   label: 'Revenue',       icon: CreditCard,      component: Revenue_Analytics },
    { id: 'plugins',   label: 'Plugins',       icon: Package,         component: Plugin_Distribution },
    { id: 'support',   label: 'Support',       icon: MessageSquare,   component: Support_Ticket_System },
    { id: 'config',    label: 'Config',        icon: Settings,        component: Platform_Configuration },
    { id: 'audit',     label: 'Audit Logs',    icon: FileText,        component: Audit_Logs },
    { id: 'resources', label: 'Resources',     icon: Server,          component: Resource_Allocation },
    { id: 'admins',    label: 'Admins',        icon: Shield,          component: Admin_User_Management },
  ];

  const getActiveComponent = () => {
    if (currentView === 'org_details') {
      return <Organization_Details onNavigate={handleNavigate} params={currentParams} />;
    }
    const item = menuItems.find(i => i.id === currentView) || menuItems[0];
    const Component = item.component;
    return <Component onNavigate={handleNavigate} />;
  };

  const sidebarW = sidebarCollapsed ? 64 : 220;

  return (
    <div
      style={{
        display: 'flex', height: '100vh', overflow: 'hidden',
        background: SK.deepNavy, fontFamily: 'Roboto, sans-serif',
        color: SK.textWhite, position: 'relative',
      }}
    >
      {/* Dot-grid background */}
      <div className="dot-grid-navy" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', opacity: 0.35, zIndex: 0 }} />
      {/* Top glow */}
      <div className="admin-glow-top" />

      {/* ── Left Sidebar ─────────────────────────────────────────────────── */}
      <aside
        style={{
          width: sidebarW,
          minWidth: sidebarW,
          flexShrink: 0,
          background: SK.navy,
          borderRight: `1px solid ${SK.borderDark}`,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 40,
          transition: 'width 0.25s cubic-bezier(0.22,1,0.36,1), min-width 0.25s cubic-bezier(0.22,1,0.36,1)',
          overflow: 'hidden',
        }}
      >
        {/* Logo row */}
        <div
          style={{
            height: 56, display: 'flex', alignItems: 'center',
            padding: '0 16px', flexShrink: 0,
            borderBottom: `1px solid ${SK.borderMid}`,
            gap: 10, overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: 30, height: 30, borderRadius: 9, flexShrink: 0,
              background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 14px rgba(14,165,233,0.4)',
            }}
          >
            <Mic size={15} color="#fff" />
          </div>
          {!sidebarCollapsed && (
            <span style={{ fontSize: 14, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
              VocalizeWeb
            </span>
          )}
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto', overflowX: 'hidden' }} className="custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                title={sidebarCollapsed ? item.label : undefined}
                onClick={() => setCurrentView(item.id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  gap: 10, padding: sidebarCollapsed ? '9px 0' : '9px 12px',
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                  borderRadius: 9, border: 'none', cursor: 'pointer',
                  marginBottom: 2,
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(14,165,233,0.18) 0%, rgba(56,189,248,0.10) 100%)'
                    : 'transparent',
                  outline: isActive ? `1px solid ${SK.borderDark}` : '1px solid transparent',
                  color: isActive ? SK.sky400 : SK.textMuted,
                  fontWeight: isActive ? 600 : 400,
                  fontSize: 13,
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = SK.textSky; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = SK.textMuted; } }}
              >
                <item.icon
                  size={16}
                  style={{ flexShrink: 0, color: isActive ? SK.sky400 : 'inherit' }}
                />
                {!sidebarCollapsed && <span>{item.label}</span>}
                {/* Active dot */}
                {isActive && !sidebarCollapsed && (
                  <span style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: SK.sky400, flexShrink: 0 }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile footer */}
        <div style={{ padding: '10px 8px', borderTop: `1px solid ${SK.borderMid}`, flexShrink: 0 }}>
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: sidebarCollapsed ? '8px 0' : '8px 12px',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              borderRadius: 9, cursor: 'pointer',
              background: 'rgba(14,165,233,0.06)',
              border: `1px solid ${SK.borderMid}`,
              transition: 'background 0.15s',
              overflow: 'hidden',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(14,165,233,0.06)'}
          >
            <div
              style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: 'linear-gradient(135deg, #0ea5e9 0%, #7dd3fc 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800, color: '#fff',
                boxShadow: '0 2px 8px rgba(14,165,233,0.35)',
              }}
            >
              AD
            </div>
            {!sidebarCollapsed && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: SK.textWhite, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  Admin
                </p>
                <p style={{ fontSize: 10, color: SK.textMuted, margin: 0 }}>VocalizeWeb</p>
              </div>
            )}
          </div>
        </div>

        {/* Collapse toggle — sits on the right edge */}
        <button
          onClick={() => setSidebarCollapsed(v => !v)}
          style={{
            position: 'absolute', top: '50%', right: -12,
            transform: 'translateY(-50%)',
            width: 24, height: 24, borderRadius: '50%',
            background: SK.navyMid,
            border: `1px solid ${SK.borderDark}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', zIndex: 50,
            color: SK.textMuted,
            boxShadow: '0 2px 8px rgba(8,21,38,0.4)',
            transition: 'background 0.15s, color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = SK.sky500; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = SK.navyMid; e.currentTarget.style.color = SK.textMuted; }}
        >
          {sidebarCollapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </aside>

      {/* ── Right side: header + content ─────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden', position: 'relative', zIndex: 10 }}>

        {/* Top header — search + actions only */}
        <header
          style={{
            height: 56, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 24px',
            background: 'rgba(8,21,38,0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: `1px solid ${SK.borderDark}`,
            position: 'relative',
          }}
        >
          {/* Sky accent glow line */}
          <div style={{
            position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
            width: '70%', height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.35), transparent)',
            pointerEvents: 'none',
          }} />

          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>
            <span
              style={{ color: SK.textSky, cursor: 'pointer', transition: 'color 0.14s' }}
              onClick={() => handleNavigate('overview')}
              onMouseEnter={e => e.currentTarget.style.color = SK.sky400}
              onMouseLeave={e => e.currentTarget.style.color = SK.textSky}
            >
              admin
            </span>
            <span style={{ color: 'rgba(125,211,252,0.3)' }}>/</span>
            <span style={{ color: SK.textMuted }}>
              {currentView === 'org_details' ? 'organization_details' : currentView}
            </span>
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Search */}
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 12px', borderRadius: 999, width: 220,
                border: `1px solid ${SK.borderDark}`,
                background: 'rgba(12,26,46,0.6)',
              }}
            >
              <Search size={13} style={{ color: SK.sky400, opacity: 0.6, flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search platform..."
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  fontSize: 12, width: '100%', color: SK.textSky,
                }}
              />
              <div
                style={{
                  display: 'flex', alignItems: 'center', gap: 2,
                  padding: '2px 6px', borderRadius: 4,
                  border: `1px solid ${SK.borderMid}`,
                  background: 'rgba(14,165,233,0.08)',
                }}
              >
                <Command size={10} style={{ color: SK.sky400 }} />
                <span style={{ fontSize: 10, fontFamily: 'monospace', color: SK.sky400 }}>K</span>
              </div>
            </div>

            {/* Bell */}
            <button style={{ position: 'relative', padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}>
              <Bell size={16} />
              <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: '50%', background: SK.sky500 }} />
            </button>

            {/* Avatar */}
            <div
              style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#fff', cursor: 'pointer',
                boxShadow: '0 0 10px rgba(14,165,233,0.3)',
              }}
            >
              AD
            </div>
          </div>
        </header>

        {/* Scrollable page content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '32px 32px 48px' }} className="custom-scrollbar">
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            {getActiveComponent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
