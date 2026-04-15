import React, { useState } from 'react';
import { MessageSquare, Clock, CheckCircle2, ThumbsUp, Search, Filter, Paperclip, Send, X, CreditCard, User, Tag } from 'lucide-react';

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
  const s = t === 'high' ? { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' }
    : t === 'medium' ? { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' }
    : t === 'low' || t === 'new' ? { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' }
    : t === 'in_progress' ? { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' }
    : t === 'resolved' ? { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' }
    : { color: SK.textMuted, bg: 'rgba(125,211,252,0.06)', border: SK.borderMid };
  return <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>{children}</span>;
};

const tickets = [
  { id: '#TK-2049', org: 'Acme Corp', subject: 'API Rate Limit Exceeded warning', priority: 'High', status: 'New', category: 'Technical', assigned: 'Unassigned', date: '2h ago' },
  { id: '#TK-2048', org: 'Globex Inc', subject: 'Billing cycle adjustment request', priority: 'Medium', status: 'In_Progress', category: 'Billing', assigned: 'Sarah J.', date: '4h ago' },
  { id: '#TK-2047', org: 'Stark Ind', subject: 'Custom voice model integration help', priority: 'Low', status: 'Waiting', category: 'Feature Request', assigned: 'Mike T.', date: '1d ago' },
  { id: '#TK-2046', org: 'Wayne Ent', subject: 'Dashboard login issues', priority: 'High', status: 'Resolved', category: 'Technical', assigned: 'John D.', date: '2d ago' },
  { id: '#TK-2045', org: 'Cyberdyne', subject: 'Export data failing', priority: 'Medium', status: 'New', category: 'Technical', assigned: 'Unassigned', date: '2d ago' },
];

export default function Support_Ticket_System() {
  const [selectedTicket, setSelectedTicket] = useState(null);

  const cardBg = 'rgba(12,26,46,0.8)';
  const border = SK.borderMid;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 relative flex flex-col" style={{ height: 'calc(100vh - 140px)' }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Support Tickets</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Centralized helpdesk for all client organizations.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, color: SK.textMuted }} />
            <input type="text" placeholder="Search tickets..." style={{ background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`, borderRadius: 8, color: SK.textSky, fontSize: 13, outline: 'none', padding: '8px 12px 8px 32px', width: 240 }} />
          </div>
          <button className="sky-btn-ghost" style={{ padding: '8px 12px' }}><Filter style={{ width: 14, height: 14 }} /></button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        {[
          { label: 'Open Tickets', value: '14', icon: MessageSquare, color: SK.sky500 },
          { label: 'Avg Response', value: '1.2h', icon: Clock, color: SK.textMuted },
          { label: 'Resolution Time', value: '24h', icon: CheckCircle2, color: SK.textMuted },
          { label: 'Satisfaction', value: '4.8', icon: ThumbsUp, color: SK.green },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="flex items-center justify-between p-4">
            <div>
              <p style={{ fontSize: 11, color: SK.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>{label}</p>
              <p style={{ fontSize: 22, fontWeight: 700, color: SK.textWhite }}>{value}</p>
            </div>
            <div style={{ padding: 8, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex' }}>
              <Icon style={{ width: 16, height: 16, color }} />
            </div>
          </Card>
        ))}
      </div>

      {/* Split View */}
      <div className="flex-1 flex gap-6 min-h-0 overflow-hidden">
        {/* Ticket List */}
        <div className={`flex-1 flex flex-col overflow-hidden rounded-xl transition-all ${selectedTicket ? 'hidden lg:flex lg:w-1/2' : 'w-full'}`}
          style={{ background: cardBg, border: `1px solid ${border}` }}>
          <div className="overflow-y-auto custom-scrollbar flex-1">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ position: 'sticky', top: 0, zIndex: 10, background: 'rgba(8,21,38,0.95)' }}>
                <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
                  {['Ticket', 'Organization', 'Subject', 'Priority', 'Status', 'Updated'].map((h, i) => (
                    <th key={h} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i === 5 ? 'right' : 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} onClick={() => setSelectedTicket(t)} style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, cursor: 'pointer', background: selectedTicket?.id === t.id ? 'rgba(14,165,233,0.06)' : 'transparent', transition: 'background 0.15s' }}
                    onMouseEnter={e => { if (selectedTicket?.id !== t.id) e.currentTarget.style.background = 'rgba(14,165,233,0.04)'; }}
                    onMouseLeave={e => { if (selectedTicket?.id !== t.id) e.currentTarget.style.background = 'transparent'; }}>
                    <td style={{ padding: '12px 16px', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: SK.textMuted }}>{t.id}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{t.org}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: SK.textSky, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.subject}</td>
                    <td style={{ padding: '12px 16px' }}><Badge type={t.priority}>{t.priority}</Badge></td>
                    <td style={{ padding: '12px 16px' }}><Badge type={t.status}>{t.status.replace('_', ' ')}</Badge></td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted, textAlign: 'right' }}>{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selectedTicket && (
          <div className="flex-1 lg:max-w-[50%] flex flex-col overflow-hidden rounded-xl animate-in slide-in-from-right-4 duration-300"
            style={{ background: cardBg, border: `1px solid ${SK.borderDark}`, boxShadow: '0 20px 60px rgba(8,21,38,0.4)' }}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.6)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: SK.textMuted }}>{selectedTicket.id}</span>
                  <Badge type={selectedTicket.status}>{selectedTicket.status.replace('_', ' ')}</Badge>
                  <Badge type={selectedTicket.priority}>{selectedTicket.priority}</Badge>
                </div>
                <h2 style={{ fontSize: 16, fontWeight: 600, color: SK.textWhite, lineHeight: 1.4 }}>{selectedTicket.subject}</h2>
              </div>
              <button onClick={() => setSelectedTicket(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, padding: 4, borderRadius: 6 }}>
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>
            <div style={{ padding: '10px 20px', borderBottom: `1px solid rgba(125,211,252,0.08)`, background: 'rgba(8,21,38,0.4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
              <div style={{ display: 'flex', gap: 16 }}>
                {[{ icon: User, text: selectedTicket.org }, { icon: CreditCard, text: 'Pro Plan' }, { icon: Tag, text: selectedTicket.category }].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 5, color: SK.textMuted }}>
                    <Icon style={{ width: 12, height: 12 }} /> {text}
                  </div>
                ))}
              </div>
              <span style={{ color: SK.textMuted }}>Assigned: <span style={{ color: SK.textSky }}>{selectedTicket.assigned}</span></span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar" style={{ background: 'rgba(8,21,38,0.3)' }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(14,165,233,0.15)', border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: SK.sky400, flexShrink: 0 }}>AC</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>Acme Admin</span>
                    <span style={{ fontSize: 11, color: SK.textMuted }}>{selectedTicket.date}</span>
                  </div>
                  <div style={{ background: 'rgba(12,26,46,0.8)', padding: '10px 14px', borderRadius: 10, border: `1px solid ${SK.borderMid}`, fontSize: 13, color: SK.textSky, lineHeight: 1.6 }}>
                    Hi, we keep getting a 429 error on the API even though our dashboard says we are within limits. Can you check?
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, flexDirection: 'row-reverse' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0 }}>AD</div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6, justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>Support Agent</span>
                    <span style={{ fontSize: 11, color: SK.textMuted }}>1h ago</span>
                  </div>
                  <div style={{ background: 'rgba(14,165,233,0.08)', padding: '10px 14px', borderRadius: 10, border: `1px solid rgba(125,211,252,0.15)`, fontSize: 13, color: SK.textSky, lineHeight: 1.6, textAlign: 'left' }}>
                    Hello! Checking your logs now. It seems like there was a spike in concurrent connections which triggered the burst limit.
                  </div>
                </div>
              </div>
            </div>
            <div style={{ padding: 16, borderTop: `1px solid rgba(125,211,252,0.1)`, background: 'rgba(8,21,38,0.6)' }}>
              <div style={{ position: 'relative' }}>
                <textarea placeholder="Type your reply..." style={{ width: '100%', background: 'rgba(12,26,46,0.8)', border: `1px solid ${SK.borderDark}`, borderRadius: 10, padding: '10px 48px 10px 12px', fontSize: 13, color: SK.textSky, outline: 'none', minHeight: 80, resize: 'none', boxSizing: 'border-box' }} />
                <div style={{ position: 'absolute', right: 8, bottom: 8, display: 'flex', gap: 4 }}>
                  <button style={{ padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, borderRadius: 6 }}><Paperclip style={{ width: 14, height: 14 }} /></button>
                  <button className="sky-btn-primary" style={{ padding: '6px 10px' }}><Send style={{ width: 13, height: 13 }} /></button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, fontSize: 12, color: SK.textMuted }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: SK.sky500 }} /> Internal Note (Private)
                </label>
                <div style={{ width: 1, height: 14, background: SK.borderMid }} />
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, fontSize: 12 }}>Macros</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
