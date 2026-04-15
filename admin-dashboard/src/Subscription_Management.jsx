import React, { useState } from 'react';
import { MoreHorizontal, Check, Search, AlertTriangle, RotateCw, Ban, Filter, CreditCard } from 'lucide-react';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const mockSubscriptions = Array.from({ length: 15 }, (_, i) => ({
  id: `sub_${i}`,
  orgName: `Organization ${i + 1}`,
  plan: ['Starter', 'Professional', 'Enterprise'][Math.floor(Math.random() * 3)],
  billingDate: '2024-02-15',
  amount: ['$49', '$149', '$499'][Math.floor(Math.random() * 3)],
  status: ['paid', 'pending', 'failed'][Math.floor(Math.random() * 3)],
}));

const Card = ({ children, className = '' }) => <div className={`admin-card p-6 ${className}`}>{children}</div>;

const Badge = ({ children, type }) => {
  const t = type.toLowerCase();
  const s = t === 'paid' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : t === 'pending' ? { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' }
    : { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' };
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{children}</span>;
};

const plans = [
  { name: 'Starter', price: '$49', features: ['Up to 5 Users', '10k Interactions', 'Basic Support', 'Community Plugins'] },
  { name: 'Professional', price: '$149', features: ['Up to 20 Users', '100k Interactions', 'Priority Support', 'Advanced Analytics', 'Custom Plugins'] },
  { name: 'Enterprise', price: 'Custom', features: ['Unlimited Users', 'Unlimited Interactions', '24/7 Dedicated Support', 'SLA Guarantee', 'On-premise Deployment'] },
];

export default function Subscription_Management() {
  const [activePlan, setActivePlan] = useState('Professional');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div>
        <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Subscription & Billing</h1>
        <p style={{ color: SK.textMuted, fontSize: 13 }}>Manage pricing tiers and track organization subscriptions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Active', value: '1,245', icon: CreditCard, color: SK.sky500 },
          { label: 'Pending Renewals', value: '48', icon: RotateCw, color: SK.amber },
          { label: 'Failed Payments', value: '12', icon: AlertTriangle, color: SK.red },
          { label: 'Monthly Churn', value: '2.4%', icon: Ban, color: SK.textMuted },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="flex items-center justify-between p-5">
            <div>
              <p style={{ fontSize: 11, color: SK.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>{label}</p>
              <p style={{ fontSize: 24, fontWeight: 700, color: SK.textWhite }}>{value}</p>
            </div>
            <div style={{ padding: 10, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex' }}>
              <Icon style={{ width: 18, height: 18, color }} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans */}
        <div className="space-y-4 lg:col-span-1">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: 16, fontWeight: 600, color: SK.textWhite }}>Pricing Plans</p>
            <button style={{ fontSize: 13, color: SK.sky400, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Add Plan</button>
          </div>
          {plans.map((plan) => {
            const isActive = activePlan === plan.name;
            return (
              <div key={plan.name} onClick={() => setActivePlan(plan.name)} style={{
                padding: 20, borderRadius: 14, cursor: 'pointer', transition: 'all 0.2s',
                background: isActive ? `linear-gradient(135deg, ${SK.navy} 0%, ${SK.navyMid} 100%)` : 'rgba(12,26,46,0.5)',
                border: `1px solid ${isActive ? 'rgba(125,211,252,0.3)' : SK.borderMid}`,
                boxShadow: isActive ? '0 8px 24px rgba(8,21,38,0.3)' : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: SK.textWhite, marginBottom: 4 }}>{plan.name}</p>
                    <p style={{ fontSize: 22, fontWeight: 800, color: SK.textWhite }}>{plan.price}<span style={{ fontSize: 13, fontWeight: 400, color: SK.textMuted }}>/mo</span></p>
                  </div>
                  {isActive && <span style={{ width: 8, height: 8, borderRadius: '50%', background: SK.sky400, boxShadow: `0 0 10px ${SK.sky400}`, display: 'inline-block' }} />}
                </div>
                <ul style={{ listStyle: 'none', margin: '0 0 16px', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {plan.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: SK.textMuted }}>
                      <Check style={{ width: 12, height: 12, color: SK.sky400, flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>
                <button className="sky-btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>Edit Details</button>
              </div>
            );
          })}
        </div>

        {/* Subscriptions Table */}
        <div className="lg:col-span-2 space-y-4">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <p style={{ fontSize: 16, fontWeight: 600, color: SK.textWhite }}>Active Subscriptions</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ position: 'relative' }}>
                <Search style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', width: 13, height: 13, color: SK.textMuted }} />
                <input type="text" placeholder="Search..." style={{ background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8, color: SK.textSky, fontSize: 12, outline: 'none', padding: '6px 10px 6px 28px', width: 180 }} />
              </div>
              <button className="sky-btn-ghost" style={{ padding: '6px 10px' }}><Filter style={{ width: 13, height: 13 }} /></button>
            </div>
          </div>
          <Card className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                    {['Organization', 'Plan', 'Next Billing', 'Amount', 'Status', ''].map((h, i) => (
                      <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i === 5 ? 'right' : 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockSubscriptions.map((sub) => (
                    <tr key={sub.id} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{sub.orgName}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: sub.plan === 'Enterprise' ? SK.sky300 : sub.plan === 'Professional' ? SK.sky400 : SK.textMuted, background: 'rgba(14,165,233,0.08)', border: `1px solid ${SK.borderDark}` }}>{sub.plan}</span>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>{sub.billingDate}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{sub.amount}</td>
                      <td style={{ padding: '12px 16px' }}><Badge type={sub.status}>{sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}</Badge></td>
                      <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><MoreHorizontal style={{ width: 15, height: 15 }} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
