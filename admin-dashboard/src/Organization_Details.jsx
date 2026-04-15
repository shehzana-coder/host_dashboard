import React, { useState } from 'react';
import { Mail, Clock, Activity, Download, ExternalLink, Ban, PenSquare, Send, CheckCircle2, AlertTriangle, Key, Globe, ArrowLeft } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  sky200: '#bae6fd', sky100: '#e0f2fe',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const orgData = {
  info: { name: 'Acme Corporation', domain: 'acme.corp', email: 'admin@acme.corp', phone: '+1 (555) 0123-4567', status: 'active', plan: 'Professional', renewal: 'Oct 24, 2026' },
  stats: { interactions: '124.5k', avgResponse: '1.2s', satisfaction: 4.8, errorRate: '0.02%' },
  admins: [
    { name: 'John Doe', email: 'john@acme.corp', role: 'Owner', lastActive: '2h ago' },
    { name: 'Jane Smith', email: 'jane@acme.corp', role: 'Admin', lastActive: '1d ago' },
  ],
  usage: [
    { date: 'Mon', value: 2400 }, { date: 'Tue', value: 1398 }, { date: 'Wed', value: 9800 },
    { date: 'Thu', value: 3908 }, { date: 'Fri', value: 4800 }, { date: 'Sat', value: 3800 }, { date: 'Sun', value: 4300 },
  ],
  billing: [
    { id: '#INV-2024-001', date: 'Oct 01, 2024', amount: '$499.00', status: 'paid' },
    { id: '#INV-2024-002', date: 'Sep 01, 2024', amount: '$499.00', status: 'paid' },
    { id: '#INV-2024-003', date: 'Aug 01, 2024', amount: '$499.00', status: 'paid' },
  ],
  logs: [
    { action: 'Settings Updated', user: 'John Doe', time: '2 hours ago', details: 'Changed voice model settings' },
    { action: 'API Key Created', user: 'Jane Smith', time: '1 day ago', details: 'Created "Prod Key 2"' },
    { action: 'Payment Succeeded', user: 'System', time: '3 days ago', details: 'Invoice #INV-2024-001 processed' },
  ],
};

const Card = ({ children, className = '' }) => <div className={`admin-card p-6 ${className}`}>{children}</div>;

const StatusBadge = ({ type }) => {
  const s = type === 'active' || type === 'paid' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{type.charAt(0).toUpperCase() + type.slice(1)}</span>;
};

const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };

export default function Organization_Details({ onNavigate, params }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' }, { id: 'usage', label: 'Usage Analytics' },
    { id: 'billing', label: 'Subscription & Billing' }, { id: 'plugin', label: 'Plugin Config' },
    { id: 'knowledge', label: 'Knowledge Base' }, { id: 'activity', label: 'Activity Log' },
  ];

  const btnStyle = { display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'transparent', border: `1px solid ${SK.borderDark}`, borderRadius: 8, fontSize: 13, fontWeight: 500, color: SK.textMuted, cursor: 'pointer', transition: 'all 0.15s' };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Back */}
      <button onClick={() => onNavigate?.('orgs')} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: SK.textMuted, background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.color = SK.sky400}
        onMouseLeave={e => e.currentTarget.style.color = SK.textMuted}>
        <ArrowLeft style={{ width: 14, height: 14 }} /> Back to Organizations
      </button>

      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20, paddingBottom: 24, borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 60, height: 60, borderRadius: 14, background: `linear-gradient(135deg, rgba(14,165,233,0.2) 0%, rgba(56,189,248,0.1) 100%)`, border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: SK.sky400, position: 'relative' }}>
            AC
            {params?.id && <span style={{ position: 'absolute', top: -8, right: -8, fontSize: 9, background: 'rgba(14,165,233,0.15)', border: `1px solid ${SK.borderDark}`, borderRadius: 4, padding: '1px 4px', color: SK.textMuted }}>{params.id}</span>}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 22, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{orgData.info.name}</h1>
              <StatusBadge type={orgData.info.status} />
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Globe style={{ width: 12, height: 12 }} /> {orgData.info.domain}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Mail style={{ width: 12, height: 12 }} /> {orgData.info.email}</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[{ icon: PenSquare, label: 'Edit' }, { icon: Send, label: 'Message' }, { icon: ExternalLink, label: 'Dashboard' }].map(({ icon: Icon, label }) => (
            <button key={label} style={btnStyle} onMouseEnter={e => { e.currentTarget.style.color = SK.textWhite; e.currentTarget.style.borderColor = 'rgba(125,211,252,0.3)'; }} onMouseLeave={e => { e.currentTarget.style.color = SK.textMuted; e.currentTarget.style.borderColor = SK.borderDark; }}>
              <Icon style={{ width: 13, height: 13 }} /> {label}
            </button>
          ))}
          <button style={{ ...btnStyle, color: SK.red, borderColor: 'rgba(239,68,68,0.25)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
            <Ban style={{ width: 13, height: 13 }} /> Suspend
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, display: 'flex', gap: 4, overflowX: 'auto' }} className="custom-scrollbar">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            paddingBottom: 12, paddingLeft: 14, paddingRight: 14, paddingTop: 0, fontSize: 13, fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'color 0.15s',
            color: activeTab === tab.id ? SK.sky400 : SK.textMuted,
            borderBottom: `2px solid ${activeTab === tab.id ? SK.sky500 : 'transparent'}`,
          }}>{tab.label}</button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: 400 }}>
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Interactions', value: orgData.stats.interactions, icon: Activity },
                { label: 'Avg Response', value: orgData.stats.avgResponse, icon: Clock },
                { label: 'Satisfaction', value: `${orgData.stats.satisfaction}/5.0`, icon: CheckCircle2 },
                { label: 'Error Rate', value: orgData.stats.errorRate, icon: AlertTriangle },
              ].map(({ label, value, icon: Icon }) => (
                <Card key={label} className="flex items-center justify-between">
                  <div>
                    <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 6 }}>{label}</p>
                    <p style={{ fontSize: 20, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.02em' }}>{value}</p>
                  </div>
                  <Icon style={{ width: 18, height: 18, color: SK.sky400, opacity: 0.6 }} />
                </Card>
              ))}
            </div>

            <Card className="lg:col-span-1 h-fit">
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Account Details</p>
              {[['Plan', orgData.info.plan], ['Renewal', orgData.info.renewal], ['Phone', orgData.info.phone], ['Support Tier', 'Gold']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid rgba(125,211,252,0.08)` }}>
                  <span style={{ fontSize: 13, color: SK.textMuted }}>{k}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{v}</span>
                </div>
              ))}
            </Card>

            <Card className="lg:col-span-2 h-fit">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Organization Admins</p>
                <button style={{ fontSize: 12, color: SK.sky400, background: 'none', border: 'none', cursor: 'pointer' }}>Manage Users</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {orgData.admins.map((user, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: 'rgba(8,21,38,0.5)', border: `1px solid ${SK.borderMid}`, borderRadius: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(14,165,233,0.15)', border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: SK.sky400 }}>{user.name.charAt(0)}</div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{user.name}</p>
                        <p style={{ fontSize: 11, color: SK.textMuted }}>{user.email}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: 13, color: SK.sky400 }}>{user.role}</p>
                      <p style={{ fontSize: 11, color: SK.textMuted }}>Active {user.lastActive}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'usage' && (
          <div className="grid grid-cols-1 gap-6 animate-in fade-in duration-300">
            <Card>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Interaction Volume</p>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={orgData.usage}>
                    <defs>
                      <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={SK.sky500} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={SK.sky500} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                    <XAxis dataKey="date" stroke="rgba(186,230,253,0.25)" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(186,230,253,0.25)" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'rgba(125,211,252,0.2)' }} />
                    <Area type="monotone" dataKey="value" stroke={SK.sky500} strokeWidth={2} fill="url(#usageGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Top Topics</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {['Pricing Queries', 'Technical Support', 'Product Info', 'Account Access'].map((topic, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: SK.textSky }}>{topic}</span>
                      <div style={{ width: 100, height: 6, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: SK.sky500, width: `${80 - i * 15}%`, borderRadius: 999 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Response Time Distribution</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 150, color: SK.textMuted, fontSize: 13, fontStyle: 'italic', border: `1px dashed ${SK.borderMid}`, borderRadius: 10 }}>
                  Heatmap visualization placeholder
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <Card className="lg:col-span-2">
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Billing History</p>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
                    {['Invoice', 'Date', 'Amount', 'Status', ''].map((h, i) => (
                      <th key={i} style={{ paddingBottom: 10, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i === 4 ? 'right' : 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orgData.billing.map(inv => (
                    <tr key={inv.id} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)` }}>
                      <td style={{ padding: '12px 0', fontSize: 13, color: SK.textWhite, fontFamily: 'JetBrains Mono, monospace' }}>{inv.id}</td>
                      <td style={{ padding: '12px 0', fontSize: 13, color: SK.textMuted }}>{inv.date}</td>
                      <td style={{ padding: '12px 0', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{inv.amount}</td>
                      <td style={{ padding: '12px 0' }}><StatusBadge type={inv.status} /></td>
                      <td style={{ padding: '12px 0', textAlign: 'right' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><Download style={{ width: 14, height: 14 }} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Card className="h-fit">
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Current Plan</p>
              <div style={{ textAlign: 'center', padding: '20px 0', border: `1px solid ${SK.borderDark}`, borderRadius: 12, background: 'rgba(8,21,38,0.5)', marginBottom: 16 }}>
                <p style={{ fontSize: 11, color: SK.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Professional</p>
                <p style={{ fontSize: 30, fontWeight: 800, color: SK.textWhite }}>${'499'}<span style={{ fontSize: 14, fontWeight: 400, color: SK.textMuted }}>/mo</span></p>
              </div>
              {[['API Calls', '85k / 100k', 85], ['Storage', '12GB / 50GB', 24]].map(([label, val, pct]) => (
                <div key={label} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <span style={{ color: SK.textMuted }}>{label}</span>
                    <span style={{ color: SK.textWhite }}>{val}</span>
                  </div>
                  <div style={{ width: '100%', height: 6, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: SK.sky500, width: `${pct}%`, borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {activeTab === 'plugin' && (
          <div className="animate-in fade-in duration-300">
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Plugin Status</p>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: SK.green, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>Active v2.4.0</span>
              </div>
              <div style={{ padding: '14px 16px', border: `1px solid ${SK.borderDark}`, borderRadius: 10, background: 'rgba(8,21,38,0.5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Key style={{ width: 14, height: 14, color: SK.textMuted }} />
                  <div>
                    <p style={{ fontSize: 13, color: SK.textWhite }}>Production API Key</p>
                    <p style={{ fontSize: 11, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>pk_live_...4x9s</p>
                  </div>
                </div>
                <button className="sky-btn-ghost" style={{ fontSize: 12 }}>Regenerate</button>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="animate-in fade-in duration-300">
            <Card>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Recent Activity</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {orgData.logs.map((log, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16, paddingBottom: i < orgData.logs.length - 1 ? 20 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: SK.sky500, marginTop: 4, flexShrink: 0 }} />
                      {i < orgData.logs.length - 1 && <div style={{ width: 1, flex: 1, background: 'rgba(125,211,252,0.1)', margin: '6px 0' }} />}
                    </div>
                    <div style={{ paddingBottom: i < orgData.logs.length - 1 ? 0 : 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{log.action}</p>
                      <p style={{ fontSize: 13, color: SK.textMuted, marginTop: 2 }}>{log.details}</p>
                      <div style={{ display: 'flex', gap: 8, marginTop: 6, fontSize: 11, color: SK.textMuted }}>
                        <span>{log.user}</span><span>•</span><span>{log.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
