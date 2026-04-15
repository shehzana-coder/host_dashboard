import React, { useState } from 'react';
import {
  Activity, Users, CreditCard, Server,
  ArrowUpRight, ArrowDownRight, MoreHorizontal,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  sky200: '#bae6fd', sky100: '#e0f2fe',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const data = {
  kpis: {
    orgs: { total: 1245, growth: 12.5, breakdown: { trial: 150, active: 980, suspended: 115 } },
    interactions: { total: '2.4M', avg: 1920, trend: 8.3 },
    revenue: { mrr: '$482,000', growth: 5.2, outstanding: 12 },
    uptime: { value: 99.98, lastIncident: '14 days ago' }
  },
  growth: [
    { name: 'Jan', value: 400 }, { name: 'Feb', value: 600 }, { name: 'Mar', value: 800 },
    { name: 'Apr', value: 950 }, { name: 'May', value: 1100 }, { name: 'Jun', value: 1245 }
  ],
  revenueTrend: [
    { name: 'Jan', starter: 30, pro: 45, enterprise: 20 },
    { name: 'Feb', starter: 35, pro: 50, enterprise: 25 },
    { name: 'Mar', starter: 40, pro: 60, enterprise: 30 },
    { name: 'Apr', starter: 45, pro: 75, enterprise: 40 },
    { name: 'May', starter: 50, pro: 85, enterprise: 55 },
    { name: 'Jun', starter: 60, pro: 90, enterprise: 65 }
  ],
  plans: [
    { name: 'Starter', count: 450 },
    { name: 'Professional', count: 680 },
    { name: 'Enterprise', count: 115 },
  ],
  topOrgs: [
    { name: 'Acme Corp', count: '125k' }, { name: 'Global Tech', count: '98k' },
    { name: 'Nebula Inc', count: '87k' }, { name: 'Stark Ind', count: '76k' },
    { name: 'Wayne Ent', count: '65k' }
  ],
  alerts: [
    { id: 1, type: 'critical', message: 'High latency in US-East region', time: '2m ago' },
    { id: 2, type: 'warning', message: 'API rate limit approaching for trial users', time: '15m ago' },
    { id: 3, type: 'info', message: 'Scheduled maintenance in 24h', time: '1h ago' }
  ]
};

const Card = ({ children, className = '' }) => (
  <div className={`admin-card p-6 ${className}`}>{children}</div>
);

const Badge = ({ children, trend }) => (
  <span style={{
    fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999,
    display: 'inline-flex', alignItems: 'center', gap: 4,
    background: trend === 'up' ? 'rgba(16,185,129,0.12)' : trend === 'down' ? 'rgba(239,68,68,0.12)' : 'rgba(125,211,252,0.1)',
    color: trend === 'up' ? SK.green : trend === 'down' ? SK.red : SK.sky300,
    border: `1px solid ${trend === 'up' ? 'rgba(16,185,129,0.25)' : trend === 'down' ? 'rgba(239,68,68,0.25)' : SK.borderDark}`,
  }}>
    {trend === 'up' && <ArrowUpRight style={{ width: 11, height: 11 }} />}
    {trend === 'down' && <ArrowDownRight style={{ width: 11, height: 11 }} />}
    {children}
  </span>
);

const iconBox = { padding: 8, borderRadius: 10, background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(125,211,252,0.2)', display: 'flex' };
const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };
const axisStyle = { stroke: 'rgba(186,230,253,0.25)', fontSize: 11 };

export default function Platform_Overview() {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Overview</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: SK.textMuted }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.green, boxShadow: '0 0 8px rgba(16,185,129,0.4)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>Real-time updates active</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: 4, borderRadius: 12, background: 'rgba(12,26,46,0.8)', border: '1px solid rgba(125,211,252,0.12)' }}>
          {['Today', '7 Days', '30 Days'].map((range) => (
            <button key={range} onClick={() => setTimeRange(range)} style={{
              padding: '6px 14px', fontSize: 13, fontWeight: 500, borderRadius: 8, border: 'none', cursor: 'pointer',
              background: timeRange === range ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)` : 'transparent',
              color: timeRange === range ? '#fff' : SK.textMuted,
              boxShadow: timeRange === range ? '0 2px 10px rgba(14,165,233,0.3)' : 'none',
              transition: 'all 0.15s',
            }}>{range}</button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={iconBox}><Users style={{ width: 16, height: 16, color: SK.sky400 }} /></div>
            <Badge trend="up">{data.kpis.orgs.growth}%</Badge>
          </div>
          <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 4 }}>Total Organizations</p>
          <p style={{ fontSize: 26, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{data.kpis.orgs.total.toLocaleString()}</p>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(125,211,252,0.1)', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', textAlign: 'center', fontSize: 12 }}>
            <div><p style={{ color: SK.textWhite, fontWeight: 600 }}>{data.kpis.orgs.breakdown.trial}</p><p style={{ color: SK.textMuted }}>Trial</p></div>
            <div style={{ borderLeft: '1px solid rgba(125,211,252,0.1)' }}><p style={{ color: SK.textWhite, fontWeight: 600 }}>{data.kpis.orgs.breakdown.active}</p><p style={{ color: SK.textMuted }}>Active</p></div>
            <div style={{ borderLeft: '1px solid rgba(125,211,252,0.1)' }}><p style={{ color: SK.red, fontWeight: 600 }}>{data.kpis.orgs.breakdown.suspended}</p><p style={{ color: SK.textMuted }}>Suspended</p></div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={iconBox}><Activity style={{ width: 16, height: 16, color: SK.sky400 }} /></div>
            <Badge trend="up">{data.kpis.interactions.trend}%</Badge>
          </div>
          <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 4 }}>Voice Interactions</p>
          <p style={{ fontSize: 26, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{data.kpis.interactions.total}</p>
          <p style={{ marginTop: 16, fontSize: 12, color: SK.textMuted }}><span style={{ color: SK.textWhite, fontWeight: 600 }}>{data.kpis.interactions.avg}</span> avg per org</p>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={iconBox}><CreditCard style={{ width: 16, height: 16, color: SK.sky400 }} /></div>
            <Badge trend="up">{data.kpis.revenue.growth}%</Badge>
          </div>
          <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 4 }}>Monthly Revenue (MRR)</p>
          <p style={{ fontSize: 26, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{data.kpis.revenue.mrr}</p>
          <p style={{ marginTop: 16, fontSize: 12, color: SK.textMuted }}><span style={{ color: SK.amber, fontWeight: 600 }}>{data.kpis.revenue.outstanding}</span> outstanding payments</p>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={iconBox}><Server style={{ width: 16, height: 16, color: SK.sky400 }} /></div>
            <Badge trend="neutral">Target 99.9%</Badge>
          </div>
          <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 4 }}>System Uptime</p>
          <p style={{ fontSize: 26, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{data.kpis.uptime.value}%</p>
          <p style={{ marginTop: 16, fontSize: 12, color: SK.textMuted }}>Last incident: <span style={{ color: SK.textWhite }}>{data.kpis.uptime.lastIncident}</span></p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="min-h-[400px] flex flex-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Organization Growth</p>
              <p style={{ fontSize: 13, color: SK.textMuted }}>New signups over time</p>
            </div>
            <button style={{ fontSize: 12, color: SK.sky400, background: 'none', border: 'none', borderBottom: `1px dashed ${SK.sky400}`, cursor: 'pointer', paddingBottom: 2 }}>View Report</button>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.growth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={SK.sky500} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={SK.sky500} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                <XAxis dataKey="name" {...axisStyle} tickLine={false} axisLine={false} />
                <YAxis {...axisStyle} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: SK.sky300 }} cursor={{ stroke: 'rgba(125,211,252,0.2)' }} />
                <Area type="monotone" dataKey="value" stroke={SK.sky500} strokeWidth={2} fillOpacity={1} fill="url(#growthGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="min-h-[400px] flex flex-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Revenue Trend</p>
              <p style={{ fontSize: 13, color: SK.textMuted }}>By plan type</p>
            </div>
            <button style={{ fontSize: 12, color: SK.sky400, background: 'none', border: 'none', borderBottom: `1px dashed ${SK.sky400}`, cursor: 'pointer', paddingBottom: 2 }}>View Report</button>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                <XAxis dataKey="name" {...axisStyle} tickLine={false} axisLine={false} />
                <YAxis {...axisStyle} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(14,165,233,0.04)' }} />
                <Bar dataKey="starter" stackId="a" fill="rgba(14,165,233,0.25)" />
                <Bar dataKey="pro" stackId="a" fill="rgba(56,189,248,0.5)" />
                <Bar dataKey="enterprise" stackId="a" fill={SK.sky500} radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Active Plans</p>
            <MoreHorizontal style={{ width: 16, height: 16, color: SK.textMuted, cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {data.plans.map((plan, i) => {
              const colors = ['rgba(14,165,233,0.5)', SK.sky500, SK.sky400];
              return (
                <div key={plan.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[i], display: 'inline-block' }} />
                    <span style={{ fontSize: 13, color: SK.textSky }}>{plan.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite, fontFamily: 'JetBrains Mono, monospace' }}>{plan.count}</span>
                </div>
              );
            })}
            <div style={{ paddingTop: 14, marginTop: 4, borderTop: '1px solid rgba(125,211,252,0.1)' }}>
              <div style={{ width: '100%', height: 6, display: 'flex', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ background: 'rgba(14,165,233,0.4)', width: '35%' }} />
                <div style={{ background: SK.sky500, width: '55%' }} />
                <div style={{ background: SK.sky400, width: '10%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Top Performance</p>
            <MoreHorizontal style={{ width: 16, height: 16, color: SK.textMuted, cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.topOrgs.map((org, index) => (
              <div key={org.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 11, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace', width: 16 }}>{index + 1}</span>
                  <span style={{ fontSize: 13, color: SK.textSky }}>{org.name}</span>
                </div>
                <span style={{ fontSize: 12, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>{org.count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>System Alerts</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.red, display: 'inline-block' }} />
              <span style={{ fontSize: 12, color: SK.textMuted }}>1 Critical</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {data.alerts.map((alert) => (
              <div key={alert.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ marginTop: 4, width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: alert.type === 'critical' ? SK.red : alert.type === 'warning' ? SK.amber : SK.sky500 }} />
                <div>
                  <p style={{ fontSize: 13, color: SK.textSky, lineHeight: 1.5 }}>{alert.message}</p>
                  <p style={{ fontSize: 11, color: SK.textMuted, marginTop: 3 }}>{alert.time}</p>
                </div>
              </div>
            ))}
            <button className="sky-btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
              View All Alerts
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
