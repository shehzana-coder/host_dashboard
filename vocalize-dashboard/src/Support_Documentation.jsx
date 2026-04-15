import React, { useState } from 'react';
import { LifeBuoy, Mail, Phone, Clock, Send, ShieldCheck, AlertCircle } from 'lucide-react';

/* ── Shared tokens ───────────────────────────────────────────────────────── */
const t = {
    white: '#0c1a2e',
    surface: '#0e2240',
    border: '1px solid rgba(125,211,252,0.18)',
    borderColor: 'rgba(125,211,252,0.18)',
    blue: '#0ea5e9',
    blue50: 'rgba(14,165,233,0.10)',
    blue200: 'rgba(56,189,248,0.25)',
    blue300: 'rgba(56,189,248,0.40)',
    textPrimary: '#ffffff',
    textSecond: '#e0f2fe',
    textMuted: 'rgba(186,230,253,0.65)',
    radius: 12,
    radiusSm: 8,
};

const SupportDocumentation = () => {
    const [ticket, setTicket] = useState({ subject: '', message: '', priority: 'normal' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 28 }}>

            {/* ── Page Header ─────────────────────────────────────────────── */}
            <div style={{ paddingTop: 8 }}>
                <h1 style={{
                    fontSize: 26, fontWeight: 700, margin: '0 0 6px',
                    fontFamily: 'var(--font-display)',
                    color: t.textPrimary, letterSpacing: '-0.03em'
                }}>
                    Admin Support
                </h1>
                <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                    Direct channel to administration for critical platform issues.
                </p>
            </div>

            {/* ── Main grid ───────────────────────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start' }}>

                {/* ── Contact Form ─────────────────────────────────────────── */}
                <div className="linear-card" style={{ padding: 28 }}>

                    {/* Card header */}
                    <div style={{
                        display: 'flex', alignItems: 'flex-start', gap: 14,
                        paddingBottom: 22, marginBottom: 24,
                        borderBottom: t.border
                    }}>
                        <div style={{
                            padding: 9, borderRadius: t.radiusSm,
                            background: t.blue50,
                            border: `1px solid ${t.blue200}`,
                            color: t.blue, display: 'flex', flexShrink: 0
                        }}>
                            <LifeBuoy size={17} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: 15, fontWeight: 700, color: t.textPrimary, margin: '0 0 4px', fontFamily: 'var(--font-display)' }}>
                                Submit Support Request
                            </h3>
                            <p style={{ fontSize: 12.5, color: t.textSecond, margin: 0 }}>
                                Describe your issue for the admin team.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

                        {/* Subject */}
                        <div>
                            <FieldLabel>Subject</FieldLabel>
                            <input
                                type="text"
                                placeholder="Brief summary of the issue"
                                value={ticket.subject}
                                onChange={e => setTicket({ ...ticket, subject: e.target.value })}
                                style={inputStyle}
                                onFocus={e => e.target.style.borderColor = t.blue300}
                                onBlur={e => e.target.style.borderColor = t.borderColor}
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <FieldLabel>Description</FieldLabel>
                            <textarea
                                placeholder="Detailed explanation of the problem..."
                                value={ticket.message}
                                onChange={e => setTicket({ ...ticket, message: e.target.value })}
                                rows={5}
                                style={{ ...inputStyle, resize: 'none', lineHeight: 1.65 }}
                                onFocus={e => e.target.style.borderColor = t.blue300}
                                onBlur={e => e.target.style.borderColor = t.borderColor}
                            />
                        </div>

                        {/* Priority + Submit */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>

                            {/* Radio group */}
                            <div style={{ display: 'flex', gap: 20 }}>
                                {[
                                    { value: 'normal', label: 'Normal', color: t.blue, bg: t.blue50, border: t.blue200 },
                                    { value: 'urgent', label: 'Urgent', color: '#EF4444', bg: 'rgba(239,68,68,0.07)', border: 'rgba(239,68,68,0.25)' },
                                ].map(opt => {
                                    const active = ticket.priority === opt.value;
                                    return (
                                        <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                                            {/* Custom radio */}
                                            <div
                                                onClick={() => setTicket({ ...ticket, priority: opt.value })}
                                                style={{
                                                    width: 16, height: 16, borderRadius: '50%',
                                                    border: `2px solid ${active ? opt.color : t.borderColor}`,
                                                    background: active ? opt.bg : t.white,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    flexShrink: 0, cursor: 'pointer',
                                                    transition: 'all 0.14s'
                                                }}
                                            >
                                                {active && (
                                                    <div style={{
                                                        width: 7, height: 7, borderRadius: '50%',
                                                        background: opt.color
                                                    }} />
                                                )}
                                            </div>
                                            <span style={{
                                                fontSize: 13, fontWeight: active ? 600 : 400,
                                                color: active ? opt.color : t.textSecond,
                                                transition: 'color 0.14s'
                                            }}>
                                                {opt.label}
                                            </span>
                                            {opt.value === 'urgent' && active && (
                                                <span style={{
                                                    fontSize: 10, fontWeight: 700,
                                                    color: '#EF4444',
                                                    background: 'rgba(239,68,68,0.08)',
                                                    border: '1px solid rgba(239,68,68,0.22)',
                                                    borderRadius: 999, padding: '1px 7px',
                                                    textTransform: 'uppercase', letterSpacing: '0.06em'
                                                }}>
                                                    &lt;2h reply
                                                </span>
                                            )}
                                        </label>
                                    );
                                })}
                            </div>

                            {/* Submit — blue CTA, green when sent */}
                            <button
                                type="submit"
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 7,
                                    padding: '9px 20px',
                                    background: submitted ? '#10B981' : t.blue,
                                    color: '#fff',
                                    border: 'none', borderRadius: t.radiusSm,
                                    fontSize: 12.5, fontWeight: 600,
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    boxShadow: submitted
                                        ? '0 1px 3px rgba(16,185,129,0.28)'
                                        : '0 1px 3px rgba(14,165,233,0.25)',
                                    transition: 'background 0.18s, transform 0.13s'
                                }}
                                onMouseEnter={e => { if (!submitted) { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                                onMouseLeave={e => { if (!submitted) { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; } }}
                            >
                                {submitted
                                    ? <><ShieldCheck size={14} /> Sent!</>
                                    : <><Send size={14} /> Submit</>
                                }
                            </button>
                        </div>

                    </form>
                </div>

                {/* ── Right Sidebar ────────────────────────────────────────── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

                    {/* Support channels card */}
                    <div className="linear-card" style={{ padding: 22 }}>
                        <p style={{
                            fontSize: 10.5, fontWeight: 700, color: t.textMuted,
                            textTransform: 'uppercase', letterSpacing: '0.09em',
                            margin: '0 0 18px'
                        }}>
                            Support Channels
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {[
                                { icon: Mail, title: 'admin@vocalize.ai', sub: '24/7 Support' },
                                { icon: Phone, title: '+1 (555) 123-4567', sub: 'Mon–Fri, 9am–5pm EST' },
                                { icon: Clock, title: 'Response Time', sub: '< 2 hours for urgent' },
                            ].map(({ icon: Icon, title, sub }) => (
                                <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                    {/* Blue icon chip */}
                                    <div style={{
                                        padding: 7, borderRadius: t.radiusSm,
                                        background: t.blue50,
                                        border: `1px solid ${t.blue200}`,
                                        color: t.blue, display: 'flex', flexShrink: 0
                                    }}>
                                        <Icon size={13} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13, fontWeight: 600, color: t.textPrimary, margin: '0 0 2px' }}>{title}</p>
                                        <p style={{ fontSize: 11.5, color: t.textMuted, margin: 0 }}>{sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Emergency escalation — red semantic, not decorative */}
                    <div style={{
                        padding: '16px 18px',
                        background: 'rgba(239,68,68,0.05)',
                        border: '1px solid rgba(239,68,68,0.18)',
                        borderRadius: t.radius,
                        display: 'flex', gap: 12, alignItems: 'flex-start'
                    }}>
                        <AlertCircle size={16} color="#EF4444" style={{ flexShrink: 0, marginTop: 1 }} />
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 700, color: '#DC2626', margin: '0 0 5px' }}>
                                Emergency Escalation
                            </p>
                            <p style={{ fontSize: 12, color: 'rgba(186,230,253,0.65)', margin: 0, lineHeight: 1.6 }}>
                                For system-wide outages or critical issues, contact{' '}
                                <span style={{ fontWeight: 600, color: '#DC2626' }}>admin@vocalize.ai</span>{' '}
                                directly.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

/* ── Shared field label ──────────────────────────────────────────────────── */
const FieldLabel = ({ children }) => (
    <label style={{
        display: 'block',
        fontSize: 11, fontWeight: 700,
        color: 'rgba(186,230,253,0.65)',
        textTransform: 'uppercase', letterSpacing: '0.07em',
        marginBottom: 8
    }}>
        {children}
    </label>
);

/* ── Shared input style object ───────────────────────────────────────────── */
const inputStyle = {
    width: '100%',
    padding: '10px 13px',
    background: '#0e2240',
    border: '1px solid rgba(125,211,252,0.18)',
    borderRadius: 8,
    fontSize: 13.5,
    color: '#ffffff',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.14s',
};

export default SupportDocumentation;