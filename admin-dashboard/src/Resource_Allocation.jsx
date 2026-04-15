import React from 'react';
import { Server, Database, Globe, Cpu, Zap, DollarSign } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const Card = ({ children, className = '' }) => <div className={`admin-card p-6 ${className}`}>{children}</div>;

const costData = [
  { day: '01', compute: 450, storage: 120, network: 80, ai: 200 },
  { day: '05', compute: 480, storage: 125, network: 85, ai: 220 },
  { day: '10', compute: 520, storage: 130, network: 90, ai: 350 },
  { day: '15', compute: 510, storage: 135, network: 95, ai: 280 },
  { day: '20', compute: 540, storage: 140, network: 110, ai: 400 },
  { day: '25', compute: 530, storage: 145, network: 100, ai: 380 },
  { day: '30', compute: 550, storage: 150, network: 105, ai: 420 },
];

const usagePieData = [
  { name: 'Compute (VMs)', value: 45, color: SK.sky500 },
  { name: 'AI Services', value: 30, color: '#8B5CF6' },
  { name: 'Database', value: 15, color: SK.green },
  { name: 'Bandwidth', value: 10, color: SK.amber },
];

const orgUsage = [
  { name: 'Acme Corp', interactions: '1.2M', cost: '$450', storage: '45GB', percent: 12 },
  { name: 'Globex Inc', interactions: '850k', cost: '$320', storage: '28GB', percent: 8.5 },
  { name: 'Stark Ind', interactions: '2.4M', cost: '$890', storage: '120GB', percent: 24 },
  { name: 'Wayne Ent', interactions: '500k', cost: '$180', storage: '15GB', percent: 5 },
  { name: 'Cyberdyne', interactions: '900k', cost: '$340', storage: '32GB', percent: 9 },
];

const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };
const axisStyle = { stroke: 'rgba(186,230,253,0.25)', fontSize: 11 };

const ResourceMetric = ({ icon: Icon, label, value, subvalue, color }) => (
  <div className="admin-card p-5 flex items-start justify-between">
    <div>
      <p style={{ fontSize: 11, color: SK.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: 24, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.02em' }}>{value}</p>
      <p style={{ fontSize: 12, color: SK.textMuted, marginTop: 4 }}>{subvalue}</p>
    </div>
    <div style={{ padding: 10, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex' }}>
      <Icon style={{ width: 18, height: 18, color }} />
    </div>
  </div>
);

export default function Resource_Allocation() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div>
        <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Resource Allocation</h1>
        <p style={{ color: SK.textMuted, fontSize: 13 }}>Monitor Azure infrastructure usage, costs, and optimization opportunities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResourceMetric icon={Server} label="Compute" value="85%" subvalue="12 Active VMs" color={SK.sky500} />
        <ResourceMetric icon={Database} label="Storage" value="4.2 TB" subvalue="+120GB this month" color={SK.green} />
        <ResourceMetric icon={Globe} label="Network" value="450 TB" subvalue="CDN Bandwidth" color={SK.amber} />
        <ResourceMetric icon={Cpu} label="AI Services" value="2.1M" subvalue="API Calls (MTD)" color="#8B5CF6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 flex flex-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Cost Trends</p>
              <p style={{ fontSize: 13, color: SK.textMuted }}>Daily infrastructure spend (Last 30 Days)</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8 }}>
              <span style={{ fontSize: 12, color: SK.textMuted }}>Total Forecast:</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: SK.textWhite }}>$4,250</span>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={costData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradCompute" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={SK.sky500} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={SK.sky500} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.08)" vertical={false} />
                <XAxis dataKey="day" {...axisStyle} tickLine={false} axisLine={false} />
                <YAxis {...axisStyle} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="ai" stackId="1" stroke="#8B5CF6" fill="url(#gradAi)" strokeWidth={2} />
                <Area type="monotone" dataKey="compute" stackId="1" stroke={SK.sky500} fill="url(#gradCompute)" strokeWidth={2} />
                <Area type="monotone" dataKey="storage" stackId="1" stroke={SK.green} fill={SK.green} fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col">
          <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Cost Distribution</p>
          <div className="flex-1 relative min-h-[200px]">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={usagePieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {usagePieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: SK.sky300 }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', pointerEvents: 'none' }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: SK.textWhite }}>45%</span>
              <p style={{ fontSize: 11, color: SK.textMuted }}>Compute</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 overflow-hidden p-0">
          <div style={{ padding: '20px 24px', borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Top Consumers</p>
          </div>
          <div className="overflow-x-auto">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                  {['Organization', 'Interactions', 'Est. Cost', 'Storage', '% of Total'].map((h, i) => (
                    <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i > 0 ? 'right' : 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orgUsage.map((org, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{org.name}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, color: SK.textSky, fontFamily: 'JetBrains Mono, monospace' }}>{org.interactions}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, fontWeight: 600, color: SK.textWhite, fontFamily: 'JetBrains Mono, monospace' }}>{org.cost}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 12, color: SK.textMuted }}>{org.storage}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
                        <div style={{ width: 60, height: 6, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ height: '100%', background: SK.sky500, width: `${org.percent * 4}%`, borderRadius: 999 }} />
                        </div>
                        <span style={{ fontSize: 11, color: SK.textMuted, width: 32 }}>{org.percent}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card className="p-6">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Zap style={{ width: 16, height: 16, color: SK.green }} />
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Optimization</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ padding: 14, background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#6ee7b7' }}>Right-size Database</p>
                  <span style={{ fontSize: 12, fontWeight: 700, color: SK.green }}>Save $45/mo</span>
                </div>
                <p style={{ fontSize: 12, color: SK.textMuted, lineHeight: 1.6 }}>SQL Database "prod-db-01" is consistently under 10% CPU. Consider scaling down.</p>
              </div>
              <div style={{ padding: 14, background: 'rgba(12,26,46,0.6)', border: `1px solid ${SK.borderMid}`, borderRadius: 10, opacity: 0.7 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>Clean up Snapshots</p>
                  <span style={{ fontSize: 12, fontWeight: 700, color: SK.textMuted }}>Save $12/mo</span>
                </div>
                <p style={{ fontSize: 12, color: SK.textMuted, lineHeight: 1.6 }}>3 unattached disk snapshots found older than 90 days.</p>
              </div>
            </div>
            <button className="sky-btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}>Apply All Recommendations</button>
          </Card>

          <Card className="p-6">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <DollarSign style={{ width: 16, height: 16, color: SK.sky400 }} />
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Budget Alert</p>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: SK.red }}>85% Used</span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: SK.textMuted, marginBottom: 6 }}>
                <span>Current Spend</span><span>$3,840 / $4,500</span>
              </div>
              <div style={{ width: '100%', height: 8, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '85%', background: `linear-gradient(90deg, ${SK.green}, ${SK.amber}, ${SK.red})`, borderRadius: 999 }} />
              </div>
            </div>
            <p style={{ fontSize: 12, color: SK.textMuted }}>Projected to exceed budget by <span style={{ color: SK.textWhite }}>Oct 28</span> based on current trend.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
