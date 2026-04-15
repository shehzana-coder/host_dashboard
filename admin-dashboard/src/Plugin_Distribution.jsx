import React from 'react';
import { Package, Clock, Download, Search, CheckCircle, MoreHorizontal, GitBranch, FileCode, Globe, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const Card = ({ children, className = '' }) => <div className={`admin-card p-6 ${className}`}>{children}</div>;

const Badge = ({ children, type }) => {
  const t = type.toLowerCase();
  const s = t === 'current' || t === 'active' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : t === 'beta' ? { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' }
    : t === 'update_needed' ? { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' }
    : t === 'error' ? { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{children}</span>;
};

const adoptionData = [
  { name: 'v2.1.3 (Current)', value: 450, color: SK.green },
  { name: 'v2.1.2 (Old)', value: 350, color: SK.amber },
  { name: 'v2.0.0 (Legacy)', value: 150, color: SK.red },
  { name: 'Beta', value: 50, color: SK.sky500 },
];

const versionData = [
  { version: 'v2.1.3', date: 'Oct 24, 2024', status: 'Live', type: 'current' },
  { version: 'v2.2.0-beta', date: 'Nov 01, 2024', status: 'Beta', type: 'beta' },
  { version: 'v2.1.2', date: 'Sep 15, 2024', status: 'Deprecated', type: 'deprecated' },
  { version: 'v2.0.0', date: 'Jun 10, 2024', status: 'Legacy', type: 'deprecated' },
];

const integrationData = [
  { id: 1, org: 'Acme Corp', version: 'v2.1.3', updated: '2 days ago', status: 'Active', method: 'Script Tag' },
  { id: 2, org: 'Globex Inc', version: 'v2.1.2', updated: '1 month ago', status: 'Needs Update', method: 'NPM' },
  { id: 3, org: 'Soylent Corp', version: 'v2.0.0', updated: '3 months ago', status: 'Error', method: 'Manual' },
  { id: 4, org: 'Stark Ind', version: 'v2.2.0-beta', updated: '1 day ago', status: 'Active', method: 'NPM' },
  { id: 5, org: 'Wayne Ent', version: 'v2.1.3', updated: '5 hours ago', status: 'Active', method: 'Script Tag' },
];

const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };

export default function Plugin_Distribution() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Plugin Distribution</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Manage versions, deployments, and client integrations.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Clock style={{ width: 14, height: 14 }} /> History</button>
          <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Plus style={{ width: 14, height: 14 }} /> Create Release</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Version */}
        <Card className="lg:col-span-1" style={{ background: `linear-gradient(135deg, ${SK.navy} 0%, ${SK.navyMid} 100%)`, border: `1px solid rgba(125,211,252,0.2)` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ padding: 8, borderRadius: 10, background: 'rgba(14,165,233,0.15)', border: `1px solid rgba(125,211,252,0.2)`, display: 'flex' }}>
              <Package style={{ width: 18, height: 18, color: SK.sky400 }} />
            </div>
            <Badge type="current">Live</Badge>
          </div>
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, marginBottom: 8 }}>Current Version</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 20 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: SK.textWhite, letterSpacing: '-0.04em' }}>v2.1.3</span>
            <span style={{ fontSize: 13, color: SK.textMuted, marginBottom: 6 }}>released 2 days ago</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
            {['Fixed socket connection timeout issues', 'Improved audio streaming latency', 'New "Voice Selection" UI component'].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: SK.textSky }}>
                <CheckCircle style={{ width: 14, height: 14, color: SK.green, flexShrink: 0, marginTop: 1 }} /> {f}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="sky-btn-ghost" style={{ flex: 1, justifyContent: 'center', gap: 6 }}><Download style={{ width: 13, height: 13 }} /> Bundle</button>
            <button className="sky-btn-ghost" style={{ flex: 1, justifyContent: 'center', gap: 6 }}><FileCode style={{ width: 13, height: 13 }} /> CDC</button>
          </div>
        </Card>

        {/* Adoption Chart */}
        <Card className="lg:col-span-2 flex flex-col">
          <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 4 }}>Version Adoption</p>
          <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 16 }}>Distribution of plugin versions across client sites.</p>
          <div className="flex-1 min-h-[200px] flex items-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={adoptionData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {adoptionData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: SK.sky300 }} />
                <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Integration Table */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden p-0">
            <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(125,211,252,0.1)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Integration Status</p>
              <div style={{ position: 'relative' }}>
                <Search style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', width: 12, height: 12, color: SK.textMuted }} />
                <input type="text" placeholder="Search..." style={{ background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8, color: SK.textSky, fontSize: 12, outline: 'none', padding: '5px 10px 5px 26px', width: 160 }} />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                    {['Organization', 'Version', 'Method', 'Last Updated', 'Status', ''].map((h, i) => (
                      <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {integrationData.map((item) => (
                    <tr key={item.id} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{item.org}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: SK.sky400, fontFamily: 'JetBrains Mono, monospace' }}>{item.version}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: SK.textMuted, border: `1px solid ${SK.borderMid}`, borderRadius: 6, padding: '3px 8px', width: 'fit-content' }}>
                          {item.method === 'NPM' ? <Package style={{ width: 11, height: 11 }} /> : <Globe style={{ width: 11, height: 11 }} />} {item.method}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted }}>{item.updated}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <Badge type={item.status === 'Active' ? 'active' : item.status === 'Needs Update' ? 'update_needed' : 'error'}>{item.status}</Badge>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><MoreHorizontal style={{ width: 14, height: 14 }} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card className="p-6">
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Version History</p>
            <div style={{ position: 'relative', borderLeft: `1px solid rgba(125,211,252,0.15)`, marginLeft: 12, paddingBottom: 8 }}>
              {versionData.map((ver, i) => (
                <div key={i} style={{ paddingLeft: 20, paddingBottom: 20, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -5, top: 6, width: 10, height: 10, borderRadius: '50%', background: ver.type === 'current' ? SK.green : 'rgba(125,211,252,0.2)', border: `2px solid ${SK.navy}` }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, color: ver.type === 'current' ? SK.textWhite : SK.textMuted }}>{ver.version}</p>
                      <p style={{ fontSize: 11, color: SK.textMuted }}>{ver.date}</p>
                    </div>
                    <Badge type={ver.type !== 'current' ? 'deprecated' : 'active'}>{ver.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
            <button className="sky-btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>View Changelog</button>
          </Card>

          <Card className="p-6">
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Templates</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Standard E-commerce', 'SaaS Dashboard', 'Help Center'].map((temp, i) => (
                <div key={i} style={{ padding: '10px 14px', border: `1px solid ${SK.borderMid}`, borderRadius: 10, cursor: 'pointer', transition: 'border-color 0.15s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(125,211,252,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = SK.borderMid}>
                  <div>
                    <p style={{ fontSize: 13, color: SK.textSky }}>{temp}</p>
                    <p style={{ fontSize: 11, color: SK.textMuted }}>Pre-configured settings</p>
                  </div>
                  <GitBranch style={{ width: 13, height: 13, color: SK.textMuted }} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
