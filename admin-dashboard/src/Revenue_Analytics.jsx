import React, { useState } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, Calendar, Filter, TrendingUp, TrendingDown, DollarSign, Users, Activity, MoreHorizontal } from 'lucide-react';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const Card = ({ children, className = '' }) => <div className={`admin-card p-6 ${className}`}>{children}</div>;

const kpiData = {
  totalRevenue: { value: '$84,320', change: '+12.5%', trend: 'up' },
  mrr: { value: '$68,450', change: '+5.2%', trend: 'up' },
  arpo: { value: '$245', change: '-1.2%', trend: 'down' },
  churn: { value: '2.1%', change: '-0.5%', trend: 'down' },
};

const pieData = [
  { name: 'Starter', value: 25000, color: 'rgba(14,165,233,0.4)' },
  { name: 'Professional', value: 45000, color: '#0ea5e9' },
  { name: 'Enterprise', value: 30000, color: '#38bdf8' },
];

const trendData = [
  { month: 'Jan', revenue: 42000 }, { month: 'Feb', revenue: 45000 }, { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 51000 }, { month: 'May', revenue: 49000 }, { month: 'Jun', revenue: 54000 },
  { month: 'Jul', revenue: 58000 }, { month: 'Aug', revenue: 62000 }, { month: 'Sep', revenue: 65000 },
  { month: 'Oct', revenue: 68000 }, { month: 'Nov', projection: 72000 }, { month: 'Dec', projection: 76000 },
];

const churnData = [
  { month: 'May', new: 45, churned: 12 }, { month: 'Jun', new: 52, churned: 15 },
  { month: 'Jul', new: 48, churned: 10 }, { month: 'Aug', new: 61, churned: 8 },
  { month: 'Sep', new: 55, churned: 11 }, { month: 'Oct', new: 67, churned: 9 },
];

const topOrgs = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  name: ['Acme Corp', 'Globex', 'Soylent', 'Initech', 'Umbrella', 'Stark Ind', 'Cyberdyne', 'Massive Dyn', 'Hooli', 'Pied Piper'][i],
  plan: ['Enterprise', 'Professional', 'Professional', 'Starter', 'Enterprise', 'Enterprise', 'Professional', 'Starter', 'Professional', 'Starter'][i],
  monthly: ['499', '149', '149', '49', '999', '2500', '149', '49', '149', '49'][i],
  ltv: Math.floor(Math.random() * 15000) + 1000,
  score: Math.floor(Math.random() * 20) + 80,
}));

const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };
const axisStyle = { stroke: 'rgba(186,230,253,0.25)', fontSize: 11 };

const KPIBadge = ({ trend, change }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 600,
    padding: '2px 8px', borderRadius: 999,
    background: trend === 'up' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
    color: trend === 'up' ? SK.green : SK.red,
    border: `1px solid ${trend === 'up' ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}`,
  }}>
    {trend === 'up' ? <TrendingUp style={{ width: 10, height: 10 }} /> : <TrendingDown style={{ width: 10, height: 10 }} />}
    {change}
  </span>
);

const planBadge = (plan) => {
  const s = plan === 'Enterprise' ? { color: SK.sky300, bg: 'rgba(125,211,252,0.12)', border: 'rgba(125,211,252,0.3)' }
    : plan === 'Professional' ? { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{plan}</span>;
};

export default function Revenue_Analytics() {
  const [dateRange, setDateRange] = useState('Last 12 Months');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Revenue Analytics</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Financial performance and growth metrics.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8, fontSize: 13, color: SK.textMuted }}>
            <Calendar style={{ width: 14, height: 14 }} />
            <select value={dateRange} onChange={e => setDateRange(e.target.value)} style={{ background: 'transparent', border: 'none', outline: 'none', color: SK.textSky, cursor: 'pointer', fontSize: 13 }}>
              <option>Last 12 Months</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Filter style={{ width: 14, height: 14 }} /> Filter</button>
          <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Download style={{ width: 14, height: 14 }} /> Export Report</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: DollarSign, label: 'Total Revenue (MTD)', ...kpiData.totalRevenue },
          { icon: Activity, label: 'Monthly Recurring (MRR)', ...kpiData.mrr },
          { icon: Users, label: 'Avg Rev Per Org (ARPO)', ...kpiData.arpo },
          { icon: Activity, label: 'Churn Rate', ...kpiData.churn },
        ].map(({ icon: Icon, label, value, change, trend }) => (
          <Card key={label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ padding: 8, borderRadius: 10, background: 'rgba(14,165,233,0.12)', border: `1px solid rgba(125,211,252,0.2)`, display: 'flex' }}>
                <Icon style={{ width: 16, height: 16, color: SK.sky400 }} />
              </div>
              <KPIBadge trend={trend} change={change} />
            </div>
            <p style={{ fontSize: 13, color: SK.textMuted, marginBottom: 4 }}>{label}</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>{value}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="flex flex-col">
          <h3 style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Revenue Mix</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: SK.sky300 }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', pointerEvents: 'none' }}>
              <p style={{ fontSize: 11, color: SK.textMuted }}>Total</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: SK.textWhite }}>$100k</p>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 flex flex-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Revenue Trend & Projection</h3>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: SK.textMuted }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.sky500, display: 'inline-block' }} />Actual</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: SK.textMuted }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.borderDark, display: 'inline-block' }} />Projected</span>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                <XAxis dataKey="month" {...axisStyle} tickLine={false} axisLine={false} />
                <YAxis {...axisStyle} tickLine={false} axisLine={false} tickFormatter={v => `${v / 1000}k`} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'rgba(125,211,252,0.2)' }} />
                <Line type="monotone" dataKey="revenue" stroke={SK.sky500} strokeWidth={2} dot={false} activeDot={{ r: 5, fill: SK.sky400 }} />
                <Line type="monotone" dataKey="projection" stroke={SK.borderDark} strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3 min-h-[300px]">
          <h3 style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Growth vs Churn</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={churnData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
              <XAxis dataKey="month" {...axisStyle} tickLine={false} axisLine={false} />
              <YAxis {...axisStyle} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(14,165,233,0.04)' }} />
              <Legend />
              <Bar dataKey="new" name="New Signups" fill={SK.sky500} radius={[4, 4, 0, 0]} />
              <Bar dataKey="churned" name="Churned" fill="rgba(239,68,68,0.6)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Orgs Table */}
      <Card className="overflow-hidden p-0">
        <div style={{ padding: '20px 24px', borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Top Performing Accounts</h3>
        </div>
        <div className="overflow-x-auto">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                {['Organization', 'Plan', 'Monthly', 'LTV', 'Reliability Score', ''].map((h, i) => (
                  <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i >= 2 && i <= 3 ? 'right' : i === 4 ? 'center' : 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topOrgs.map((org) => (
                <tr key={org.id} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{org.name}</td>
                  <td style={{ padding: '12px 16px' }}>{planBadge(org.plan)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, color: SK.textWhite, fontFamily: 'JetBrains Mono, monospace' }}>${org.monthly}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, color: SK.textSky, fontFamily: 'JetBrains Mono, monospace' }}>${org.ltv.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <div style={{ width: 60, height: 6, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{ height: '100%', borderRadius: 999, background: org.score > 90 ? SK.green : org.score > 80 ? SK.amber : SK.red, width: `${org.score}%` }} />
                      </div>
                      <span style={{ fontSize: 11, color: SK.textMuted, width: 24 }}>{org.score}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><MoreHorizontal style={{ width: 15, height: 15 }} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
