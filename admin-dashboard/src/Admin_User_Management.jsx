import React, { useState } from 'react';
import { Users, Shield, Plus, Search, MoreHorizontal, Lock, CheckCircle, XCircle, Key } from 'lucide-react';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const Card = ({ children, className = '' }) => <div className={`admin-card ${className}`}>{children}</div>;

const Badge = ({ children, type }) => {
  const t = type.toLowerCase();
  const s = t === 'super' ? { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)' }
    : t === 'admin' ? { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' }
    : t === 'support' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : t === 'active' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : t === 'inactive' ? { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{children}</span>;
};

const adminUsers = [
  { id: 1, name: 'Alex Connor', email: 'alex@vocalize.ai', role: 'Super Admin', status: 'Active', lastLogin: '2 min ago', mfa: true },
  { id: 2, name: 'Sarah Jenkins', email: 'sarah@vocalize.ai', role: 'Support', status: 'Active', lastLogin: '1 hour ago', mfa: true },
  { id: 3, name: 'Mike Thompson', email: 'mike@vocalize.ai', role: 'Admin', status: 'Active', lastLogin: '3 days ago', mfa: false },
  { id: 4, name: 'Emily Chen', email: 'emily@vocalize.ai', role: 'Read-Only', status: 'Inactive', lastLogin: '2 weeks ago', mfa: true },
];

const permissions = [
  { label: 'View All Data', sa: true, ad: true, sp: true },
  { label: 'Manage Orgs', sa: true, ad: true, sp: false },
  { label: 'Billing Access', sa: true, ad: true, sp: false },
  { label: 'Platform Config', sa: true, ad: false, sp: false },
  { label: 'Manage Admins', sa: true, ad: false, sp: false },
  { label: 'View Audit Logs', sa: true, ad: true, sp: true },
];

export default function Admin_User_Management() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Admin Users</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Manage team access and permissions.</p>
        </div>
        <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus style={{ width: 14, height: 14 }} /> Add Admin
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Table */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden p-0">
            <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(125,211,252,0.1)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Team Members</p>
              <div style={{ position: 'relative' }}>
                <Search style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', width: 13, height: 13, color: SK.textMuted }} />
                <input type="text" placeholder="Search users..." style={{ background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8, color: SK.textSky, fontSize: 12, outline: 'none', padding: '6px 10px 6px 26px', width: 200 }} />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                    {['User', 'Role', 'Status', 'MFA', 'Last Login', ''].map((h, i) => (
                      <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map((user) => (
                    <tr key={user.id} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, rgba(14,165,233,0.2) 0%, rgba(56,189,248,0.1) 100%)`, border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: SK.sky400 }}>
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{user.name}</p>
                            <p style={{ fontSize: 11, color: SK.textMuted }}>{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}><Badge type={user.role.split(' ')[0]}>{user.role}</Badge></td>
                      <td style={{ padding: '12px 16px' }}><Badge type={user.status}>{user.status}</Badge></td>
                      <td style={{ padding: '12px 16px' }}>
                        {user.mfa
                          ? <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: SK.green }}><Lock style={{ width: 11, height: 11 }} /> On</span>
                          : <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: SK.textMuted }}><Lock style={{ width: 11, height: 11 }} /> Off</span>}
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted }}>{user.lastLogin}</td>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Shield style={{ width: 16, height: 16, color: '#a78bfa' }} />
              <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Role Matrix</p>
            </div>
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 8, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, marginBottom: 8, textAlign: 'center' }}>
                <div style={{ textAlign: 'left' }}>Permission</div>
                <div>SA</div><div>AD</div><div>SP</div>
              </div>
              {permissions.map((p, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 8, alignItems: 'center', padding: '8px 0', borderBottom: i < permissions.length - 1 ? `1px solid rgba(125,211,252,0.06)` : 'none', textAlign: 'center' }}>
                  <span style={{ fontSize: 12, color: SK.textSky, textAlign: 'left' }}>{p.label}</span>
                  {[p.sa, p.ad, p.sp].map((allowed, j) => (
                    <div key={j} style={{ display: 'flex', justifyContent: 'center' }}>
                      {allowed ? <CheckCircle style={{ width: 14, height: 14, color: SK.green }} /> : <XCircle style={{ width: 14, height: 14, color: 'rgba(125,211,252,0.15)' }} />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 12, fontSize: 10, color: SK.textMuted, justifyContent: 'center' }}>
              <span>SA: Super Admin</span><span>AD: Admin</span><span>SP: Support</span>
            </div>
          </Card>

          <Card className="p-6">
            <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Security Policy</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ padding: 8, borderRadius: 8, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', display: 'flex', marginTop: 2 }}>
                  <Lock style={{ width: 13, height: 13, color: SK.green }} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>MFA Enrollment</p>
                  <p style={{ fontSize: 12, color: SK.textMuted, marginTop: 2 }}>Required for Super Admins. Optional for others.</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ padding: 8, borderRadius: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', display: 'flex', marginTop: 2 }}>
                  <Key style={{ width: 13, height: 13, color: SK.amber }} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>Session Timeout</p>
                  <p style={{ fontSize: 12, color: SK.textMuted, marginTop: 2 }}>Auto-logout after 60 minutes of inactivity.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
