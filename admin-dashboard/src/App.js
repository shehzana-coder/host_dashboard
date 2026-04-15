import React, { useState, useEffect } from 'react';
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
  ChevronDown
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

const App = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [currentParams, setCurrentParams] = useState({});
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isMenuBottom, setIsMenuBottom] = useState(false);

  // Toggle menu position based on scroll
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setScrollPosition(position);
      // Switch to bottom menu after scrolling 100px
      setIsMenuBottom(position > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (viewId, params = {}) => {
    setCurrentView(viewId);
    setCurrentParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, component: Platform_Overview },
    { id: 'orgs', label: 'Organizations', icon: Building, component: Organization_Management },
    { id: 'health', label: 'System Health', icon: Activity, component: System_Health_Monitor },
    { id: 'revenue', label: 'Revenue', icon: CreditCard, component: Revenue_Analytics },
    { id: 'plugins', label: 'Plugins', icon: Package, component: Plugin_Distribution },
    { id: 'support', label: 'Support', icon: MessageSquare, component: Support_Ticket_System },
    { id: 'config', label: 'Config', icon: Settings, component: Platform_Configuration },
    { id: 'audit', label: 'Audit Logs', icon: FileText, component: Audit_Logs },
    { id: 'resources', label: 'Resources', icon: Server, component: Resource_Allocation },
    { id: 'admins', label: 'Admins', icon: Shield, component: Admin_User_Management },
  ];

  const getActiveComponent = () => {
    if (currentView === 'org_details') {
      return <Organization_Details onNavigate={handleNavigate} params={currentParams} />;
    }
    const item = menuItems.find(item => item.id === currentView) || menuItems[0];
    const Component = item.component;
    return <Component onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen admin-linear-bg font-sans text-primary relative" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <div className="admin-glow-top" />
      {/* Dot grid texture */}
      <div className="dot-grid-navy fixed inset-0 pointer-events-none opacity-40 z-0" />

      {/* Top Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isMenuBottom ? 'py-4 px-8' : 'nav-blur px-6 h-16 flex items-center'}`}>
        <div className={`flex items-center justify-between w-full ${isMenuBottom ? 'max-w-[1400px] mx-auto' : ''}`}>
          {/* Logo Area */}
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${isMenuBottom ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)', boxShadow: '0 0 14px rgba(14,165,233,0.4)' }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-white">VocalizeWeb Admin</span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 ml-auto relative z-50">
            {!isMenuBottom && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full w-64 group transition-colors"
                style={{ border: '1px solid rgba(125,211,252,0.18)', background: 'rgba(12,26,46,0.6)' }}>
                <Search className="w-3.5 h-3.5 text-sky-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                <input
                  type="text"
                  placeholder="Search platform..."
                  className="bg-transparent border-none outline-none text-[13px] w-full placeholder:text-primary-muted"
                  style={{ color: '#e0f2fe' }}
                />
                <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded"
                  style={{ border: '1px solid rgba(125,211,252,0.15)', background: 'rgba(14,165,233,0.08)' }}>
                  <Command className="w-2.5 h-2.5 text-sky-400" />
                  <span className="text-[10px] font-mono text-sky-400">K</span>
                </div>
              </div>
            )}

            <button className="relative p-2 text-primary-muted hover:text-sky-300 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full ring-2"
                style={{ background: '#0ea5e9', ringColor: '#081526' }} />
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold cursor-pointer transition-all"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                color: '#ffffff',
                boxShadow: '0 0 10px rgba(14,165,233,0.3)',
              }}>
              AD
            </div>
          </div>
        </div>
      </header>

      {/* Dynamic Navigation Bar */}
      <nav
        className={`fixed z-50 transition-all duration-500 custom-scrollbar ${isMenuBottom
          ? 'bottom-8 left-1/2 -translate-x-1/2 glass-pil rounded-full px-2 py-2 flex gap-1 items-center max-w-[90vw] overflow-x-auto'
          : 'top-16 left-0 right-0 pt-2 px-6 flex items-center gap-1 overflow-x-auto'
          }`}
        style={!isMenuBottom ? { borderBottom: '1px solid rgba(125,211,252,0.1)', background: 'rgba(8,21,38,0.7)', backdropFilter: 'blur(12px)' } : {}}
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setCurrentView(item.id);
              if (!isMenuBottom) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 transition-all duration-200 whitespace-nowrap"
            style={{
              ...(isMenuBottom
                ? {
                    padding: '8px 16px', borderRadius: 999,
                    background: currentView === item.id ? 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)' : 'transparent',
                    color: currentView === item.id ? '#ffffff' : 'rgba(186,230,253,0.65)',
                    fontWeight: currentView === item.id ? 600 : 400,
                    boxShadow: currentView === item.id ? '0 0 16px rgba(14,165,233,0.4)' : 'none',
                  }
                : {
                    padding: '6px 14px', paddingBottom: 10, borderRadius: 0,
                    borderBottom: currentView === item.id ? '2px solid #0ea5e9' : '2px solid transparent',
                    color: currentView === item.id ? '#38bdf8' : 'rgba(186,230,253,0.55)',
                    fontWeight: currentView === item.id ? 600 : 400,
                  }),
              fontSize: 13,
            }}
            onMouseEnter={e => { if (currentView !== item.id) e.currentTarget.style.color = '#e0f2fe'; }}
            onMouseLeave={e => { if (currentView !== item.id) e.currentTarget.style.color = isMenuBottom ? 'rgba(186,230,253,0.65)' : 'rgba(186,230,253,0.55)'; }}
          >
            <item.icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className={`transition-all duration-500 min-h-screen relative z-10 ${isMenuBottom ? 'pt-24 px-8 pb-32' : 'pt-40 px-8 pb-12'}`}>
        <div className="max-w-[1400px] mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm mb-8 font-mono" style={{ color: 'rgba(186,230,253,0.5)' }}>
            <span className="cursor-pointer transition-colors hover:text-sky-400"
              onClick={() => handleNavigate('overview')}>admin</span>
            <span style={{ color: 'rgba(125,211,252,0.3)' }}>/</span>
            <span style={{ color: '#e0f2fe' }}>{currentView === 'org_details' ? 'organization_details' : currentView}</span>
          </div>

          {getActiveComponent()}
        </div>
      </main>

    </div>
  );
};

export default App;
