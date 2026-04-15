import React, { useState } from 'react';
import { Activity, Server, Cpu, Database, Globe, Zap, AlertTriangle, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const generatePoints = (base, variance, count = 20) =>
  Array.from({ length: count }, (_, i) => ({ t: i, v: Math.max(0, base + (Math.random() - 0.5) * variance) }));

const tooltipStyle = { backgroundColor: '#0c1a2e', border: '1px solid rgba(125,211,252,0.2)', borderRadius: 8, color: '#e0f2fe' };

const metrics = [
  { label: 'API Gateway', value: '99.98%', sub: 'Uptime', icon: Globe, color: '#10B981', status: 'healthy' },
  { label: 'Voice Pipeline', value: '7.2s', sub: 'Avg Latency', icon: Activity, color: '#0ea5e9', status: 'healthy' },
  { label: 'Database', value: '12ms', sub: 'Query Time', icon: Database, color: '#38bdf8', status: 'healthy' },
  { label: 'CPU Usage', value: '42%', sub: 'Avg Load', icon: Cpu, color: '#F59E0B', status: 'warning' },
  { label: 'Memory', value: '68%', sub: 'Heap Used', icon: Server, color: '#0ea5e9', status: 'healthy' },
  { label: 'AI Services', value: '94.1%', sub: 'Success Rate', icon: Zap, color: '#10B981', status: 'healthy' },
];

export default function System_Health_Monitor() {
  const [cpuData] = useState(generatePoints(42, 20));
  const [memData] = useState(generatePoints(68, 15));
  const [latencyData] = useState(generatePoints(7.2, 3));

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 24, borderBottom: `1px solid ${SK.borderMid}` }}>
        <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em' }}>System Health Monitor</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.green, boxShadow: '0 0 8px rgba(16,185,129,0.5)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: 12, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>LIVE</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map(({ label, value, sub, icon: Icon, color, status }) => (
          <div key={label} className="admin-card p-4" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ padding: 8, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex' }}>
                <Icon style={{ width: 15, height: 15, color }} />
              </div>
              {status === 'healthy'
                ? <CheckCircle style={{ width: 13, height: 13, color: SK.green }} />
                : <AlertTriangle style={{ width: 13, height: 13, color: SK.amber }} />}
            </div>
            <div>
              <p style={{ fontSize: 20, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.02em' }}>{value}</p>
              <p style={{ fontSize: 11, color: SK.textMuted, marginTop: 2 }}>{label}</p>
              <p style={{ fontSize: 10, color: color, marginTop: 1 }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { title: 'CPU Usage', data: cpuData, color: SK.amber, unit: '%' },
          { title: 'Memory Usage', data: memData, color: SK.sky500, unit: '%' },
          { title: 'Voice Latency', data: latencyData, color: SK.green, unit: 's' },
        ].map(({ title, data, color, unit }) => (
          <div key={title} className="admin-card p-6" style={{ minHeight: 220 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: SK.textWhite }}>{title}</p>
              <span style={{ fontSize: 11, color, fontFamily: 'JetBrains Mono, monospace', background: `${color}18`, border: `1px solid ${color}30`, borderRadius: 999, padding: '2px 8px' }}>
                {data[data.length - 1]?.v.toFixed(1)}{unit}
              </span>
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,211,252,0.06)" vertical={false} />
                <XAxis dataKey="t" hide />
                <YAxis stroke="rgba(186,230,253,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: SK.sky300 }} />
                <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#grad-${title})`} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>

      {/* Service Status */}
      <div className="admin-card p-6">
        <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 20 }}>Service Status</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { name: 'Azure Speech Services (STT)', region: 'East US', latency: '120ms', status: 'operational' },
            { name: 'OpenAI GPT-4 Turbo (LLM)', region: 'Global', latency: '850ms', status: 'operational' },
            { name: 'ElevenLabs TTS', region: 'Global', latency: '340ms', status: 'operational' },
            { name: 'Azure Blob Storage', region: 'East US', latency: '18ms', status: 'operational' },
            { name: 'PostgreSQL Database', region: 'East US', latency: '12ms', status: 'degraded' },
          ].map((svc, i) => (
            <div key={svc.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: i < 4 ? `1px solid rgba(125,211,252,0.06)` : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: svc.status === 'operational' ? SK.green : SK.amber, display: 'inline-block', boxShadow: `0 0 6px ${svc.status === 'operational' ? 'rgba(16,185,129,0.4)' : 'rgba(245,158,11,0.4)'}` }} />
                <span style={{ fontSize: 13, color: SK.textSky }}>{svc.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <span style={{ fontSize: 12, color: SK.textMuted }}>{svc.region}</span>
                <span style={{ fontSize: 12, color: SK.sky400, fontFamily: 'JetBrains Mono, monospace', background: 'rgba(14,165,233,0.08)', border: `1px solid ${SK.borderMid}`, borderRadius: 999, padding: '2px 8px' }}>{svc.latency}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: svc.status === 'operational' ? SK.green : SK.amber, textTransform: 'capitalize' }}>{svc.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
