import React, { useState } from 'react';
import { Search, Calendar, Download, Eye, CheckCircle, XCircle, ChevronDown, ChevronLeft, ChevronRight, Terminal } from 'lucide-react';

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
  const s = t === 'success' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : t === 'failed' || t === 'delete' ? { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' }
    : t === 'create' ? { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' }
    : t === 'update' ? { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{children}</span>;
};

const mockLogs = [
  { id: 'LOG-8821', time: '2024-10-24 14:32:01', user: 'admin@vocalize.ai', action: 'Update', target: 'Config / AI Models', details: 'Changed default STT model to Whisper v3', ip: '192.168.1.42', status: 'Success' },
  { id: 'LOG-8820', time: '2024-10-24 13:15:22', user: 'sarah.j@vocalize.ai', action: 'Create', target: 'Org / Acme Corp', details: 'Created new organization account', ip: '10.0.0.5', status: 'Success' },
  { id: 'LOG-8819', time: '2024-10-24 12:45:00', user: 'system', action: 'Delete', target: 'User / user_123', details: 'Deleted inactive user account', ip: 'internal', status: 'Success' },
  { id: 'LOG-8818', time: '2024-10-24 11:20:10', user: 'admin@vocalize.ai', action: 'Login', target: 'Auth', details: 'Failed login attempt', ip: '45.22.19.112', status: 'Failed' },
  { id: 'LOG-8817', time: '2024-10-24 10:05:45', user: 'mike.t@vocalize.ai', action: 'Update', target: 'Billing / Invoice #442', details: 'Marked invoice as paid manually', ip: '192.168.1.15', status: 'Success' },
];

const inputStyle = { background: 'rgba(8,21,38,0.6)', border: `1px solid rgba(125,211,252,0.18)`, borderRadius: 8, color: '#e0f2fe', fontSize: 13, outline: 'none', padding: '8px 12px' };
const selectStyle = { ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 28 };

export default function Audit_Logs() {
  const [selectedLog, setSelectedLog] = useState(null);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Audit Logs</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Security events and system activity log.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Calendar style={{ width: 14, height: 14 }} /> Last 30 Days</button>
          <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Download style={{ width: 14, height: 14 }} /> Export CSV</button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 flex flex-col lg:flex-row gap-4">
        <div style={{ flex: 1, position: 'relative' }}>
          <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, color: SK.textMuted }} />
          <input type="text" placeholder="Search logs..." style={{ ...inputStyle, paddingLeft: 32, width: '100%', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[['All Actions', ['Login', 'Update', 'Create', 'Delete']], ['All Users', ['System', 'Admin']]].map(([def, opts]) => (
            <div key={def} style={{ position: 'relative', minWidth: 150 }}>
              <select style={selectStyle}>
                <option>{def}</option>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', width: 12, height: 12, color: SK.textMuted, pointerEvents: 'none' }} />
            </div>
          ))}
        </div>
      </Card>

      {/* Table + Detail */}
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        <Card className="flex-1 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.4)' }}>
                  {['Timestamp', 'User', 'Action', 'Target', 'Details', 'Status', ''].map((h, i) => (
                    <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockLogs.map((log) => (
                  <tr key={log.id} onClick={() => setSelectedLog(log)} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, cursor: 'pointer', background: selectedLog?.id === log.id ? 'rgba(14,165,233,0.06)' : 'transparent', transition: 'background 0.15s' }}
                    onMouseEnter={e => { if (selectedLog?.id !== log.id) e.currentTarget.style.background = 'rgba(14,165,233,0.04)'; }}
                    onMouseLeave={e => { if (selectedLog?.id !== log.id) e.currentTarget.style.background = 'transparent'; }}>
                    <td style={{ padding: '12px 16px', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: SK.textMuted, whiteSpace: 'nowrap' }}>{log.time}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: SK.textWhite }}>{log.user}</td>
                    <td style={{ padding: '12px 16px' }}><Badge type={log.action}>{log.action}</Badge></td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: SK.textSky }}>{log.target}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.details}</td>
                    <td style={{ padding: '12px 16px' }}>
                      {log.status === 'Success'
                        ? <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: SK.green }}><CheckCircle style={{ width: 12, height: 12 }} /> Success</span>
                        : <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: SK.red }}><XCircle style={{ width: 12, height: 12 }} /> Failed</span>}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><Eye style={{ width: 14, height: 14 }} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '14px 16px', borderTop: `1px solid rgba(125,211,252,0.1)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: SK.textMuted }}>Showing 1–5 of 1,284 logs</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ padding: 6, borderRadius: 8, border: `1px solid ${SK.borderDark}`, background: 'transparent', color: SK.textMuted, cursor: 'pointer' }}><ChevronLeft style={{ width: 14, height: 14 }} /></button>
              <button style={{ padding: 6, borderRadius: 8, border: `1px solid ${SK.borderDark}`, background: 'transparent', color: SK.textMuted, cursor: 'pointer' }}><ChevronRight style={{ width: 14, height: 14 }} /></button>
            </div>
          </div>
        </Card>

        {selectedLog && (
          <div style={{ width: 380, flexShrink: 0 }} className="hidden lg:block animate-in slide-in-from-right-4 duration-300">
            <Card className="sticky top-6 p-6">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite }}>Log Details</p>
                <button onClick={() => setSelectedLog(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted }}><XCircle style={{ width: 16, height: 16 }} /></button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span style={{ fontSize: 11, color: SK.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 6 }}>Log ID</span>
                  <span style={{ fontSize: 13, fontFamily: 'JetBrains Mono, monospace', color: SK.textWhite, background: 'rgba(14,165,233,0.08)', border: `1px solid ${SK.borderDark}`, borderRadius: 6, padding: '4px 10px' }}>{selectedLog.id}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <span style={{ fontSize: 11, color: SK.textMuted, display: 'block', marginBottom: 6 }}>Actor</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(14,165,233,0.15)', border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: SK.sky400 }}>{selectedLog.user.charAt(0).toUpperCase()}</div>
                      <span style={{ fontSize: 12, color: SK.textSky, overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedLog.user}</span>
                    </div>
                  </div>
                  <div>
                    <span style={{ fontSize: 11, color: SK.textMuted, display: 'block', marginBottom: 6 }}>IP Address</span>
                    <span style={{ fontSize: 12, color: SK.textSky, fontFamily: 'JetBrains Mono, monospace' }}>{selectedLog.ip}</span>
                  </div>
                </div>
                <div style={{ padding: 14, background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderMid}`, borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <Terminal style={{ width: 14, height: 14, color: SK.textMuted }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: SK.textSky }}>Action Metadata</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: SK.textMuted }}>Action:</span><span style={{ color: SK.sky400 }}>{selectedLog.action}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: SK.textMuted }}>Target:</span><span style={{ color: SK.textSky }}>{selectedLog.target}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: SK.textMuted }}>Status:</span><span style={{ color: selectedLog.status === 'Success' ? SK.green : SK.red }}>{selectedLog.status}</span></div>
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: SK.textMuted, display: 'block', marginBottom: 6 }}>Description</span>
                  <p style={{ fontSize: 13, color: SK.textSky, lineHeight: 1.6 }}>{selectedLog.details}</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
