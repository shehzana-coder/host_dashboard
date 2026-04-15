import React, { useState } from 'react';
import {
    Home, MessageSquare, Database, Settings, CreditCard,
    HelpCircle, Menu, Activity, Clock, Star, Mic, Volume2,
    Flag, ArrowRight, Search, Shield
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import VoiceInteractionsPage from './Voice_Interactions';
import KnowledgeBaseManagement from './Knowledge_Base';
import PluginSettings from './Plugin_Settings';
import SubscriptionBilling from './Subscription_Billing';
import SupportDocumentation from './Support_Documentation';
import ScrapingPermissions from './Scraping_Permissions';

// ─── Theme Tokens ─────────────────────────────────────────────────────────────
const SK = {
    deepNavy:    '#081526',
    navy:        '#0c1a2e',
    navyMid:     '#0e2240',
    sky500:      '#0ea5e9',
    sky400:      '#38bdf8',
    sky300:      '#7dd3fc',
    sky200:      '#bae6fd',
    sky100:      '#e0f2fe',
    white:       '#ffffff',
    borderDark:  'rgba(125,211,252,0.18)',
    borderMid:   'rgba(125,211,252,0.12)',
    glowPrimary: 'rgba(56,189,248,0.15)',
    textWhite:   '#ffffff',
    textSky:     '#e0f2fe',
    textMuted:   'rgba(186,230,253,0.65)',
    green:       '#10B981',
    red:         '#EF4444',
    amber:       '#F59E0B',
    purple:      '#8B5CF6',
    cyan:        '#06B6D4',
    orange:      '#F97316',
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const mockData = {
    kpis: {
        totalInteractions: { week: 2156, trend: 12.5 },
        avgResponseTime: { value: 3.2, successRate: 94.8 },
        satisfaction: { score: 4.6 }
    },
    quickStats: { voiceQueries: 15234, textQueries: 4567 },
    mostAsked: [
        { question: 'What are the admission requirements?', count: 1234 },
        { question: 'How do I apply for financial aid?', count: 987 },
        { question: 'What is the application deadline?', count: 856 },
        { question: 'What programs do you offer?', count: 743 },
        { question: 'How can I schedule a campus tour?', count: 621 }
    ],
    interactionTrends: [
        { date: 'Mon', interactions: 280 }, { date: 'Tue', interactions: 320 },
        { date: 'Wed', interactions: 395 }, { date: 'Thu', interactions: 410 },
        { date: 'Fri', interactions: 378 }, { date: 'Sat', interactions: 245 },
        { date: 'Sun', interactions: 198 }
    ],
    peakHours: [
        { hour: '8AM', value: 45 }, { hour: '9AM', value: 89 }, { hour: '10AM', value: 134 },
        { hour: '11AM', value: 156 }, { hour: '12PM', value: 178 }, { hour: '1PM', value: 198 },
        { hour: '2PM', value: 234 }, { hour: '3PM', value: 198 }, { hour: '4PM', value: 167 },
        { hour: '5PM', value: 134 }, { hour: '6PM', value: 89 }, { hour: '7PM', value: 56 }
    ]
};

// ─── Chart tooltip — dark card ────────────────────────────────────────────────
const tooltipStyle = {
    backgroundColor: SK.navyMid,
    border: `1px solid ${SK.borderDark}`,
    borderRadius: '8px',
    color: SK.textSky,
    fontSize: '12px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.32)'
};

// ─── Colorful icon config per nav item ───────────────────────────────────────
const menuItems = [
    { id: 'home',         name: 'Dashboard',       icon: Home,        iconColor: SK.sky400,   iconBg: 'rgba(56,189,248,0.12)'   },
    { id: 'settings',    name: 'Plugin Settings',  icon: Settings,    iconColor: SK.purple,   iconBg: 'rgba(139,92,246,0.12)'   },
    { id: 'interactions',name: 'Interactions',     icon: Volume2,     iconColor: SK.green,    iconBg: 'rgba(16,185,129,0.12)'   },
    { id: 'knowledge',   name: 'Knowledge',        icon: Database,    iconColor: SK.amber,    iconBg: 'rgba(245,158,11,0.12)'   },
    { id: 'scraping',    name: 'Scraping',         icon: Shield,      iconColor: SK.red,      iconBg: 'rgba(239,68,68,0.12)'    },
    { id: 'billing',     name: 'Billing',          icon: CreditCard,  iconColor: SK.cyan,     iconBg: 'rgba(6,182,212,0.12)'    },
    { id: 'support',     name: 'Help',             icon: HelpCircle,  iconColor: SK.orange,   iconBg: 'rgba(249,115,22,0.12)'   },
];

// ─── Root Layout ──────────────────────────────────────────────────────────────
const VocalizeWebDashboard = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const pageLabel = menuItems.find(m => m.id === currentPage)?.name ?? currentPage;

    return (
        <div className="flex h-screen overflow-hidden font-sans"
            style={{ background: SK.deepNavy, color: SK.textWhite }}>

            {/* Dot-grid / mesh background */}
            <div className="linear-bg" />

            {/* ── Sidebar ─────────────────────────────────────────────── */}
            <aside
                style={{
                    width: sidebarOpen ? '240px' : '64px',
                    minWidth: sidebarOpen ? '240px' : '64px',
                    background: SK.navy,
                    borderRight: `1px solid ${SK.borderDark}`,
                    transition: 'width 0.28s cubic-bezier(0.22,1,0.36,1), min-width 0.28s cubic-bezier(0.22,1,0.36,1)',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 50,
                    position: 'relative',
                    flexShrink: 0
                }}
            >
                {/* Logo row */}
                <div style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 16px', flexShrink: 0, borderBottom: `1px solid ${SK.borderMid}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
                        <div style={{
                            width: 30, height: 30, borderRadius: 9,
                            background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: '0 2px 10px rgba(14,165,233,0.40)'
                        }}>
                            <Mic size={16} color="#fff" />
                        </div>
                        {sidebarOpen && (
                            <span style={{
                                fontSize: 15, fontWeight: 700,
                                fontFamily: 'var(--font-display)',
                                color: SK.textWhite,
                                letterSpacing: '-0.025em',
                                whiteSpace: 'nowrap'
                            }}>
                                Vocalize
                            </span>
                        )}
                    </div>
                </div>

                {/* Search */}
                <div style={{ padding: '10px 12px', marginBottom: 4 }}>
                    <div className="search-box">
                        <Search size={13} style={{ flexShrink: 0, color: SK.textMuted }} />
                        {sidebarOpen && <span style={{ color: SK.textMuted }}>Search...</span>}
                        {sidebarOpen && <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, opacity: 0.35, color: SK.textSky }}>⌘K</span>}
                    </div>
                </div>

                {/* Nav items */}
                <nav style={{ flex: 1, padding: '4px 12px', overflowY: 'auto' }} className="custom-scrollbar">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {menuItems.map(item => {
                            const isActive = currentPage === item.id;
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => setCurrentPage(item.id)}
                                    title={item.name}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 9,
                                        padding: sidebarOpen ? '8px 10px' : '8px 0',
                                        justifyContent: sidebarOpen ? 'flex-start' : 'center',
                                        borderRadius: 8,
                                        cursor: 'pointer',
                                        border: `1px solid ${isActive ? SK.borderDark : 'transparent'}`,
                                        background: isActive
                                            ? 'linear-gradient(135deg, rgba(14,165,233,0.18) 0%, rgba(56,189,248,0.10) 100%)'
                                            : 'transparent',
                                        transition: 'all 0.15s ease',
                                    }}
                                    onMouseEnter={e => {
                                        if (!isActive) e.currentTarget.style.background = 'rgba(125,211,252,0.06)';
                                    }}
                                    onMouseLeave={e => {
                                        if (!isActive) e.currentTarget.style.background = 'transparent';
                                    }}
                                >
                                    {/* Colorful icon bubble */}
                                    <div style={{
                                        width: 28, height: 28,
                                        borderRadius: 7,
                                        background: item.iconBg,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                        border: `1px solid ${item.iconColor}22`,
                                    }}>
                                        <item.icon size={14} color={item.iconColor} />
                                    </div>
                                    {sidebarOpen && (
                                        <span style={{
                                            fontSize: 12.5,
                                            fontWeight: isActive ? 600 : 500,
                                            color: isActive ? SK.textSky : SK.textMuted,
                                            letterSpacing: '-0.01em',
                                            whiteSpace: 'nowrap',
                                        }}>
                                            {item.name}
                                        </span>
                                    )}
                                    {isActive && sidebarOpen && (
                                        <div style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: SK.sky400 }} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </nav>

                {/* Profile footer */}
                <div style={{ padding: 12, borderTop: `1px solid ${SK.borderMid}` }}>
                    <div
                        style={{
                            display: 'flex', alignItems: 'center',
                            gap: 9,
                            padding: sidebarOpen ? '8px 10px' : '8px 0',
                            justifyContent: sidebarOpen ? 'flex-start' : 'center',
                            borderRadius: 8,
                            cursor: 'pointer',
                            border: `1px solid ${SK.borderMid}`,
                            background: 'rgba(14,165,233,0.06)',
                            transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.10)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(14,165,233,0.06)'}
                    >
                        <div style={{
                            width: 28, height: 28, borderRadius: 8,
                            background: 'linear-gradient(135deg, #0ea5e9 0%, #7dd3fc 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 10, fontWeight: 800, color: '#fff',
                            flexShrink: 0,
                            boxShadow: '0 2px 8px rgba(14,165,233,0.35)'
                        }}>
                            NU
                        </div>
                        {sidebarOpen && (
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontSize: 12, fontWeight: 600, color: SK.textWhite, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    Namal University
                                </p>
                                <p style={{ fontSize: 10, color: SK.textMuted, margin: 0 }}>Admin</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* ── Main area ───────────────────────────────────────────── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>

                {/* Header */}
                <header style={{
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 24px',
                    background: `rgba(8,21,38,0.85)`,
                    backdropFilter: 'blur(12px)',
                    borderBottom: `1px solid ${SK.borderDark}`,
                    zIndex: 40,
                    flexShrink: 0,
                    position: 'relative'
                }}>
                    {/* Sky blue accent glow line */}
                    <div className="glow-top" />

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <button
                            onClick={() => setSidebarOpen(v => !v)}
                            style={{ padding: 6, background: 'rgba(125,211,252,0.06)', border: `1px solid ${SK.borderMid}`, cursor: 'pointer', color: SK.textMuted, borderRadius: 6, display: 'flex', transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.color = SK.sky400; e.currentTarget.style.borderColor = SK.borderDark; }}
                            onMouseLeave={e => { e.currentTarget.style.color = SK.textMuted; e.currentTarget.style.borderColor = SK.borderMid; }}
                        >
                            <Menu size={15} />
                        </button>
                        <div style={{ width: 1, height: 16, background: SK.borderMid }} />
                        {/* Breadcrumb */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                            <span style={{ fontWeight: 600, color: SK.textSky }}>Vocalize</span>
                            <span style={{ color: SK.textMuted }}>/</span>
                            <span style={{ color: SK.textMuted }}>{pageLabel}</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button className="btn-ghost">
                            <Flag size={13} color={SK.amber} />
                            Report Issue
                        </button>
                        {/* Live monitor chip */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 7,
                            padding: '5px 12px',
                            background: 'rgba(16,185,129,0.08)',
                            border: '1px solid rgba(16,185,129,0.22)',
                            borderRadius: 8,
                            fontSize: 11, fontWeight: 600,
                            color: SK.green
                        }}>
                            <span className="dot-live" />
                            Live Monitor
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, overflowY: 'auto' }} className="custom-scrollbar">
                    <div style={{ maxWidth: 1200, margin: '0 auto', minHeight: '100%' }}>
                        {currentPage === 'home'         && <HomePage data={mockData} />}
                        {currentPage === 'settings'     && <PluginSettings />}
                        {currentPage === 'interactions' && <VoiceInteractionsPage />}
                        {currentPage === 'knowledge'    && <KnowledgeBaseManagement />}
                        {currentPage === 'scraping'     && <ScrapingPermissions />}
                        {currentPage === 'billing'      && <SubscriptionBilling />}
                        {currentPage === 'support'      && <SupportDocumentation />}
                    </div>
                </main>
            </div>
        </div>
    );
};

// ─── Home Page ────────────────────────────────────────────────────────────────
const HomePage = ({ data }) => (
    <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 36 }}>

        {/* Hero */}
        <div style={{ paddingTop: 8 }}>
            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 12px', borderRadius: 999,
                background: 'rgba(14,165,233,0.10)',
                border: '1px solid rgba(14,165,233,0.25)',
                fontSize: 11, fontWeight: 700, color: SK.sky400,
                letterSpacing: '0.05em', textTransform: 'uppercase',
                marginBottom: 16
            }}>
                <Activity size={11} color={SK.sky400} />
                Live Dashboard
            </div>
            <h1 style={{
                fontSize: 30, fontWeight: 700, lineHeight: 1.15,
                fontFamily: 'var(--font-display)',
                color: SK.textWhite, margin: '0 0 10px',
                letterSpacing: '-0.03em', maxWidth: 520
            }}>
                Everything your assistant{' '}
                <span style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                    WebkitBackgroundClip: 'text', backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>knows and does</span>
                {', '}in one place.
            </h1>
            <p style={{ fontSize: 15, color: SK.textMuted, maxWidth: 460, lineHeight: 1.65, margin: 0 }}>
                Monitor performance, manage your knowledge base, and optimise
                interactions with real-time analytics.
            </p>
        </div>

        {/* KPIs */}
        <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            <KPICard title="Total Interactions" value={data.kpis.totalInteractions.week.toLocaleString()} trend={12.5} icon={Activity}    iconColor={SK.sky400}  iconBg="rgba(56,189,248,0.12)" />
            <KPICard title="Avg Response Time"  value={`${data.kpis.avgResponseTime.value}s`}             icon={Clock}      iconColor={SK.purple}  iconBg="rgba(139,92,246,0.12)" />
            <KPICard title="User Satisfaction"  value={`${data.kpis.satisfaction.score} / 5`} trend={8.3} icon={Star}       iconColor={SK.amber}   iconBg="rgba(245,158,11,0.12)" />
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <ChartCard title="Interaction Volume" description="Weekly query volume">
                <ResponsiveContainer width="100%" height={240}>
                    <AreaChart data={data.interactionTrends}>
                        <defs>
                            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%"   stopColor="#0ea5e9" stopOpacity={0.25} />
                                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                        <XAxis dataKey="date" stroke={SK.textMuted} fontSize={11} tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis stroke={SK.textMuted} fontSize={11} tickLine={false} axisLine={false} tickMargin={8} />
                        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: SK.borderDark, strokeWidth: 1 }} />
                        <Area type="monotone" dataKey="interactions"
                            stroke={SK.sky400} strokeWidth={2}
                            fill="url(#skyGrad)" fillOpacity={1} />
                    </AreaChart>
                </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Peak Usage" description="Interactions by hour of day">
                <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={data.peakHours}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                        <XAxis dataKey="hour" stroke={SK.textMuted} fontSize={10} tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis stroke={SK.textMuted} fontSize={11} tickLine={false} axisLine={false} tickMargin={8} />
                        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(14,165,233,0.05)' }} />
                        <Bar dataKey="value"
                            fill={SK.sky500} fillOpacity={0.80}
                            radius={[4, 4, 0, 0]} barSize={13} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>
        </div>

        {/* Quick Stats */}
        <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            <StatCard label="Voice Input" value={data.quickStats.voiceQueries} icon={Mic}           iconColor={SK.sky400}   iconBg="rgba(56,189,248,0.12)" />
            <StatCard label="Text Input"  value={data.quickStats.textQueries}  icon={MessageSquare} iconColor={SK.purple}   iconBg="rgba(139,92,246,0.12)" />
            <StatCard label="Uptime"      value="99.9%"                         icon={Activity}      iconColor={SK.green}    iconBg="rgba(16,185,129,0.12)" />
        </div>

        {/* Most Asked Questions */}
        <div className="linear-card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-display)', color: SK.textWhite, margin: '0 0 3px' }}>
                        Most Asked Questions
                    </h3>
                    <p style={{ fontSize: 13, color: SK.textMuted, margin: 0 }}>Key topics driving user interactions</p>
                </div>
                <button
                    style={{
                        display: 'flex', alignItems: 'center', gap: 5,
                        fontSize: 12, fontWeight: 600,
                        color: SK.sky400, background: 'none', border: 'none', cursor: 'pointer',
                        padding: 0, transition: 'color 0.15s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = SK.sky300}
                    onMouseLeave={e => e.currentTarget.style.color = SK.sky400}
                >
                    View full report <ArrowRight size={13} />
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {data.mostAsked.map((item, i) => (
                    <div key={i} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '12px 14px',
                        background: 'rgba(14,165,233,0.04)',
                        border: `1px solid ${SK.borderMid}`,
                        borderRadius: 10,
                        transition: 'border-color 0.14s, background 0.14s',
                        cursor: 'default'
                    }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = SK.borderDark; e.currentTarget.style.background = 'rgba(14,165,233,0.08)'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = SK.borderMid; e.currentTarget.style.background = 'rgba(14,165,233,0.04)'; }}
                    >
                        <span style={{ fontSize: 13, color: SK.textSky, paddingRight: 12, lineHeight: 1.45 }}>
                            {item.question}
                        </span>
                        {/* Count badge */}
                        <span style={{
                            fontSize: 11, fontWeight: 700,
                            fontFamily: 'var(--font-mono)',
                            color: SK.sky400,
                            background: 'rgba(56,189,248,0.10)',
                            border: `1px solid rgba(56,189,248,0.20)`,
                            borderRadius: 6,
                            padding: '3px 8px',
                            whiteSpace: 'nowrap',
                            flexShrink: 0
                        }}>
                            {item.count.toLocaleString()}
                        </span>
                    </div>
                ))}
            </div>
        </div>

    </div>
);

// ─── KPI Card ─────────────────────────────────────────────────────────────────
const KPICard = ({ title, value, trend, icon: Icon, iconColor, iconBg }) => (
    <div className="linear-card" style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{
                padding: 9, borderRadius: 10,
                background: iconBg,
                border: `1px solid ${iconColor}22`,
                display: 'flex'
            }}>
                <Icon size={18} color={iconColor} />
            </div>
            {trend != null && (
                <span style={{
                    fontSize: 11, fontWeight: 700,
                    padding: '3px 9px', borderRadius: 999,
                    ...(trend > 0
                        ? { color: SK.green, background: 'rgba(16,185,129,0.10)', border: '1px solid rgba(16,185,129,0.20)' }
                        : { color: SK.red,   background: 'rgba(239,68,68,0.10)',  border: '1px solid rgba(239,68,68,0.20)'  })
                }}>
                    {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                </span>
            )}
        </div>
        <p style={{ fontSize: 11.5, color: SK.textMuted, margin: '0 0 5px', fontWeight: 500 }}>{title}</p>
        <p style={{
            fontSize: 26, fontWeight: 700, margin: 0,
            fontFamily: 'var(--font-display)',
            color: SK.textWhite, letterSpacing: '-0.04em'
        }}>
            {value}
        </p>
    </div>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, icon: Icon, iconColor, iconBg }) => (
    <div className="linear-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
            padding: 10, borderRadius: 10,
            background: iconBg,
            border: `1px solid ${iconColor}22`,
            display: 'flex', flexShrink: 0
        }}>
            <Icon size={18} color={iconColor} />
        </div>
        <div>
            <p style={{ fontSize: 11.5, color: SK.textMuted, margin: '0 0 3px', fontWeight: 500 }}>{label}</p>
            <p style={{
                fontSize: 22, fontWeight: 700, margin: 0,
                fontFamily: 'var(--font-display)',
                color: SK.textWhite, letterSpacing: '-0.03em'
            }}>
                {typeof value === 'number' ? value.toLocaleString() : value}
            </p>
        </div>
    </div>
);

// ─── Chart Card ───────────────────────────────────────────────────────────────
const ChartCard = ({ title, description, children }) => (
    <div className="linear-card" style={{ padding: '22px 24px' }}>
        <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-display)', color: SK.textWhite, margin: '0 0 4px' }}>
                {title}
            </h3>
            <p style={{ fontSize: 12.5, color: SK.textMuted, margin: 0 }}>{description}</p>
        </div>
        {children}
    </div>
);

export default VocalizeWebDashboard;