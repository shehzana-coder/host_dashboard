import React from 'react';
import { CreditCard, Download, Crown, Calendar, Activity, Users, Database } from 'lucide-react';

/* ── Shared tokens ───────────────────────────────────────────────────────── */
const t = {
    white: '#0c1a2e',
    surface: '#0e2240',
    border: '1px solid rgba(125,211,252,0.18)',
    borderColor: 'rgba(125,211,252,0.18)',
    blue: '#0ea5e9',
    blue50: 'rgba(14,165,233,0.10)',
    blue100: 'rgba(14,165,233,0.08)',
    blue200: 'rgba(56,189,248,0.25)',
    blue300: 'rgba(56,189,248,0.40)',
    textPrimary: '#ffffff',
    textSecond: '#e0f2fe',
    textMuted: 'rgba(186,230,253,0.65)',
    radius: 12,
    radiusSm: 8,
    radiusLg: 14,
};

const SubscriptionBilling = () => {
    const usage = { queries: 8432, storage: 4.2, users: 3 };
    const limits = { queries: 10000, storage: 5.0, users: 5 };

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* ── Page Header ─────────────────────────────────────────────── */}
            <div style={{ paddingTop: 8 }}>
                <h1 style={{
                    fontSize: 26, fontWeight: 700, margin: '0 0 6px',
                    fontFamily: 'var(--font-display)',
                    color: t.textPrimary, letterSpacing: '-0.03em'
                }}>
                    Subscription & Usage
                </h1>
                <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                    Manage your assistant plugin usage limits and billing.
                </p>
            </div>

            {/* ── Plan + Payment row ──────────────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 20 }}>

                {/* Plan card */}
                <div className="linear-card" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>

                    {/* Faint blue corner wash — the only background colour on this card */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0,
                        width: 220, height: 140,
                        background: 'radial-gradient(ellipse at top left, rgba(14,165,233,0.08) 0%, transparent 70%)',
                        pointerEvents: 'none'
                    }} />

                    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>

                        {/* Plan title row */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                            <div style={{
                                padding: 10, borderRadius: t.radiusSm,
                                background: t.blue50,
                                border: `1px solid ${t.blue200}`,
                                color: t.blue, display: 'flex'
                            }}>
                                <Crown size={19} />
                            </div>
                            <div>
                                <h2 style={{ fontSize: 17, fontWeight: 700, color: t.textPrimary, margin: '0 0 3px', fontFamily: 'var(--font-display)' }}>
                                    Usage-Based Scale Plan
                                </h2>
                                <p style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                                    Renews Feb 01, 2026
                                </p>
                            </div>
                            {/* Active badge — blue accent */}
                            <span style={{
                                marginLeft: 'auto',
                                fontSize: 11, fontWeight: 700,
                                color: t.blue,
                                background: t.blue50,
                                border: `1px solid ${t.blue200}`,
                                borderRadius: 999, padding: '3px 10px',
                                whiteSpace: 'nowrap'
                            }}>
                                Active
                            </span>
                        </div>

                        {/* Stats row */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 0, marginBottom: 28 }}>
                            {[
                                { label: 'Total Consumption', value: `${usage.queries.toLocaleString()} Ops` },
                                { label: 'Current Cost', value: `$${(usage.queries * 0.005).toFixed(2)}` },
                                { label: 'Projected Cost', value: `$${(limits.queries * 0.005).toFixed(2)}` },
                            ].map(({ label, value }, i) => (
                                <div key={label} style={{
                                    padding: '16px 20px',
                                    borderLeft: i > 0 ? t.border : 'none'
                                }}>
                                    <p style={{ fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>
                                        {label}
                                    </p>
                                    <p style={{ fontSize: 20, fontWeight: 700, color: t.textPrimary, margin: 0, fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}>
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* CTA buttons */}
                        <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                            {/* Upgrade — blue primary */}
                            <button style={{
                                padding: '9px 22px',
                                background: t.blue, color: '#fff',
                                border: 'none', borderRadius: t.radiusSm,
                                fontSize: 12.5, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                boxShadow: '0 1px 3px rgba(14,165,233,0.25)',
                                transition: 'background 0.13s, transform 0.13s'
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Upgrade Limits
                            </button>

                            {/* View invoices — ghost */}
                            <button style={{
                                padding: '9px 18px',
                                background: t.white,
                                border: t.border, borderRadius: t.radiusSm,
                                fontSize: 12.5, fontWeight: 500,
                                color: t.textSecond, cursor: 'pointer',
                                fontFamily: 'var(--font-body)',
                                transition: 'background 0.13s, color 0.13s, border-color 0.13s'
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = '#ffffff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.color = t.textSecond; }}
                            >
                                View Invoices
                            </button>
                        </div>
                    </div>
                </div>

                {/* Payment method card */}
                <div className="linear-card" style={{
                    padding: 28, display: 'flex',
                    flexDirection: 'column', alignItems: 'center',
                    justifyContent: 'center', textAlign: 'center', gap: 16
                }}>
                    <div style={{
                        padding: 14, borderRadius: '50%',
                        background: t.blue50,
                        border: `1px solid ${t.blue200}`,
                        color: t.blue, display: 'flex'
                    }}>
                        <CreditCard size={22} />
                    </div>
                    <div>
                        <p style={{ fontSize: 10.5, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>
                            Payment Method
                        </p>
                        <p style={{ fontSize: 18, fontWeight: 700, color: t.textPrimary, margin: 0, fontFamily: 'var(--font-display)', letterSpacing: '0.06em' }}>
                            •••• 4242
                        </p>
                    </div>
                    <button style={{
                        fontSize: 12.5, fontWeight: 600,
                        color: t.blue, background: 'none',
                        border: `1px solid ${t.blue200}`,
                        borderRadius: t.radiusSm,
                        padding: '7px 16px', cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        transition: 'background 0.13s'
                    }}
                        onMouseEnter={e => e.currentTarget.style.background = t.blue50}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                        Update Card
                    </button>
                </div>

            </div>

            {/* ── Usage Progress Cards ─────────────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
                <UsageProgress label="Assistant Queries" current={usage.queries} max={limits.queries} icon={Activity} />
                <UsageProgress label="Knowledge Base Storage" current={usage.storage} max={limits.storage} icon={Database} suffix="GB" />
                <UsageProgress label="Active Users" current={usage.users} max={limits.users} icon={Users} />
            </div>

            {/* ── Billing History ──────────────────────────────────────────── */}
            <div className="linear-card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: t.textPrimary, margin: 0, fontFamily: 'var(--font-display)' }}>
                        Recent History
                    </h3>
                    {/* Blue count chip */}
                    <span style={{
                        fontSize: 11, fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        color: t.blue, background: t.blue50,
                        border: `1px solid ${t.blue200}`,
                        borderRadius: 999, padding: '2px 9px'
                    }}>
                        3 invoices
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '13px 16px',
                            background: t.surface,
                            border: t.border,
                            borderRadius: t.radiusSm,
                            transition: 'border-color 0.13s'
                        }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(125,211,252,0.35)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = t.borderColor}
                        >
                            {/* Left: icon + invoice info */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                <div style={{
                                    padding: 8, borderRadius: t.radiusSm,
                                    background: t.white,
                                    border: t.border,
                                    color: t.textMuted, display: 'flex'
                                }}>
                                    <Calendar size={14} />
                                </div>
                                <div>
                                    <p style={{ fontSize: 13.5, fontWeight: 500, color: t.textPrimary, margin: '0 0 2px' }}>
                                        Invoice #VOC-{100 - i}
                                    </p>
                                    <p style={{ fontSize: 11.5, color: t.textMuted, margin: 0 }}>
                                        Jan 01, 202{6 - i}
                                    </p>
                                </div>
                            </div>

                            {/* Right: amount + download */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                                <p style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, margin: 0, fontFamily: 'var(--font-display)' }}>
                                    $49.00
                                </p>
                                <button style={{
                                    display: 'flex', alignItems: 'center', gap: 5,
                                    fontSize: 11.5, fontWeight: 600,
                                    color: t.textSecond, background: 'none',
                                    border: t.border, borderRadius: t.radiusSm,
                                    padding: '5px 10px', cursor: 'pointer',
                                    fontFamily: 'var(--font-body)',
                                    transition: 'background 0.13s, color 0.13s, border-color 0.13s'
                                }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = t.blue50;
                                        e.currentTarget.style.color = t.blue;
                                        e.currentTarget.style.borderColor = t.blue200;
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = 'none';
                                        e.currentTarget.style.color = t.textSecond;
                                        e.currentTarget.style.borderColor = t.borderColor;
                                    }}
                                >
                                    <Download size={12} /> PDF
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

/* ── Usage Progress Card ─────────────────────────────────────────────────── */
const UsageProgress = ({ label, current, max, icon: Icon, suffix = '' }) => {
    const pct = Math.min((current / max) * 100, 100);

    /* Colour shifts to amber when > 80%, red when > 95% */
    const barColor =
        pct >= 95 ? '#EF4444' :
            pct >= 80 ? '#F59E0B' :
                '#0ea5e9';

    const barBg =
        pct >= 95 ? 'rgba(239,68,68,0.10)' :
            pct >= 80 ? 'rgba(245,158,11,0.10)' :
                'rgba(14,165,233,0.12)';

    const chipColor =
        pct >= 95 ? '#EF4444' :
            pct >= 80 ? '#F59E0B' :
                '#38bdf8';

    const chipBg =
        pct >= 95 ? 'rgba(239,68,68,0.08)' :
            pct >= 80 ? 'rgba(245,158,11,0.08)' :
                'rgba(14,165,233,0.10)';

    const chipBorder =
        pct >= 95 ? 'rgba(239,68,68,0.22)' :
            pct >= 80 ? 'rgba(245,158,11,0.22)' :
                'rgba(56,189,248,0.25)';

    const iconBg =
        pct >= 95 ? 'rgba(239,68,68,0.08)' :
            pct >= 80 ? 'rgba(245,158,11,0.08)' :
                'rgba(14,165,233,0.10)';

    const iconBorder =
        pct >= 95 ? 'rgba(239,68,68,0.20)' :
            pct >= 80 ? 'rgba(245,158,11,0.20)' :
                'rgba(56,189,248,0.25)';

    return (
        <div className="linear-card" style={{ padding: '22px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Label row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        padding: 8, borderRadius: 8,
                        background: iconBg,
                        border: `1px solid ${iconBorder}`,
                        color: barColor, display: 'flex'
                    }}>
                        <Icon size={15} />
                    </div>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'rgba(186,230,253,0.65)' }}>{label}</span>
                </div>
                {/* Percentage chip — colour-coded */}
                <span style={{
                    fontSize: 11, fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    color: chipColor,
                    background: chipBg,
                    border: `1px solid ${chipBorder}`,
                    borderRadius: 999, padding: '2px 8px'
                }}>
                    {Math.round(pct)}%
                </span>
            </div>

            {/* Progress track */}
            <div style={{
                height: 5, width: '100%',
                background: barBg,
                borderRadius: 999, overflow: 'hidden'
            }}>
                <div style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: barColor,
                    borderRadius: 999,
                    transition: 'width 1s cubic-bezier(0.22,1,0.36,1)'
                }} />
            </div>

            {/* Values row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <p style={{ fontSize: 20, fontWeight: 700, color: '#ffffff', margin: 0, fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}>
                    {current}{suffix}
                </p>
                <p style={{ fontSize: 11.5, color: 'rgba(186,230,253,0.65)', margin: 0 }}>
                    of {max}{suffix}
                </p>
            </div>

        </div>
    );
};

export default SubscriptionBilling;